import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/source-serif-4";
import "./globals.css";
import { profile } from "@/lib/content";

export const metadata: Metadata = {
  title: `${profile.name} | Cybersecurity learner`,
  description: `${profile.name} is a cybersecurity learner studying ethical hacking: Linux, networking and Python, practised in safe labs.`,
};

export const viewport: Viewport = {
  themeColor: "#edefec", // must stay equal to --color-paper in globals.css
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // data-scroll-behavior keeps the smooth anchor scrolling from globals.css
    // working with client-side navigation between pages.
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a
          href="#main"
          className="absolute left-4 top-4 z-50 -translate-y-20 bg-ink px-4 py-2 font-display text-paper focus:translate-y-0"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
