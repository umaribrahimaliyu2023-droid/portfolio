import Section from "@/components/Section";
import { about, profile } from "@/lib/content";

export default function About() {
  return (
    <Section id="about" heading={about.heading}>
      <div className="grid gap-12 lg:grid-cols-[5fr_4fr] lg:gap-20">
        <div className="max-w-prose space-y-6">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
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
    </Section>
  );
}
