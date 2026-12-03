import type { CSSProperties } from "react";
import { hero } from "@/lib/content";

export default function Hero() {
  // Flatten the headline into words so each can be declassified in turn.
  let wordIndex = 0;

  return (
    <section
      id="top"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-24 pt-16 sm:px-8 sm:pb-32 sm:pt-28"
    >
      <h1 className="font-display text-[clamp(2.75rem,9vw,7.5rem)] font-extrabold leading-[0.95] tracking-tight">
        {hero.headline.map((line) => (
          <span key={line} className="block">
            {line.split(" ").map((word) => {
              const i = wordIndex++;
              return (
                <span key={`${word}-${i}`}>
                  <span
                    className="declass"
                    style={{ "--i": i } as CSSProperties}
                  >
                    {word}
                  </span>{" "}
                </span>
              );
            })}
          </span>
        ))}
      </h1>

      <p className="mt-10 max-w-xl text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">
        {hero.intro}
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 font-display text-lg font-semibold">
        <a
          href={hero.primaryCta.href}
          className="bg-ink px-6 py-3 text-paper transition-colors hover:bg-highlight hover:text-ink"
        >
          {hero.primaryCta.label}
        </a>
        <a
          href={hero.secondaryCta.href}
          className="underline decoration-2 underline-offset-8 hover:decoration-highlight"
        >
          {hero.secondaryCta.label}
        </a>
      </div>
    </section>
  );
}
