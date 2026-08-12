// Each entry becomes one card in the horizontal-scroll "Projects" row.
// `story` is optional — when present, it renders as an expandable "Read the story" panel.

export const projects = [
  {
    icon: '<path d="M3 11l9-8 9 8M5 10v10h14V10"/>',
    tag: "Notion · ArcGIS · Client Ops",
    title: "Town of Kensington Inventory Management System",
    description:
      "Spearheaded an online inventory system to geographically plot physical resources for an existing ArcGIS visualization maintained by Montgomery County. Ran client comms and 5 project sprints as team lead.",
    dates: "Aug – Dec 2023",
    link: null,
    story: null,
  },
  {
    icon: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    tag: "MySQL · Excel",
    title: "Game Console Database — Design & Modeling",
    description:
      'Designed a relational database with 8 tables mapping consoles to their games. Entered 1,100+ data points into relational tables with meticulous accuracy. Built for INST327 (Database Design and Modeling).',
    dates: "Aug – Dec 2022",
    link: "https://github.com/jnguye79/MySQL/tree/main/INST327",
    story: [
      "A small-scale replica of a console-and-game catalog, built to put ER diagrams, normalization, and indexing into practice rather than just read about them.",
      "We also built role-specific views — the kind where finance only needs sales data but retail needs inventory too — with Patrice Shumate and Benjamin Zheng filling out the relational tables.",
    ],
  },
  {
    icon: '<path d="M9 20l-5.5-2V4L9 6m0 14l6-2m-6 2V6m6 12l5.5 2V6L15 4m0 14V4m0 0L9 6"/>',
    tag: "Python · Tableau · GitHub",
    title: "Washington Data Crash Files — Data Analyst L4",
    description:
      'Partnered with the Washington Traffic Safety Commission to clean and geo-spatially analyze crash data supporting the "Target Zero" action plan; presented trends around major events and peak congestion. Built at Info Challenge 2023 (sponsored by EY & USNA).',
    dates: "Feb – Mar 2023",
    link: "https://github.com/jnguye79/IC2023",
    story: [
      'WTSC asked for help chasing "Target Zero" — a future with no traffic fatalities in Washington. The data arrived as raw coordinates, so the first challenge was reverse-geocoding thousands of points in Python before any real analysis could begin.',
      "The patterns held up: crashes were roughly 3x more common outside a driver's home county, with clusters around Seattle, Spokane, and state entry points tied to game-day traffic. Built with Anthony Capasso and John Dutan.",
    ],
  },
  {
    icon: '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/>',
    tag: "Figma · UI/UX",
    title: "iSchool Design Challenge — 1st Place, Makeathon 2023",
    description:
      "Redesigned the College of Information Studies site to map each major to real job roles — the skills, courses, and clubs each path needs. Won 1st place among UXTerps Makeathon teams at UMD.",
    dates: "Mar 2023",
    link: "https://github.com/jnguye79/Makeathon2023",
    certLink: "/ischool-1st-place.pdf",
    story: [
      "New Information Science students had one recurring question the college's site didn't answer well: beyond a list of job titles, what skills, courses, and clubs should I actually pursue for a given role?",
      "We redesigned the page to map each major to real job paths, with a sample resume at the bottom. It won 1st place among UXTerps Makeathon teams, with Claudia Aguilar and Omena Aboagye on the team.",
    ],
  },
  {
    icon: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    tag: "JavaScript · Fetch API",
    title: "Pokémon API Database",
    description:
      "Built a searchable Pokémon database for INST377 (Dynamic Web Applications) using async/await, the Fetch API, and localStorage — letting users filter by type, stats, and movesets instead of just name or generation.",
    dates: "Dec 2022",
    link: "https://github.com/jnguye79/INST377-Final-Project",
    story: [
      "Existing Pokédex sites all organize by generation, which isn't much help if you only remember a move or a stat, not a name. We built filtering by type, physical traits, and movesets instead.",
      "This was my first real dive into async/await, the Fetch API, and localStorage — with Anthony Capasso setting up storage. It's also what pushed me to start building my personal portfolio afterward.",
    ],
  },
];
