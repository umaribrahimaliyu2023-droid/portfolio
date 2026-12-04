"use client";

/**
 * Scrolls to the top of the page. No `behavior` is passed on purpose: the
 * browser then follows `scroll-behavior` in globals.css, which is smooth
 * normally and instant for visitors who prefer reduced motion.
 */
export default function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0 })}
      className="inline-flex h-11 items-center gap-2 border-2 border-paper/50 px-4 font-display font-semibold text-paper transition-colors hover:border-highlight hover:bg-highlight hover:text-ink"
    >
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="square"
        aria-hidden="true"
        focusable="false"
        className="size-4"
      >
        <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
      </svg>
      Back to top
    </button>
  );
}
