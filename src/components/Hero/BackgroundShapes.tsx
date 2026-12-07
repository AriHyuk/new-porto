export default function BackgroundShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-20">
      {/* Floating geometric accents - Right panel (Desktop only, pure CSS keyframes) */}
      <div className="hero-shape-float-1 absolute top-[15%] right-[18%] w-16 h-16 border-4 border-[#CCFF00] rounded-lg rotate-12 hidden md:block" />
      <div className="hero-shape-float-2 absolute bottom-[20%] right-[30%] w-10 h-10 bg-[#FF4D00] rounded-full hidden md:block" />
      <div className="hero-shape-float-3 absolute top-[55%] right-[10%] w-8 h-8 border-4 border-white/40 rotate-45 hidden md:block" />
    </div>
  );
}
