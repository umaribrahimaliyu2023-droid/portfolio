import { about, profile } from "@/lib/content";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 border-t border-ink/15"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[5fr_4fr] lg:gap-20">
        <div>
          <h2
            id="about-heading"
            className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl"
          >
            {about.heading}
          </h2>
          <div className="mt-8 max-w-prose space-y-6">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <dl className="self-start border-t-2 border-ink">
          {about.facts.map((fact) => (
            <div
              key={fact.term}
              className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-ink/15 py-4"
            >
              <dt className="font-display font-semibold">{fact.term}</dt>
              <dd className="text-muted">{fact.detail}</dd>
            </div>
          ))}
          <div className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-ink/15 py-4">
            <dt className="font-display font-semibold">Based in</dt>
            <dd className="text-muted">{profile.location}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
