"use client";

import FadeIn from "./FadeIn";

const brands = [
  { name: "Garmin Qatar", shortName: "GARMIN" },
  { name: "Mayfair", shortName: "MAYFAIR" },
  { name: "KSTM Marketing Agency", shortName: "KSTM" },
  { name: "SkillCapped", shortName: "SKILLCAPPED" },
  { name: "Carvertical", shortName: "CARVERTICAL" },
];

export default function Brands() {
  return (
    <section id="brands" className="py-24 sm:py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <div className="flex items-center justify-center mb-16">
            <p className="text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
              Trusted By
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-10 items-center">
            {brands.map((brand) => (
              <div
                key={brand.name}
                className="group flex items-center justify-center h-12 transition-opacity duration-300 opacity-50 hover:opacity-100"
                title={brand.name}
              >
                <span className="text-sm sm:text-base font-bold tracking-[0.15em] text-foreground select-none cursor-default">
                  {brand.shortName}
                </span>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Divider */}
        <div className="mt-24 h-px bg-border/50 max-w-sm mx-auto" />
      </div>
    </section>
  );
}
