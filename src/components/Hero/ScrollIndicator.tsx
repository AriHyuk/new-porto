export default function ScrollIndicator() {
  return (
    <div className="absolute bottom-3 left-[52%] -translate-x-1/2 hidden lg:flex flex-col items-center z-30 pointer-events-none">
      {/* Neo-brutalist scroll indicator centered on panel divider */}
      <div className="animate-bounce flex flex-col items-center gap-1 bg-[#F5F0E8] dark:bg-[#0F1117] border-2 border-black dark:border-white px-2 py-1.5 shadow-[2px_2px_0px_rgba(0,0,0,1)] dark:shadow-[2px_2px_0px_rgba(255,255,255,0.4)]">
        <span className="text-[9px] font-black uppercase tracking-[0.25em] text-gray-700 dark:text-gray-300 leading-none">
          Scroll
        </span>
        <div className="w-[2px] h-4 bg-gradient-to-b from-gray-500 to-transparent dark:from-gray-400" />
        <svg
          className="w-3.5 h-3.5 text-[#2B5CE6]"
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
