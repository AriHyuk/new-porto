export default function ScrollIndicator() {
  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 z-20">
      {/* Neo-brutalist scroll indicator */}
      <div className="animate-bounce flex flex-col items-center gap-1">
        <span className="text-[9px] font-black uppercase tracking-[0.4em] text-gray-500 dark:text-gray-400">
          Scroll
        </span>
        <div className="w-[2px] h-8 bg-gradient-to-b from-gray-400 to-transparent dark:from-gray-600" />
        <svg
          className="w-4 h-4 text-[#2B5CE6]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={3}
        >
          <path strokeLinecap="square" strokeLinejoin="miter" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}
