"use client";

import { useLanguage } from "@/context";

export default function Experience() {
  const { t } = useLanguage();
  const items = t.experience.items;

  return (
    <section
      id="experience"
      className="max-w-[1440px] mx-auto px-8 md:px-14 lg:px-16 py-16 md:py-24 border-t border-neutral-200 scroll-mt-16"
    >
      {/* Section Top Indicator */}
      <div className="flex items-center justify-between pb-8">
        <div className="flex items-center">
          <span className="inline-block bg-neutral-950 text-white px-2.5 py-1 text-[11px] font-medium tracking-[0.2em] uppercase">
            {t.experience.sectionTag}
          </span>
        </div>
        <span className="text-xs text-neutral-400 tracking-[0.18em]">
          08 / 10
        </span>
      </div>

      {/* Clean Minimalist Header */}
      <div className="pb-6 md:pb-8">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-neutral-950">
          {t.experience.title}
        </h2>
      </div>

      {/* Experience Cards Container */}
      <div className="space-y-8 md:space-y-10 pt-10 md:pt-14">
        {items.map((item) => (
          <article
            key={item.id}
            className="border border-neutral-200 hover:border-neutral-900 transition-colors duration-300 p-5 sm:p-8 md:p-10 lg:p-12 space-y-6 sm:space-y-8 bg-white"
          >
            {/* Company Header */}
            <div className="pb-5 sm:pb-6 border-b border-neutral-200">
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-neutral-950">
                {item.company}
              </h3>
            </div>

            {/* Role & Highlights */}
            <div className="space-y-4 pt-2">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 pb-2.5 border-b border-neutral-200">
                <div className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 bg-neutral-950" />
                  <h4 className="text-base sm:text-lg font-bold text-neutral-950 tracking-tight">
                    {item.role}
                  </h4>
                </div>
                <span className="text-xs font-medium text-neutral-600 tracking-wider pl-4 sm:pl-0">
                  {item.period} · {item.mode}
                </span>
              </div>

              {item.highlights.length > 0 && (
                <div className="divide-y divide-neutral-100 pl-0 sm:pl-4">
                  {item.highlights.map((highlight, idx) => (
                    <div
                      key={idx}
                      className="py-3 flex items-start gap-3 min-w-0"
                    >
                      <span className="text-xs text-neutral-400 mt-0.5 shrink-0 w-4 inline-block">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm sm:text-[15px] font-medium text-neutral-800 leading-snug block">
                        {highlight}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
