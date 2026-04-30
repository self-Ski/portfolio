"use client";

import FadeIn from "./FadeIn";

const skillGroups = [
  {
    title: "Editing & Post",
    items: ["DaVinci Resolve Studio", "Fusion (2D / 3D Motion)", "Color Grading", "Sound Design"],
  },
  {
    title: "AI Video",
    items: ["Higgsfield", "Seedance 2.0", "Kling", "Veo"],
  },
  {
    title: "AI Image",
    items: ["GPT Image 2", "Nano Banana Pro", "Nano Banana 2"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-center">
            Skills & Tools
          </h2>
        </FadeIn>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-12 sm:gap-8">
          {skillGroups.map((group, i) => (
            <FadeIn key={group.title} delay={i * 0.1}>
              <div className="text-center sm:text-left">
                <h3 className="text-xs uppercase tracking-[0.25em] text-accent font-semibold mb-6">
                  {group.title}
                </h3>
                <ul className="space-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="text-sm sm:text-base text-muted">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Languages */}
        <FadeIn delay={0.3}>
          <div className="mt-20 pt-8 border-t border-border text-center">
            <p className="text-sm text-muted">
              <span className="text-white font-medium">Languages: </span>
              Arabic (native) &middot; English (fluent) &middot; French (fluent) &middot; Gulf
              Arabic (professional)
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
