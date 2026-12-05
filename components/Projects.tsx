import Link from "next/link";
import Section from "@/components/Section";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/content";

/** Home page section: featured projects, with a way into the full page. */
export default function Projects() {
  const featured = projects.filter((project) => project.featured);

  return (
    <Section id="projects" heading="Practical learning">
      <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </ul>

      <p className="mt-12">
        <Link
          href="/projects"
          className="inline-block border-2 border-ink px-6 py-3 font-display text-lg font-semibold transition-colors hover:bg-ink hover:text-paper"
        >
          View all projects
        </Link>
      </p>
    </Section>
  );
}
