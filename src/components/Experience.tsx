import FadeIn from "./FadeIn";

const projects = [
  {
    title: "Ads built around different hooks",
    text: "I edit openings, bodies, and CTAs into ad variations, then adapt the cuts for square and vertical placements. The hook needs to earn the next few seconds; the rest of the edit needs to follow through.",
  },
  {
    title: "Sales videos that explain the offer",
    text: "VSLs, pre-proposal videos, and thank-you page videos. I work with talking-head footage, product explanations, message animations, and testimonials to make the script easier to follow.",
  },
  {
    title: "An edit the team can keep working with",
    text: "I work through feedback with the media team and deliver captions, alternate formats, and separate audio exports. That makes revisions and the next round of edits easier to pick up.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="px-6 pt-4 pb-12 sm:pb-16">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="pt-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">Recent experience / August 2026 onward</p>
            <div className="mt-6 grid md:grid-cols-2 gap-8 md:gap-16">
              <div>
                <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-foreground">Dealership Accelerator</h2>
                <p className="mt-4 text-lg text-muted">Video Editor &amp; Creative Producer</p>
                <p className="mt-2 text-sm text-muted">Remote · US and Canadian markets</p>
                <dl className="mt-7 grid grid-cols-2 gap-5 max-w-sm">
                  <div>
                    <dt className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">10× ROAS</dt>
                    <dd className="mt-2 text-xs leading-relaxed text-muted">On ads I helped produce</dd>
                  </div>
                  <div>
                    <dt className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">$150K<span className="text-sm font-normal text-muted"> / month</span></dt>
                    <dd className="mt-2 text-xs leading-relaxed text-muted">USD spent on my ad creatives</dd>
                  </div>
                </dl>
              </div>
              <div className="text-base sm:text-lg leading-relaxed text-foreground">
                <p>I edit direct-response ads and sales videos for Dealership Accelerator. The work ranges from a short ad with several hook options to a seven-minute VSL with motion graphics, testimonials, and sound design.</p>
                <p className="mt-5 text-muted">Through the company, I also received one-on-one coaching from Kevin Anson on ad creative and performance-focused editing.</p>
              </div>
            </div>
          </div>
        </FadeIn>
        <div className="mt-8 grid md:grid-cols-3 gap-4">
          {projects.map((project, i) => (
            <FadeIn key={project.title} delay={i * 0.1}>
              <div className="h-full rounded-3xl bg-card border border-border p-7 sm:p-8">
                <h3 className="text-xl font-semibold tracking-tight text-foreground">{project.title}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">{project.text}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
