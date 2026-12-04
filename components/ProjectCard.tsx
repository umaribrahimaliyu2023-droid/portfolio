import ProjectImage from "@/components/ProjectImage";
import type { Project } from "@/lib/content";

const linkClass =
  "underline decoration-2 underline-offset-8 hover:decoration-highlight";

function ExternalLink({
  href,
  label,
  title,
}: {
  href: string;
  label: string;
  title: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={linkClass}
    >
      {label}
      <span className="sr-only">
        {" "}
        for {title} (opens in a new tab)
      </span>
    </a>
  );
}

type ProjectCardProps = {
  project: Project;
  /** Heading level for the title: 3 under a section heading, 2 under a page title. */
  headingLevel?: 2 | 3;
};

/** One project: screenshot slot, description, tags, and public links. */
export default function ProjectCard({
  project,
  headingLevel = 3,
}: ProjectCardProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const { links } = project;
  const hasLinks = Boolean(links?.github || links?.demo);

  return (
    <li className="flex flex-col border border-line bg-surface">
      <ProjectImage image={project.image} />

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <Heading className="font-display text-2xl font-bold leading-snug">
          {project.title}
        </Heading>
        <p className="mt-1 font-display text-base text-muted">{project.kind}</p>

        <p className="mt-6">{project.summary}</p>
        <p className="mt-2 font-semibold">{project.outcome}</p>

        <ul className="mt-auto flex flex-wrap gap-2 pt-6 font-display text-sm">
          {project.tags.map((tag) => (
            <li key={tag} className="bg-paper px-2.5 py-0.5">
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-6 border-t border-line pt-4 font-display">
          {hasLinks ? (
            <div className="flex flex-wrap gap-x-6 gap-y-2 font-semibold">
              {links?.github && (
                <ExternalLink
                  href={links.github}
                  label="GitHub"
                  title={project.title}
                />
              )}
              {links?.demo && (
                <ExternalLink
                  href={links.demo}
                  label="Live demo"
                  title={project.title}
                />
              )}
            </div>
          ) : (
            <p className="text-muted">Confidential client work</p>
          )}
        </div>
      </div>
    </li>
  );
}
