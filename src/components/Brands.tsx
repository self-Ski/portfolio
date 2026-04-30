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
          <p className="text-center text-xs uppercase tracking-[0.3em] text-muted mb-16">
            Worked With
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 sm:gap-12 items-center justify-items-center">
            {brands.map((brand) => (
              <div
                key={brand.name}
                className="group flex items-center justify-center h-16 w-full"
                title={brand.name}
              >
                <span className="text-sm sm:text-base font-semibold tracking-[0.2em] text-white/40 group-hover:text-white/90 transition-all duration-300 select-none">
                  {brand.shortName}
                </span>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Divider */}
        <div className="mt-24 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>
    </section>
  );
}
