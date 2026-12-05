import Section from "@/components/Section";
import { about, profile } from "@/lib/content";

// One row style for every label/value list in this section.
const row = "grid grid-cols-[8.5rem_1fr] gap-4 border-b border-line py-4";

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
            <div key={fact.term} className={row}>
              <dt className="font-display font-semibold">{fact.term}</dt>
              <dd className="text-muted">{fact.detail}</dd>
            </div>
          ))}
          <div className={row}>
            <dt className="font-display font-semibold">Based in</dt>
            <dd className="text-muted">{profile.location}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-20 grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h3 className="font-display text-2xl font-bold">Education</h3>
          <ul className="mt-6 border-t-2 border-ink">
            {about.education.map((item) => (
              <li key={item.title} className="border-b border-line py-4">
                <p className="font-display font-semibold">{item.title}</p>
                <p className="text-muted">{item.place}</p>
                <p className="text-muted">{item.period}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-2xl font-bold">What I&apos;m learning</h3>
          <dl className="mt-6 border-t-2 border-ink">
            {about.skills.map((skill) => (
              <div key={skill.term} className={row}>
                <dt className="font-display font-semibold">{skill.term}</dt>
                <dd className="text-muted">{skill.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
