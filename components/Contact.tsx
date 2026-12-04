import Section from "@/components/Section";
import ContactForm from "@/components/ContactForm";
import { contact, profile } from "@/lib/content";

export default function Contact() {
  return (
    <Section id="contact" heading={contact.heading} dark>
      <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="max-w-xl text-xl text-paper/80">{contact.body}</p>

          <a
            href={`mailto:${profile.email}`}
            className="mt-10 inline-block break-all bg-highlight px-6 py-4 font-display text-xl font-bold text-ink transition-transform hover:-translate-y-0.5 sm:text-2xl"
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

        <ContactForm />
      </div>
    </Section>
  );
}
