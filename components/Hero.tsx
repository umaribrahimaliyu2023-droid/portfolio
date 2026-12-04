import type { CSSProperties } from "react";
import Image from "next/image";
import { hero, profile } from "@/lib/content";

export default function Hero() {
  // Flatten the headline into words so each can be declassified in turn.
  let wordIndex = 0;

  return (
    <section id="top" className="scroll-mt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-12 sm:px-8 sm:pb-28 sm:pt-20 lg:min-h-[calc(100svh-4.25rem)] lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <h1 className="font-display text-[clamp(2.75rem,7.2vw,5.75rem)] font-extrabold leading-[0.98] tracking-tight">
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

          <p className="mt-8 max-w-xl text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">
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
        </div>

        <figure className="mx-auto w-full max-w-sm lg:max-w-none">
          <div className="relative isolate">
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 translate-x-3 translate-y-3 bg-highlight sm:translate-x-4 sm:translate-y-4"
            />
            <div className="declass-image bg-line/40">
              <Image
                src={profile.image.src}
                alt={profile.image.alt}
                width={800}
                height={1000}
                priority
                sizes="(min-width: 1024px) 40vw, 384px"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>
          <figcaption className="mt-6 font-display">
            <span className="block text-lg font-bold">{profile.name}</span>
            <span className="block text-base text-muted">{profile.role}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
