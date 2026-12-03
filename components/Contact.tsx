import { contact, profile } from "@/lib/content";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="on-dark scroll-mt-16 bg-ink text-paper"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <h2
          id="contact-heading"
          className="max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl"
        >
          {contact.heading}
        </h2>
        <p className="mt-8 max-w-xl text-xl text-paper/80">{contact.body}</p>

        <a
          href={`mailto:${profile.email}`}
          className="mt-10 inline-block break-all bg-highlight px-6 py-4 font-display text-xl font-bold text-ink transition-transform hover:-translate-y-0.5 sm:text-3xl"
        >
          {profile.email}
        </a>

        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-display text-lg font-medium">
          {contact.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="underline decoration-2 underline-offset-8 hover:decoration-highlight"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
