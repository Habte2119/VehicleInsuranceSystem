import React from "react";

const AbayLogo = ({
  size = "md",
  subtitle = "",
  showText = true,
  inverted = false,
  className = "",
}) => {
  const iconSizes = {
    sm: "h-8 w-8",
    md: "h-9 w-9",
    lg: "h-10 w-10",
  };

  const titleSizes = {
    sm: "text-sm",
    md: "text-lg",
    lg: "text-xl",
  };

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src="/abay-logo.svg"
        alt="Abay Insurance"
        className={`${iconSizes[size] || iconSizes.md} rounded-xl shadow-md shadow-blue-900/20 shrink-0`}
      />
      {showText && (
        <div className="leading-tight">
          <div
            className={`font-black tracking-tight ${titleSizes[size] || titleSizes.md} ${
              inverted ? "text-white" : "text-slate-900 dark:text-white"
            }`}
          >
            Abay <span className={inverted ? "text-amber-400" : "text-blue-700 dark:text-sky-400"}>Insurance</span>
          </div>
          {subtitle && (
            <div
              className={`text-[10px] font-semibold tracking-wide ${
                inverted ? "text-sky-200/90" : "text-slate-500 dark:text-slate-400"
              }`}
            >
              {subtitle}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AbayLogo;
