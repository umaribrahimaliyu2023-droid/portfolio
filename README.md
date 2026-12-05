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

- **Profile photo:** `public/profile.jpg`. To change it, replace that file (a 4:5 portrait works best) or put a new image in `public/` and set `profile.image.src`.
- **Project images:** add `image: { src, alt }` to a project (16:10 works best). Projects without one show a hatched placeholder.
- **Social links:** edit the `socials` list in `lib/content.ts`. The footer shows every entry as an icon, and the contact section reuses the GitHub and LinkedIn entries.
- **Project links:** add `links: { github, demo }` to a project; either one is optional, and a project with no links simply shows none. `outcome` is optional too: add it only for a real, measurable result. Set `featured: true` to show a project on the home page. Every project appears on the `/projects` page.

## Contact form (Supabase)

Messages from the contact form are saved to a Supabase table. Set it up once:

1. Create a free project at https://supabase.com.
2. In the dashboard, open **SQL Editor**, paste in `supabase/contact_messages.sql`, and run it. This creates the table and makes it insert-only for the site's public key, so the key can add messages but never read them.
3. Open **Project Settings > API** and copy the **Project URL** and the public key (called "anon" or "publishable").
4. Locally, copy `.env.example` to `.env.local` and fill in the two values. On Netlify, add `SUPABASE_URL` and `SUPABASE_ANON_KEY` under **Site configuration > Environment variables**, then redeploy.
5. Read messages in Supabase under **Table Editor > contact_messages**.

The form checks every field on the server (`lib/contact.ts`), so the rules apply even without JavaScript. A hidden field catches simple spam bots. There is no email notification or rate limiting yet; those are good next steps.

## Colors and logo

The whole palette is defined once, with notes on what each color is for, at the top of `app/globals.css`. Change a value there and the site updates everywhere. The logo (`components/Logo.tsx`) takes its initials from `profile.name`, so it updates when you set your name. The favicon is `app/icon.svg`.

## Structure

```
app/          layout, home page, /projects page, global styles and design tokens
components/   Navbar, Hero, About, Projects, Contact, Footer, plus Section (shared
              spacing and headings) and ProjectImage (image or placeholder)
public/       static images
lib/content.ts  every piece of site copy
lib/contact.ts  contact form validation rules
supabase/       SQL for the contact messages table
```
