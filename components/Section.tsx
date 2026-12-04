import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  heading: string;
  /** Renders the section on the ink background. */
  dark?: boolean;
  children: ReactNode;
};

/**
 * Shared wrapper for every content section, so vertical rhythm, container
 * width, and heading style are defined in exactly one place.
 */
export default function Section({
  id,
  heading,
  dark = false,
  children,
}: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      // scroll-mt clears the sticky navbar (about 73px) when jumping to a section.
      className={`scroll-mt-20 ${
        dark ? "on-dark bg-ink text-paper" : "border-t border-line"
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <h2
          id={headingId}
          className="max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl"
        >
          {heading}
        </h2>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
