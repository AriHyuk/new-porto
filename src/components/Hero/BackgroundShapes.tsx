export default function BackgroundShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-[15]">
      {/* Floating geometric accents - Right panel corners (Desktop only, pure CSS keyframes) */}
      <div className="hero-shape-float-1 absolute top-[15%] right-[4%] w-12 h-12 lg:w-14 lg:h-14 border-4 border-[#CCFF00] rounded-lg rotate-12 hidden md:block" />
      <div className="hero-shape-float-2 absolute bottom-[10%] right-[4%] w-8 h-8 lg:w-9 lg:h-9 bg-[#FF4D00] rounded-full hidden md:block" />
      <div className="hero-shape-float-3 absolute top-[52%] right-[3%] w-7 h-7 border-4 border-white/40 rotate-45 hidden md:block" />
    </div>
  );
}
