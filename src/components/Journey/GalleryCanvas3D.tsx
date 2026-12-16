'use client';

import {
  Component,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ErrorInfo,
  type MutableRefObject,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import type { GalleryExhibit } from '@/lib/gallery';
import { hasWebGLSupport } from '@/lib/webgl';

interface GalleryCanvas3DProps {
  exhibits: GalleryExhibit[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  onInspectExhibit: (exhibit: GalleryExhibit) => void;
  onFallbackToGrid?: () => void;
  isDark: boolean;
}

const WALL_X = 4.9;
const FLOOR_Y = -1.6;
const CEIL_Y = 2.8;
const STEP_Z = 6.4;

function computeArtDimensions(aspectRatio: number): { artW: number; artH: number } {
  const safeAspect = Number.isFinite(aspectRatio) && aspectRatio > 0.2 ? aspectRatio : 16 / 10;
  const maxW = 2.85;
  const maxH = 1.65;
  let artW = Math.min(maxW, Math.max(1.85, 1.55 * safeAspect));
  let artH = artW / safeAspect;
  if (artH > maxH) {
    artH = maxH;
    artW = artH * safeAspect;
  }
  return { artW, artH };
}

function getStopCameraPose(index: number): { cam: THREE.Vector3; look: THREE.Vector3 } {
  const side = index % 2 === 0 ? -1 : 1;
  const z = -index * STEP_Z;
  return {
    cam: new THREE.Vector3(-side * 0.45, 0.24, z + 4.85),
    look: new THREE.Vector3(side * 0.95, 0.26, z - 1.25),
  };
}

function createFloorTexture(isDark: boolean): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = isDark ? '#131824' : '#E6DFD1';
  ctx.fillRect(0, 0, 512, 512);

  // Terrazzo / concrete speckled grain (deterministic)
  ctx.fillStyle = isDark ? '#1C2334' : '#C8BFAE';
  for (let i = 0; i < 420; i++) {
    const x = ((i * 73 + 19) % 508) + 2;
    const y = ((i * 137 + 41) % 508) + 2;
    const size = (i % 3) + 1.5;
    ctx.fillRect(x, y, size, size);
  }

  // Bold 2x2 architectural tile seams
  ctx.strokeStyle = isDark ? '#262F45' : '#9E9585';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 508, 508);
  ctx.beginPath();
  ctx.moveTo(256, 0);
  ctx.lineTo(256, 512);
  ctx.moveTo(0, 256);
  ctx.lineTo(512, 256);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createWallTexture(isDark: boolean): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = isDark ? '#1A2030' : '#EFE9DC';
  ctx.fillRect(0, 0, 256, 256);

  // Subtle Neo-Brutalist architectural dot-grid + panel seam
  ctx.fillStyle = isDark ? '#2A334A' : '#D6CEBE';
  for (let x = 16; x < 256; x += 32) {
    for (let y = 16; y < 256; y += 32) {
      ctx.fillRect(x - 1, y - 1, 2.5, 2.5);
    }
  }

  ctx.strokeStyle = isDark ? '#232B3F' : '#DDD4C3';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, 254, 254);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function createWallWashTexture(accentColor: string, isDark: boolean): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.clearRect(0, 0, 256, 256);
  const grad = ctx.createRadialGradient(128, 118, 12, 128, 128, 124);
  grad.addColorStop(0, isDark ? 'rgba(248, 250, 252, 0.92)' : 'rgba(255, 253, 244, 0.95)');
  grad.addColorStop(0.45, accentColor + (isDark ? '55' : '44'));
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createEndBannerTexture(isDark: boolean): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = isDark ? '#0F1420' : '#FFFFFF';
  ctx.fillRect(0, 0, 512, 192);
  ctx.strokeStyle = isDark ? '#FFFFFF' : '#0A0A0A';
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, 502, 182);

  // Top Neo-Brutalist color blocks
  ctx.fillStyle = '#CCFF00';
  ctx.fillRect(24, 24, 148, 32);
  ctx.fillStyle = '#2B5CE6';
  ctx.fillRect(182, 24, 148, 32);
  ctx.fillStyle = '#FF4D00';
  ctx.fillRect(340, 24, 148, 32);

  ctx.fillStyle = isDark ? '#FFFFFF' : '#0A0A0A';
  ctx.font = '900 40px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('EXHIBITION ARCHIVE', 256, 114);

  ctx.fillStyle = isDark ? '#94A3B8' : '#475569';
  ctx.font = '700 18px ui-monospace, SFMono-Regular, monospace';
  ctx.fillText('PRODUCTION SYSTEMS & CASE STUDIES', 256, 154);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

