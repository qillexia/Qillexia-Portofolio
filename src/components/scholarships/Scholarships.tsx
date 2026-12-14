"use client";

import { useLanguage } from "@/context";

export default function Scholarships() {
  const { t } = useLanguage();
  const items = t.scholarships.items;

  return (
    <section
      id="scholarships"
      className="max-w-[1440px] mx-auto px-8 md:px-14 lg:px-16 py-16 md:py-24 border-t border-neutral-200 scroll-mt-16"
    >
      {/* Section Top Indicator */}
      <div className="flex items-center justify-between pb-8">
        <div className="flex items-center">
          <span className="inline-block bg-neutral-950 text-white px-2.5 py-1 text-[11px] font-medium tracking-[0.2em] uppercase">
            {t.scholarships.sectionTag}
          </span>
        </div>
        <span className="text-xs text-neutral-400 tracking-[0.18em]">
          06 / 10
        </span>
      </div>

      {/* Clean Minimalist Header */}
      <div className="pb-6 md:pb-8">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-neutral-950">
          {t.scholarships.title}
        </h2>
      </div>

      {/* Responsive 2-Column Editorial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 pt-6 md:pt-10">
        {items.map((item, idx) => (
          <article
            key={item.id}
            className="border border-neutral-200 hover:border-neutral-900 transition-colors duration-300 bg-white p-6 sm:p-8 flex flex-col"
          >
            <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-neutral-200">
              <span className="text-xs text-neutral-400 tracking-[0.16em] font-medium">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <div className="flex items-center gap-2 text-xs font-medium text-neutral-500 tracking-wider whitespace-nowrap">
                <span>{item.category}</span>
                <span className="text-neutral-300">·</span>
                <span>{item.year}</span>
              </div>
            </div>

            <div className="pt-5 flex-1 flex flex-col">
              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-neutral-950 leading-snug">
                {item.title}
              </h3>
              <p className="text-xs tracking-[0.14em] uppercase text-neutral-400 font-medium pt-1.5">
                {item.organizer}
              </p>
              <p className="text-sm text-neutral-600 font-light leading-relaxed text-justify [text-align-last:left] pt-3">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
