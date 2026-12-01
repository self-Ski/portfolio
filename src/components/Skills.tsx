"use client";

import FadeIn from "./FadeIn";

const skillGroups = [
  {
    title: "Editing & Post",
    items: ["DaVinci Resolve Studio", "Fusion (2D / 3D Motion)", "Color Grading", "Sound Design"],
  },
  {
    title: "Ads & Sales Videos",
    items: ["Hook, body & CTA variations", "VSLs & sales page videos", "Testimonial edits", "Square & vertical versions"],
  },
  {
    title: "AI & Team Workflow",
    items: ["Higgsfield, Kling & Veo", "Claude & ChatGPT", "Frame.io review rounds", "Captions & separate audio exports"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-center text-foreground">
            Skills & Tools
          </h2>
        </FadeIn>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillGroups.map((group, i) => (
            <FadeIn key={group.title} delay={i * 0.1}>
              <div className="bg-card border border-border rounded-[2rem] p-8 h-full transition-transform duration-500 hover:scale-[1.02]">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-muted mb-6">
                  {group.title}
                </h3>
                <ul className="space-y-4">
                  {group.items.map((item) => (
                    <li key={item} className="text-[15px] text-foreground font-medium flex items-center">
                      <svg className="w-4 h-4 mr-3 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Languages */}
        <FadeIn delay={0.4}>
          <div className="mt-12 flex justify-center">
            <div className="inline-flex flex-col sm:flex-row items-center gap-4 sm:gap-6 px-6 sm:px-8 py-5 text-center rounded-[2rem] bg-card border border-border">
              <span className="text-xs font-semibold uppercase tracking-widest text-muted">Languages</span>
              <div className="hidden sm:block w-px h-5 bg-border" />
              <p className="text-[15px] font-medium text-foreground">
                Arabic (Native) <span className="text-muted mx-2">&bull;</span> English (Fluent) <span className="text-muted mx-2">&bull;</span> French (Fluent) <span className="text-muted mx-2">&bull;</span> Gulf Arabic (Pro)
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
