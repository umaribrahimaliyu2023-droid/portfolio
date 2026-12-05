import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ProjectCard from "@/components/ProjectCard";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { profile, projects, projectsPage } from "@/lib/content";

export const metadata: Metadata = {
  title: `Projects | ${profile.name}`,
  description: `Lab projects and practice by ${profile.name}: Python, networking and ethical hacking in safe environments.`,
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <section id="top" className="scroll-mt-20">
          <div className="mx-auto max-w-6xl px-5 pb-20 pt-12 sm:px-8 sm:pb-28 sm:pt-20">
            <h1 className="font-display text-5xl font-extrabold leading-none tracking-tight sm:text-7xl">
              {projectsPage.heading}
            </h1>
            <p className="mt-6 max-w-xl text-xl sm:text-2xl sm:leading-relaxed">
              {projectsPage.intro}
            </p>

            <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                  headingLevel={2}
                />
              ))}
            </ul>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
