# Portfolio Site

This is the Astro rebuild of the single-file HTML resume site.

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
