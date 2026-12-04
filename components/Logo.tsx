import { profile } from "@/lib/content";

/** Up to two initials from a full name: "Ada Lovelace" becomes "AL". */
function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

/**
 * Personal mark: an ink tile with the owner's initials and a yellow bar
 * underneath, the same bar that appears in the favicon and the hero reveal.
 * Decorative only; the adjacent text carries the name.
 */
export default function Logo() {
  return (
    <span
      aria-hidden="true"
      className="relative inline-flex size-10 shrink-0 items-center justify-center bg-ink font-display text-lg font-extrabold leading-none tracking-tighter text-paper"
    >
      <span className="-translate-y-0.5">{initials(profile.name)}</span>
      <span className="absolute inset-x-2.5 bottom-2 h-1 bg-highlight" />
    </span>
  );
}
