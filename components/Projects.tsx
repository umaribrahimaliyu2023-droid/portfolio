import { projects } from "@/lib/content";

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-16 border-t border-ink/15"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <h2
          id="projects-heading"
          className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl"
        >
          Selected work
        </h2>

        <ul className="mt-12 border-t-2 border-ink">
          {projects.map((project) => {
            const body = (
              <>
                <div>
                  <h3 className="font-display text-2xl font-bold leading-snug sm:text-3xl">
                    <span className="bg-linear-to-r from-highlight to-highlight bg-[length:0%_100%] bg-no-repeat transition-[background-size] duration-300 group-hover:bg-[length:100%_100%]">
                      {project.title}
                    </span>
                  </h3>
                  <p className="mt-1 font-display text-base text-muted">
                    {project.kind}
                  </p>
                </div>
                <div>
                  <p>{project.summary}</p>
                  <p className="mt-2 font-semibold">{project.outcome}</p>
                  <ul className="mt-4 flex flex-wrap gap-2 font-display text-sm">
                    {project.tags.map((tag) => (
                      <li key={tag} className="border border-ink/30 px-2.5 py-0.5">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            );

            const rowClass =
              "group grid gap-4 border-b border-ink/15 py-8 md:grid-cols-[2fr_3fr] md:gap-12";

            return (
              <li key={project.title}>
                {project.href ? (
                  <a href={project.href} className={rowClass}>
                    {body}
                  </a>
                ) : (
                  <div className={rowClass}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
