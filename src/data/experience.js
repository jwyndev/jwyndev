// Each entry becomes one card in the "Where I've worked" section.
// `icon` is the inner SVG markup rendered inside a 24x24 viewBox icon square.

export const experience = [
  {
    icon: '<path d="M3 3v18h18"/><path d="M7 13l3-3 3 3 5-6"/>',
    category: "Full-Time",
    title: "Survey Operations Analyst",
    company: "Collage Group",
    location: "Bethesda, MD",
    dates: "Mar 2024 – Jul 2026",
    bullets: [
      "Programmed and deployed 220+ market research surveys using the Decipher survey platform.",
      "Monitored Cost Per Interview (CPI) and Incidence Rate (IR) to optimize project performance.",
      "Applied structured quality checks to catch and disqualify an average of ~500 invalid respondents per deployment cycle, maintaining data accuracy and integrity.",
      "Built custom audience segments in Python for the client-facing platform.",
      "Updated Snowflake databases and S3 buckets for urgent audience changes and timely delivery.",
    ],
  },
  {
    icon: '<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/>',
    category: "Teaching",
    title: "Teaching Assistant",
    company: "University of Maryland",
    location: "College Park, MD",
    dates: "Aug – Dec 2023",
    bullets: [
      "Directed 13 class sessions and 30+ office hours, providing personalized academic support.",
      "Managed and resolved 80+ inquiries through the course ticketing system.",
      "Coordinated weekly faculty meetings to strategize course content and resolve issues.",
    ],
  },
  {
    icon: '<path d="M6 2v20M6 2c0 4 4 4 4 0M18 2v20M15 8h6M18 8v14"/>',
    category: "Service",
    title: "Head Waiter",
    company: "Pho An Loi",
    location: "Frederick, MD",
    dates: "Nov – Dec 2020",
    bullets: [
      "Managed a daily average of 150+ customer transactions.",
      "Trained 2 team members on regulatory compliance and operational procedures.",
      "Resolved complex customer inquiries across diverse scenarios.",
    ],
  },
];
