# Portfolio

Personal portfolio for an ethical hacker, built with Next.js (App Router), TypeScript and Tailwind CSS v4.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit your content

All copy lives in `lib/content.ts`. Anything marked `PLACEHOLDER` is stand-in text to replace with your own name, email, projects and links.

- **Profile photo:** put your image in `public/` and set `profile.image.src` (a 4:5 portrait works best). The default is `public/profile-placeholder.svg`.
- **Project images:** add `image: { src, alt }` to a project (16:10 works best). Projects without one show a hatched placeholder.
- **Project links:** add `links: { github, demo }` to a project; either one is optional. A project with no links is labelled "Confidential client work". Set `featured: true` to show a project on the home page. Every project appears on the `/projects` page.

## Colors and logo

The whole palette is defined once, with notes on what each color is for, at the top of `app/globals.css`. Change a value there and the site updates everywhere. The logo (`components/Logo.tsx`) takes its initials from `profile.name`, so it updates when you set your name. The favicon is `app/icon.svg`.

## Structure

```
app/          layout, home page, /projects page, global styles and design tokens
components/   Navbar, Hero, About, Projects, Contact, Footer, plus Section (shared
              spacing and headings) and ProjectImage (image or placeholder)
public/       static images
lib/content.ts  every piece of site copy
```
