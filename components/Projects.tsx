import Section from "@/components/Section";
import ProjectImage from "@/components/ProjectImage";
import { projects } from "@/lib/content";

export default function Projects() {
  return (
    <Section id="projects" heading="Selected work">
      <ul className="grid gap-8 sm:grid-cols-2">
        {projects.map((project) => (
          <li
            key={project.title}
            // The whole card is clickable through the title link; show the
            // focus ring on the card, not on the title text.
            className="group relative flex flex-col border border-ink/15 bg-white/40 transition-colors hover:border-ink has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-cobalt"
          >
            <ProjectImage image={project.image} />

            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <h3 className="font-display text-2xl font-bold leading-snug">
                {project.href ? (
                  <a
                    href={project.href}
                    className="after:absolute after:inset-0 focus-visible:outline-none"
                  >
                    <span className="bg-linear-to-r from-highlight to-highlight bg-[length:0%_100%] bg-no-repeat transition-[background-size] duration-300 group-hover:bg-[length:100%_100%]">
                      {project.title}
                    </span>
                  </a>
                ) : (
                  project.title
                )}
              </h3>
              <p className="mt-1 font-display text-base text-muted">
                {project.kind}
              </p>

              <p className="mt-6">{project.summary}</p>
              <p className="mt-2 font-semibold">{project.outcome}</p>

              <ul className="mt-auto flex flex-wrap gap-2 pt-6 font-display text-sm">
                {project.tags.map((tag) => (
                  <li key={tag} className="border border-ink/30 px-2.5 py-0.5">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