class CanvasErrorBoundary extends Component<
  { children: ReactNode; onErrorFallback?: () => void },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; onErrorFallback?: () => void }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    this.props.onErrorFallback?.();
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F5F0E8] dark:bg-[#0F1117]">
          <p className="text-sm font-black uppercase tracking-wider text-black dark:text-white mb-3">
            3D WebGL Gallery Unavailable
          </p>
          {this.props.onErrorFallback && (
            <button
              type="button"
              onClick={this.props.onErrorFallback}
              className="px-4 py-2 bg-[#CCFF00] text-black text-xs font-black uppercase tracking-widest border-2 border-black shadow-[3px_3px_0px_#000]"
            >
              Switch to Grid View
            </button>
          )}
        </div>
      );
    }
    return this.props.children;
  }
}

function MuseumHall({
  exhibits,
  activeIndex,
  isDark,
}: {
  exhibits: GalleryExhibit[];
  activeIndex: number;
  isDark: boolean;
}) {
  const count = Math.max(1, exhibits.length);
  const corridorStartZ = 7.4;
  const corridorEndZ = -(count - 1) * STEP_Z - 5.4;
  const corridorLen = corridorStartZ - corridorEndZ;
  const corridorMidZ = (corridorStartZ + corridorEndZ) / 2;
  const wallH = CEIL_Y - FLOOR_Y;
  const wallMidY = (CEIL_Y + FLOOR_Y) / 2;

  const palette = isDark
    ? {
        ink: '#FFFFFF',
        mutedInk: '#2B354D',
        ceiling: '#111622',
        skylight: '#DCE6FF',
        rail: '#CCFF00',
        benchSeat: '#1E2536',
        benchLeg: '#0A0E17',
        pilaster: '#141A28',
      }
    : {
        ink: '#0A0A0A',
        mutedInk: '#0A0A0A',
        ceiling: '#E5DEC9',
        skylight: '#FFFDF7',
        rail: '#2B5CE6',
        benchSeat: '#FFFFFF',
        benchLeg: '#0A0A0A',
        pilaster: '#E4DCCB',
      };

  const floorTexture = useMemo(() => {
    const tex = createFloorTexture(isDark);
    if (tex) {
      tex.repeat.set(3.2, Math.max(4, corridorLen / 3.2));
    }
    return tex;
  }, [isDark, corridorLen]);

  const wallTexture = useMemo(() => {
    const tex = createWallTexture(isDark);
    if (tex) {
      tex.repeat.set(Math.max(4, corridorLen / 3.4), 1.6);
    }
    return tex;
  }, [isDark, corridorLen]);

  const endBannerTex = useMemo(() => createEndBannerTexture(isDark), [isDark]);

  useEffect(() => {
    return () => {
      floorTexture?.dispose();
      wallTexture?.dispose();
      endBannerTex?.dispose();
    };
  }, [floorTexture, wallTexture, endBannerTex]);

  const bayPositions = useMemo(() => {
    const arr: number[] = [];
    for (let z = corridorStartZ - 1.2; z >= corridorEndZ + 1.2; z -= STEP_Z) {
      arr.push(z);
    }
    return arr;
  }, [corridorStartZ, corridorEndZ]);

  const pilasterGeo = useMemo(() => new THREE.BoxGeometry(0.42, wallH, 0.48), [wallH]);
  const pilasterEdgesGeo = useMemo(() => new THREE.EdgesGeometry(pilasterGeo), [pilasterGeo]);
  const benchSeatGeo = useMemo(() => new THREE.BoxGeometry(1.65, 0.14, 0.56), []);
  const benchSeatEdgesGeo = useMemo(() => new THREE.EdgesGeometry(benchSeatGeo), [benchSeatGeo]);
  const skylightEdgesGeo = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(3.8, 0.08, 2.8)), []);

  useEffect(() => {
    return () => {
      pilasterGeo.dispose();
      pilasterEdgesGeo.dispose();
      benchSeatGeo.dispose();
      benchSeatEdgesGeo.dispose();
      skylightEdgesGeo.dispose();
    };
  }, [pilasterGeo, pilasterEdgesGeo, benchSeatGeo, benchSeatEdgesGeo, skylightEdgesGeo]);

  const activeZ = -Math.max(0, Math.min(count - 1, activeIndex)) * STEP_Z;
  const progressLen = Math.max(0.2, Math.abs(activeZ));
  const progressCenterZ = activeZ / 2;

  return (
    <group>
      {/* Architectural Tiled Floor */}
      <mesh position={[0, FLOOR_Y, corridorMidZ]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[WALL_X * 2 + 0.4, corridorLen]} />
        {floorTexture ? (
          <meshStandardMaterial map={floorTexture} roughness={0.48} metalness={0.08} />
        ) : (
          <meshStandardMaterial color={isDark ? '#131824' : '#E6DFD1'} roughness={0.5} />
        )}
      </mesh>

      {/* Central Exhibition Walkway Strip + Illuminated Progress */}
      <mesh position={[0, FLOOR_Y + 0.01, corridorMidZ]}>
        <boxGeometry args={[0.2, 0.012, Math.max(2, corridorLen - 2)]} />
        <meshStandardMaterial color={palette.mutedInk} roughness={0.75} />
      </mesh>
      {count > 1 && activeIndex > 0 && (
        <mesh position={[0, FLOOR_Y + 0.018, progressCenterZ]}>
          <boxGeometry args={[0.24, 0.018, progressLen]} />
          <meshStandardMaterial
            color={palette.rail}
            emissive={palette.rail}
            emissiveIntensity={0.35}
          />
        </mesh>
      )}

      {/* Floor Viewing Spot Tiles */}
      {exhibits.map((ex, idx) => {
        const isCurrent = idx === activeIndex;
        const z = -idx * STEP_Z;
        return (
          <mesh key={`marker-${ex.id}`} position={[0, FLOOR_Y + 0.022, z]}>
            <boxGeometry args={[isCurrent ? 0.54 : 0.34, 0.02, isCurrent ? 0.54 : 0.34]} />
            <meshStandardMaterial
              color={isCurrent ? ex.accentColor : isDark ? '#2B354D' : '#FFFFFF'}
              emissive={isCurrent ? ex.accentColor : '#000000'}
              emissiveIntensity={isCurrent ? 0.3 : 0}
            />
          </mesh>
        );
      })}

      {/* Minimalist Neo-Brutalist Gallery Benches in Aisle */}
      {exhibits.map((_, idx) => {
        if (idx >= exhibits.length - 1 || idx % 2 !== 0) return null;
        const bz = -idx * STEP_Z - STEP_Z * 0.5;
        return (
          <group key={`bench-${idx}`} position={[0, FLOOR_Y, bz]}>
            <mesh geometry={benchSeatGeo} position={[0, 0.44, 0]}>
              <meshStandardMaterial color={palette.benchSeat} roughness={0.6} />
            </mesh>
            <lineSegments geometry={benchSeatEdgesGeo} position={[0, 0.44, 0]}>
              <lineBasicMaterial color={palette.ink} />
            </lineSegments>
            <mesh position={[-0.55, 0.19, 0]}>
              <boxGeometry args={[0.16, 0.38, 0.48]} />
              <meshStandardMaterial color={palette.benchLeg} />
            </mesh>
            <mesh position={[0.55, 0.19, 0]}>
              <boxGeometry args={[0.16, 0.38, 0.48]} />
              <meshStandardMaterial color={palette.benchLeg} />
            </mesh>
          </group>
        );
      })}

      {/* Textured Outer Left & Right Hall Walls */}
      <mesh position={[-WALL_X, wallMidY, corridorMidZ]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[corridorLen, wallH]} />
        {wallTexture ? (
          <meshStandardMaterial map={wallTexture} roughness={0.85} />
        ) : (
          <meshStandardMaterial color={isDark ? '#1A2030' : '#EFE9DC'} roughness={0.85} />
        )}
      </mesh>
      <mesh position={[WALL_X, wallMidY, corridorMidZ]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[corridorLen, wallH]} />
        {wallTexture ? (
          <meshStandardMaterial map={wallTexture} roughness={0.85} />
        ) : (
          <meshStandardMaterial color={isDark ? '#1A2030' : '#EFE9DC'} roughness={0.85} />
        )}
      </mesh>

      {/* Thick Baseboard Skirting Bars */}
      <mesh position={[-WALL_X + 0.05, FLOOR_Y + 0.12, corridorMidZ]}>
        <boxGeometry args={[0.1, 0.24, corridorLen]} />
        <meshStandardMaterial color={palette.ink} />
      </mesh>
      <mesh position={[WALL_X - 0.05, FLOOR_Y + 0.12, corridorMidZ]}>
        <boxGeometry args={[0.1, 0.24, corridorLen]} />
        <meshStandardMaterial color={palette.ink} />
      </mesh>

      {/* Architectural Ceiling Slab */}
      <mesh position={[0, CEIL_Y, corridorMidZ]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[WALL_X * 2 + 0.4, corridorLen]} />
        <meshStandardMaterial color={palette.ceiling} roughness={0.92} />
      </mesh>

      {/* Repeating Architectural Pilasters, Cross-Beams & Glowing Skylight Coffers */}
      {bayPositions.map((z, i) => (
        <group key={`bay-${i}`}>
          {/* Left Pilaster Column */}
          <group position={[-WALL_X + 0.18, wallMidY, z]}>
            <mesh geometry={pilasterGeo}>
              <meshStandardMaterial color={palette.pilaster} roughness={0.75} />
            </mesh>
            <lineSegments geometry={pilasterEdgesGeo}>
              <lineBasicMaterial color={palette.ink} />
            </lineSegments>
          </group>

          {/* Right Pilaster Column */}
          <group position={[WALL_X - 0.18, wallMidY, z]}>
            <mesh geometry={pilasterGeo}>
              <meshStandardMaterial color={palette.pilaster} roughness={0.75} />
            </mesh>
            <lineSegments geometry={pilasterEdgesGeo}>
              <lineBasicMaterial color={palette.ink} />
            </lineSegments>
          </group>

          {/* Heavy Ceiling Cross-Beam */}
          <mesh position={[0, CEIL_Y - 0.11, z]}>
            <boxGeometry args={[WALL_X * 2, 0.22, 0.28]} />
            <meshStandardMaterial color={palette.ink} />
          </mesh>

          {/* Glowing Skylight Coffer Panel centered between beams */}
          <group position={[0, CEIL_Y - 0.04, z - STEP_Z * 0.5]}>
            <mesh>
              <boxGeometry args={[3.8, 0.08, 2.8]} />
              <meshBasicMaterial color={palette.skylight} />
            </mesh>
            <lineSegments geometry={skylightEdgesGeo}>
              <lineBasicMaterial color={palette.ink} />
            </lineSegments>
          </group>
        </group>
      ))}

      {/* Far End Wall + Neo-Brutalist Exhibition Archive Banner */}
      <mesh position={[0, wallMidY, corridorEndZ]}>
        <planeGeometry args={[WALL_X * 2 + 0.4, wallH]} />
        {wallTexture ? (
          <meshStandardMaterial map={wallTexture} roughness={0.85} />
        ) : (
          <meshStandardMaterial color={isDark ? '#1A2030' : '#EFE9DC'} roughness={0.85} />
        )}
      </mesh>
      {endBannerTex && (
        <mesh position={[0, 0.45, corridorEndZ + 0.06]}>
          <planeGeometry args={[5.4, 2.02]} />
          <meshBasicMaterial map={endBannerTex} toneMapped={false} />
        </mesh>
      )}
    </group>
  );
}

