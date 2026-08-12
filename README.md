# Jimmy Nguyen — Résumé Site (Astro)

This is the Astro rebuild of the single-file HTML résumé site. Same design,
same content, same animations — just restructured so editing content means
editing a data file instead of hunting through HTML.

## Project structure

```
src/
  data/            <- all your content lives here
    site.js        <- name, contact links, hero copy
    experience.js   <- the 3 job cards
    projects.js     <- the 5 project cards (including "Read the story" text)
    education.js    <- the 2 school cards
    skills.js       <- the 6 skill categories

  components/       <- one template per card type, reused by the data above
    Header.astro
    Footer.astro
    ExperienceCard.astro
    ProjectCard.astro
    EducationCard.astro
    SkillCard.astro

  layouts/
    Layout.astro    <- shared <head>, fonts, AOS + analytics scripts, header/footer

  pages/
    index.astro     <- assembles the homepage from the layout + data + components

  styles/
    global.css      <- all the site's CSS, carried over unchanged from the HTML version
```

To change a job, project, skill, or your contact info: edit the matching file in
`src/data/`. You don't need to touch any `.astro` file for routine content updates.

## Running it locally

```
npm install
npm run dev
```

Then open the URL it prints (usually `http://localhost:4321`).

## Building for deployment

```
npm run build
```

This outputs a folder of plain static HTML/CSS/JS to `dist/` — same kind of
output as the single HTML file you had before, just generated instead of
hand-written.

## Deploying

Vercel auto-detects Astro projects with zero config:

1. Push this folder to a GitHub repo (or run `vercel` from inside it directly
   with the Vercel CLI — no GitHub required).
2. Import the repo at vercel.com, or just accept the CLI's prompts.
3. Once deployed, go to the project's **Analytics** tab and click **Enable** —
   that's what activates the `/_vercel/insights/script.js` tag already sitting
   in `src/layouts/Layout.astro`. Nothing else to configure.

GitHub Pages, Netlify, and Cloudflare Pages all work too — the build command
is `npm run build` and the output directory is `dist/` on all of them.

## Adding your photo

In `src/pages/index.astro`, find the `profile-photo` div in the hero section.
Drop your image file into `public/` (e.g. `public/photo.jpg`), then replace
that div with:

```astro
<img src="/photo.jpg" alt={site.name} class="profile-photo" style="object-fit:cover;" />
```

## About the missing "Download Résumé" button

It's intentionally not there. A linked PDF résumé is publicly fetchable by
anyone who finds the URL, and the LaTeX template this content came from
listed a personal phone number in the header — not something to expose to
every visitor. Right now the header, hero, and contact section all point at
"Email Me" / "Get In Touch" instead.

If you want the download back once you have a PDF with the phone number
removed (or you've decided you're fine sharing it), drop the file in
`public/resume.pdf` and swap the "Get In Touch" / "Email Me" buttons back to:

```astro
<a href="/resume.pdf" class="btn btn-outline">Download Résumé</a>
```

in `src/components/Header.astro` and `src/pages/index.astro`.
# jnguye79-new
