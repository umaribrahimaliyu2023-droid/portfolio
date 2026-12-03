import Image from "next/image";
import type { Project } from "@/lib/content";

/**
 * Image slot for a project card. Shows the project's image when one is set
 * in lib/content.ts, otherwise a neutral hatched placeholder.
 */
export default function ProjectImage({ image }: Pick<Project, "image">) {
  if (image) {
    return (
      <Image
        src={image.src}
        alt={image.alt}
        width={1200}
        height={750}
        sizes="(min-width: 1152px) 560px, (min-width: 640px) 45vw, 100vw"
        className="aspect-[16/10] w-full object-cover"
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex aspect-[16/10] w-full items-center justify-center bg-ink/[0.06] font-display text-sm text-muted [background-image:repeating-linear-gradient(135deg,transparent_0_10px,rgb(16_24_38/0.05)_10px_11px)]"
    >
      Project image
    </div>
  );
}