function ExhibitBaffle({
  exhibit,
  index,
  isActive,
  isDark,
  hasDraggedRef,
  onSelect,
  onInspect,
}: {
  exhibit: GalleryExhibit;
  index: number;
  isActive: boolean;
  isDark: boolean;
  hasDraggedRef: MutableRefObject<boolean>;
  onSelect: () => void;
  onInspect: () => void;
}) {
  const frameGroupRef = useRef<THREE.Group>(null);
  const shadowRef = useRef<THREE.Mesh>(null);
  const washMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const { gl, pointer } = useThree();
  const [hovered, setHovered] = useState(false);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const [measuredAspect, setMeasuredAspect] = useState<number>(exhibit.aspectRatio);

  const side = index % 2 === 0 ? -1 : 1;
  const z = -index * STEP_Z;

  useEffect(() => {
    setMeasuredAspect(exhibit.aspectRatio);
  }, [exhibit.aspectRatio]);

  useEffect(() => {
    if (!exhibit.imageUrl) return;
    let active = true;
    let loadedTex: THREE.Texture | null = null;
    const loader = new THREE.TextureLoader();

    loader.load(
      exhibit.imageUrl,
      (tex) => {
        if (!active) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
        tex.needsUpdate = true;

        const img = tex.image as { width?: number; height?: number } | undefined;
        if (img?.width && img?.height && img.height > 0) {
          setMeasuredAspect(img.width / img.height);
        }

        loadedTex = tex;
        setTexture(tex);
      },
      undefined,
      () => {
        if (active) setTexture(null);
      }
    );

    return () => {
      active = false;
      loadedTex?.dispose();
    };
  }, [exhibit.imageUrl, gl]);

  const { artW, artH } = useMemo(() => computeArtDimensions(measuredAspect), [measuredAspect]);
  const baffleW = artW + 1.05;
  const baffleH = 3.25;
  const baffleD = 0.26;
  const baffleCenterY = FLOOR_Y + baffleH / 2;
  const frameCenterY = 0.38;
  const outerW = artW + 0.42;
  const outerH = artH + 0.42;

  const baffleGeo = useMemo(() => new THREE.BoxGeometry(baffleW, baffleH, baffleD), [baffleW]);
  const baffleEdgesGeo = useMemo(() => new THREE.EdgesGeometry(baffleGeo), [baffleGeo]);
  const outerGeo = useMemo(() => new THREE.BoxGeometry(outerW, outerH, 0.12), [outerW, outerH]);
  const outerEdgesGeo = useMemo(() => new THREE.EdgesGeometry(outerGeo), [outerGeo]);
  const matBoardGeo = useMemo(() => new THREE.PlaneGeometry(artW + 0.22, artH + 0.22), [artW, artH]);
  const artPlaneGeo = useMemo(() => new THREE.PlaneGeometry(artW, artH), [artW, artH]);

  useEffect(() => {
    return () => {
      baffleGeo.dispose();
      baffleEdgesGeo.dispose();
      outerGeo.dispose();
      outerEdgesGeo.dispose();
      matBoardGeo.dispose();
      artPlaneGeo.dispose();
    };
  }, [baffleGeo, baffleEdgesGeo, outerGeo, outerEdgesGeo, matBoardGeo, artPlaneGeo]);

  const wallWashTex = useMemo(
    () => createWallWashTexture(exhibit.accentColor, isDark),
    [exhibit.accentColor, isDark]
  );

  // Unobstructed Neo-Brutalist Wall Placard (384x104) placed safely below frame
  const placardTexture = useMemo(() => {
    if (typeof document === 'undefined') return null;
    const canvas = document.createElement('canvas');
    canvas.width = 384;
    canvas.height = 104;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.fillStyle = isDark ? '#141926' : '#FFFFFF';
    ctx.fillRect(0, 0, 384, 104);

    ctx.strokeStyle = isDark ? '#FFFFFF' : '#0A0A0A';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, 378, 98);

    // Code Pill
    ctx.fillStyle = '#CCFF00';
    ctx.fillRect(16, 16, 86, 30);
    ctx.strokeStyle = '#0A0A0A';
    ctx.lineWidth = 3;
    ctx.strokeRect(16, 16, 86, 30);

    ctx.fillStyle = '#0A0A0A';
    ctx.font = '900 16px ui-monospace, SFMono-Regular, monospace';
    ctx.textBaseline = 'middle';
    ctx.fillText(exhibit.code, 28, 32);

    // Project label next to pill
    ctx.fillStyle = isDark ? '#FFFFFF' : '#0A0A0A';
    ctx.font = '900 19px system-ui, -apple-system, sans-serif';
    ctx.fillText(exhibit.shortProjectLabel.toUpperCase().slice(0, 20), 116, 32);

    // Caption line below
    ctx.fillStyle = isDark ? '#94A3B8' : '#475569';
    ctx.font = '700 15px system-ui, -apple-system, sans-serif';
    ctx.fillText(exhibit.caption.slice(0, 36), 16, 72);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    return tex;
  }, [exhibit.code, exhibit.shortProjectLabel, exhibit.caption, isDark]);

  useEffect(() => {
    return () => {
      wallWashTex?.dispose();
      placardTexture?.dispose();
    };
  }, [wallWashTex, placardTexture]);

  useFrame((_, delta) => {
    const dt = Math.min(1, delta * 8);
    if (frameGroupRef.current) {
      const baseZ = baffleD / 2 + 0.09;
      const targetZ = baseZ + (isActive ? 0.12 : hovered ? 0.06 : 0);
      frameGroupRef.current.position.z = THREE.MathUtils.lerp(
        frameGroupRef.current.position.z,
        targetZ,
        dt
      );

      const tiltY = isActive || hovered ? pointer.x * 0.045 : 0;
      const tiltX = isActive || hovered ? -pointer.y * 0.03 : 0;
      frameGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        frameGroupRef.current.rotation.y,
        tiltY,
        dt
      );
      frameGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        frameGroupRef.current.rotation.x,
        tiltX,
        dt
      );

      const targetScale = isActive ? 1.03 : hovered ? 1.015 : 0.99;
      frameGroupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(frameGroupRef.current.scale.x, targetScale, dt)
      );
    }

    if (shadowRef.current) {
      const lift = isActive || hovered ? 0.17 : 0.12;
      shadowRef.current.position.x = THREE.MathUtils.lerp(shadowRef.current.position.x, lift, dt);
      shadowRef.current.position.y = THREE.MathUtils.lerp(shadowRef.current.position.y, -lift, dt);
    }

    if (washMatRef.current) {
      const targetOp = isActive ? 0.44 : hovered ? 0.26 : 0.14;
      washMatRef.current.opacity = THREE.MathUtils.lerp(washMatRef.current.opacity, targetOp, dt);
    }
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (hasDraggedRef.current) return;
    if (isActive) {
      onInspect();
    } else {
      onSelect();
    }
  };

  const inkColor = isDark ? '#FFFFFF' : '#0A0A0A';
  const baffleColor = isDark ? '#1E2538' : '#FFFFFF';

  return (
    <group position={[side * 1.95, 0, z]} rotation={[0, -side * 0.36, 0]}>
      {/* Grounded Freestanding Neo-Brutalist Exhibition Baffle Wall */}
      <group position={[0, baffleCenterY, 0]}>
        <mesh geometry={baffleGeo}>
          <meshStandardMaterial color={baffleColor} roughness={0.78} />
        </mesh>
        <lineSegments geometry={baffleEdgesGeo}>
          <lineBasicMaterial color={inkColor} />
        </lineSegments>

        {/* Darker Plinth Base resting on floor */}
        <mesh position={[0, -baffleH / 2 + 0.09, 0]}>
          <boxGeometry args={[baffleW + 0.04, 0.18, baffleD + 0.04]} />
          <meshStandardMaterial color={isDark ? '#0B0F19' : '#0A0A0A'} />
        </mesh>

        {/* Vertical Side Accent Edge facing the center aisle */}
        <mesh position={[-side * (baffleW / 2 - 0.06), 0.09, 0]}>
          <boxGeometry args={[0.12, baffleH - 0.18, baffleD + 0.02]} />
          <meshStandardMaterial color={exhibit.accentColor} />
        </mesh>
      </group>

      {/* Soft Wall-Wash Glow Flat Behind Artwork */}
      {wallWashTex && (
        <mesh position={[0, frameCenterY, baffleD / 2 + 0.005]}>
          <planeGeometry args={[artW + 1.15, artH + 1.15]} />
          <meshBasicMaterial
            ref={washMatRef}
            map={wallWashTex}
            transparent
            opacity={0.14}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* Sleek Horizontal Museum Picture-Light Bar above Frame */}
      <group position={[0, frameCenterY + outerH / 2 + 0.22, baffleD / 2]}>
        {/* Mounting arms */}
        <mesh position={[-artW * 0.24, 0, 0.1]}>
          <boxGeometry args={[0.04, 0.04, 0.2]} />
          <meshStandardMaterial color={inkColor} />
        </mesh>
        <mesh position={[artW * 0.24, 0, 0.1]}>
          <boxGeometry args={[0.04, 0.04, 0.2]} />
          <meshStandardMaterial color={inkColor} />
        </mesh>
        {/* Horizontal lamp hood */}
        <mesh position={[0, 0, 0.22]}>
          <boxGeometry args={[artW * 0.72, 0.06, 0.09]} />
          <meshStandardMaterial color={inkColor} metalness={0.35} roughness={0.3} />
        </mesh>
        {/* Glowing underside diffuser */}
        <mesh position={[0, -0.032, 0.22]}>
          <boxGeometry args={[artW * 0.66, 0.012, 0.05]} />
          <meshBasicMaterial color={isActive ? '#FFFBEB' : isDark ? '#475569' : '#CBD5E1'} />
        </mesh>
      </group>

      {/* 3-Layer Neo-Brutalist Gallery Frame */}
      <group
        ref={frameGroupRef}
        position={[0, frameCenterY, baffleD / 2 + 0.09]}
        onClick={handleClick}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        {/* Layer 1: Tight Hard Neo-Brutalist Offset Drop Shadow */}
        <mesh ref={shadowRef} position={[0.12, -0.12, -0.05]}>
          <boxGeometry args={[outerW, outerH, 0.06]} />
          <meshStandardMaterial
            color={isActive ? '#CCFF00' : isDark ? '#090D16' : '#0A0A0A'}
          />
        </mesh>

        {/* Layer 2: Bold Outer Frame + Outline + Top Accent Bar */}
        <mesh geometry={outerGeo}>
          <meshStandardMaterial color={isDark ? '#F8FAFC' : '#0A0A0A'} roughness={0.55} />
        </mesh>
        <lineSegments geometry={outerEdgesGeo}>
          <lineBasicMaterial color={inkColor} />
        </lineSegments>
        <mesh position={[0, outerH / 2 + 0.02, 0.01]}>
          <boxGeometry args={[outerW, 0.06, 0.13]} />
          <meshStandardMaterial color={exhibit.accentColor} />
        </mesh>

        {/* Layer 3: Inner Mat-Board (Passe-Partout) + Native-Ratio Artwork */}
        <mesh geometry={matBoardGeo} position={[0, 0, 0.063]}>
          <meshStandardMaterial color={isDark ? '#1E2433' : '#FFFFFF'} roughness={0.85} />
        </mesh>
        <mesh geometry={artPlaneGeo} position={[0, 0, 0.068]}>
          {texture ? (
            <meshBasicMaterial map={texture} toneMapped={false} />
          ) : (
            <meshStandardMaterial color={exhibit.accentColor} roughness={0.5} />
          )}
        </mesh>
      </group>

      {/* Unobstructed Wall Placard cleanly below frame */}
      {placardTexture && (
        <mesh
          position={[-artW / 2 + 0.48, -1.12, baffleD / 2 + 0.015]}
          onClick={(e) => {
            e.stopPropagation();
            if (!hasDraggedRef.current) onSelect();
          }}
        >
          <planeGeometry args={[1.35, 0.36]} />
          <meshBasicMaterial map={placardTexture} toneMapped={false} />
        </mesh>
      )}
    </group>
  );
}

