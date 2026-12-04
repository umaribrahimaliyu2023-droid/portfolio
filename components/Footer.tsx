import BackToTop from "@/components/BackToTop";
import SocialIcon from "@/components/SocialIcon";
import { profile, socials } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="on-dark border-t border-line-dark bg-ink text-paper/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <ul aria-label="Social media" className="flex flex-wrap gap-3">
          {socials.map((social) => (
            <li key={social.id}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label} (opens in a new tab)`}
                className="flex size-11 items-center justify-center border-2 border-paper/50 text-paper transition-colors hover:border-highlight hover:bg-highlight hover:text-ink"
              >
                <SocialIcon id={social.id} />
              </a>
            </li>
          ))}
        </ul>

        {/* The wrapper stops the button stretching to full width on phones. */}
        <div>
          <BackToTop />
        </div>
      </div>

      <div className="border-t border-line-dark">
        <p className="mx-auto max-w-6xl px-5 py-6 font-display text-sm sm:px-8">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
