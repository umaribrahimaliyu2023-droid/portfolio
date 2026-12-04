import { profile } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="on-dark border-t border-line-dark bg-ink text-paper/80">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-6 font-display text-sm sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#top" className="underline underline-offset-4 hover:text-paper">
          Back to top
        </a>
      </div>
    </footer>
  );
}
