import React from "react";
import { Star, Quote, BadgeCheck } from "lucide-react";

const TestimonialCard = ({ name, title, city = "Addis Ababa", testimonial, rating }) => {
  const initials = name
    ? name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
    : "AB";

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-1 dark:hover:shadow-blue-500/10 p-7 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between transition-all duration-300">
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < rating
                    ? "text-amber-400 fill-amber-400"
                    : "text-slate-200 dark:text-slate-700"
                }`}
              />
            ))}
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 ml-1.5">
              {rating}.0
            </span>
          </div>
          <Quote className="w-6 h-6 text-blue-100 dark:text-blue-900/70" />
        </div>

        <p className="text-sm text-slate-700 dark:text-slate-300 mb-6 leading-relaxed">
          "{testimonial}"
        </p>
      </div>

      <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-800 to-blue-600 text-white flex items-center justify-center font-black text-xs shadow-xs shrink-0">
            {initials}
          </div>
          <div className="min-w-0">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-tight truncate flex items-center gap-1">
              <span>{name}</span>
              <BadgeCheck className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400 shrink-0" />
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
              {title} • {city}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