function MuseumCorridorScene({
  exhibits,
  activeIndex,
  dragOffsetRef,
  hasDraggedRef,
  onSelectIndex,
  onInspectExhibit,
  isDark,
}: Omit<GalleryCanvas3DProps, 'onFallbackToGrid'> & {
  dragOffsetRef: MutableRefObject<number>;
  hasDraggedRef: MutableRefObject<boolean>;
}) {
  const { camera, pointer } = useThree();
  const lookTargetRef = useRef(new THREE.Vector3(-0.95, 0.26, -1.25));
  const prevCamXRef = useRef(0.45);
  const rollRef = useRef(0);

  const safeIndex = Math.max(0, Math.min(exhibits.length - 1, activeIndex));
  const activeSide = safeIndex % 2 === 0 ? -1 : 1;
  const activeZ = -safeIndex * STEP_Z;

  useFrame(({ clock }, delta) => {
    const dt = Math.min(1, delta * 5.0);
    const maxIdx = Math.max(0, exhibits.length - 1);
    const continuousT = Math.max(0, Math.min(maxIdx, safeIndex + dragOffsetRef.current));

    const i0 = Math.floor(continuousT);
    const i1 = Math.min(maxIdx, i0 + 1);
    const f = continuousT - i0;
    const smooth = f * f * (3 - 2 * f);

    const pose0 = getStopCameraPose(i0);
    const pose1 = getStopCameraPose(i1);

    const midArchFactor = Math.sin(f * Math.PI);
    const desiredCam = pose0.cam.clone().lerp(pose1.cam, smooth);
    desiredCam.x = THREE.MathUtils.lerp(desiredCam.x, 0, midArchFactor * 0.4);
    desiredCam.x += pointer.x * 0.16;
    desiredCam.y += Math.sin(clock.getElapsedTime() * 1.0) * 0.025 + pointer.y * 0.08;

    const desiredLook = pose0.look.clone().lerp(pose1.look, smooth);
    desiredLook.x = THREE.MathUtils.lerp(desiredLook.x, 0, midArchFactor * 0.35);

    const prevX = prevCamXRef.current;
    camera.position.lerp(desiredCam, dt);
    const velX = (camera.position.x - prevX) / Math.max(0.008, delta);
    prevCamXRef.current = camera.position.x;

    lookTargetRef.current.lerp(desiredLook, dt);
    camera.lookAt(lookTargetRef.current);

    // Subtle banking roll after lookAt
    const desiredRoll = THREE.MathUtils.clamp(-velX * 0.01, -0.03, 0.03);
    rollRef.current = THREE.MathUtils.lerp(rollRef.current, desiredRoll, dt);
    camera.rotateZ(rollRef.current);
  });

  const bgColor = isDark ? '#0F1420' : '#EAE3D5';

  return (
    <>
      <color attach="background" args={[bgColor]} />
      <fog attach="fog" args={[bgColor, 20, 48]} />

      <hemisphereLight
        args={[
          isDark ? '#b8c7ff' : '#ffffff',
          isDark ? '#1e2433' : '#d6cfc0',
          isDark ? 1.15 : 1.35,
        ]}
      />
      <directionalLight position={[3, 7, 8]} intensity={isDark ? 0.85 : 1.05} />
      <pointLight
        position={[activeSide * 0.9, 1.45, activeZ + 1.8]}
        intensity={isDark ? 2.4 : 1.6}
        distance={10}
        color={isDark ? '#f8fafc' : '#fff7ed'}
      />

      <MuseumHall exhibits={exhibits} activeIndex={safeIndex} isDark={isDark} />

      {exhibits.map((exhibit, idx) => (
        <ExhibitBaffle
          key={exhibit.id}
          exhibit={exhibit}
          index={idx}
          isActive={idx === safeIndex}
          isDark={isDark}
          hasDraggedRef={hasDraggedRef}
          onSelect={() => onSelectIndex(idx)}
          onInspect={() => onInspectExhibit(exhibit)}
        />
      ))}
    </>
  );
}

