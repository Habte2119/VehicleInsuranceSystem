import React from "react";

const FeatureCard = ({ icon: Icon, title, description, tag }) => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm hover:shadow-xl dark:hover:shadow-blue-500/10 hover:-translate-y-1 p-6 border border-slate-200/80 dark:border-slate-800 hover:border-blue-400 dark:hover:border-sky-500/60 transition-all duration-300 group flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-50 to-sky-100 dark:from-blue-950 dark:to-sky-950/60 border border-blue-200/80 dark:border-blue-800/50 flex items-center justify-center text-blue-700 dark:text-sky-400 group-hover:scale-110 transition-transform shadow-xs">
            <Icon className="h-6 w-6" />
          </div>
          {tag && (
            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800/50">
              {tag}
            </span>
          )}
        </div>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 tracking-tight group-hover:text-blue-700 dark:group-hover:text-sky-400 transition-colors">
          {title}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

export default FeatureCard;
