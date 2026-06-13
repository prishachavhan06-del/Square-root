import React from "react";

export default function BrandLogo({ className = "", variant = "light", size = "standard" }: { className?: string; variant?: "light" | "dark"; size?: "standard" | "compact" }) {
  const isCompact = size === "compact";
  
  return (
    <div className={`flex flex-col items-center justify-center text-center select-none group ${className}`}>
      {/* Outer Circle Container matching the official Instagram brand badge lockup */}
      <div className={`rounded-full flex flex-col items-center justify-center bg-white text-slate-950 border border-slate-200/50 shadow-md transition-all duration-300 ${
        isCompact 
          ? "w-12 h-12 p-1.5" 
          : "w-20 h-20 sm:w-24 sm:h-24 p-3"
      }`}>
        
        {/* Crisp Custom SVG Square Root Radical with mathematically perfect parallel slants */}
        <svg 
          viewBox="0 0 100 100" 
          className={`${isCompact ? "w-7 h-5 mb-0.5" : "w-11 h-8 mb-1"} text-slate-950 fill-current`}
        >
          {/* √ path: geometrically precise parallel lines with a solid left shelf and aligned long arm */}
          <path d="M12,44 L25,44 L44,76 L84,12 L89,20 L49,84 L30,52 L12,52 Z" />
        </svg>

        {/* Brand Name - SQUARE ROOT */}
        <span className={`${
          isCompact 
            ? "text-[6px] tracking-wider" 
            : "text-[9.5px] sm:text-[11px] tracking-widest"
        } font-sans font-black text-slate-950 leading-none uppercase`}>
          SQUARE ROOT
        </span>

        {/* Official tagline pill element: SCOOP | SAVOUR | REPEAT */}
        <div className={`bg-slate-950 rounded-full ${
          isCompact 
            ? "mt-0.5 px-1 py-0.5 scale-90" 
            : "mt-1.5 px-2.5 py-1"
        }`}>
          <span className={`${
            isCompact 
              ? "text-[3.5px] tracking-wider" 
              : "text-[5.5px] sm:text-[6.5px] tracking-[0.16em]"
          } font-sans font-black text-white uppercase whitespace-nowrap block text-center`}>
            SCOOP | SAVOUR | REPEAT
          </span>
        </div>
      </div>
    </div>
  );
}