export default function GalleryCanvas3D({
  exhibits,
  activeIndex,
  onSelectIndex,
  onInspectExhibit,
  onFallbackToGrid,
  isDark,
}: GalleryCanvas3DProps) {
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragOffsetRef = useRef(0);
  const hasDraggedRef = useRef(false);
  const isMountedRef = useRef(true);
  const cleanupContextLostRef = useRef<(() => void) | null>(null);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    isMountedRef.current = true;
    if (!hasWebGLSupport()) {
      setWebglReady(false);
      onFallbackToGrid?.();
    }
    return () => {
      isMountedRef.current = false;
      cleanupContextLostRef.current?.();
      cleanupContextLostRef.current = null;
      document.body.style.cursor = 'auto';
    };
  }, [onFallbackToGrid]);

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragOffsetRef.current = 0;
    hasDraggedRef.current = false;
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 6) {
      hasDraggedRef.current = true;
    }
    const maxIdx = Math.max(0, exhibits.length - 1);
    const rawOffset = Math.max(-0.85, Math.min(0.85, -dx / 170));
    dragOffsetRef.current = Math.max(-activeIndex, Math.min(maxIdx - activeIndex, rawOffset));
  };

  const finishDrag = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    const offset = dragOffsetRef.current;
    dragOffsetRef.current = 0;

    if (Math.abs(offset) > 0.22) {
      const next = Math.max(0, Math.min(exhibits.length - 1, Math.round(activeIndex + offset)));
      if (next !== activeIndex) {
        onSelectIndex(next);
      }
    }
    setTimeout(() => {
      hasDraggedRef.current = false;
    }, 0);
  };

  if (!webglReady) {
    return (
      <div className="w-full h-full flex items-center justify-center p-6 text-center">
        <p className="text-xs font-black uppercase tracking-widest text-gray-500">
          WebGL unavailable — switching to Grid View
        </p>
      </div>
    );
  }

  return (
    <div
      className="w-full h-full select-none touch-pan-y cursor-grab active:cursor-grabbing"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      onPointerLeave={finishDrag}
    >
      <CanvasErrorBoundary onErrorFallback={onFallbackToGrid}>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0.45, 0.24, 4.85], fov: 56, near: 0.1, far: 100 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            cleanupContextLostRef.current?.();
            const handleContextLost = (event: Event) => {
              event.preventDefault();
              if (isMountedRef.current) {
                onFallbackToGrid?.();
              }
            };
            gl.domElement.addEventListener('webglcontextlost', handleContextLost);
            cleanupContextLostRef.current = () => {
              gl.domElement.removeEventListener('webglcontextlost', handleContextLost);
            };
          }}
        >
          <MuseumCorridorScene
            exhibits={exhibits}
            activeIndex={activeIndex}
            dragOffsetRef={dragOffsetRef}
            hasDraggedRef={hasDraggedRef}
            onSelectIndex={onSelectIndex}
            onInspectExhibit={onInspectExhibit}
            isDark={isDark}
          />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
