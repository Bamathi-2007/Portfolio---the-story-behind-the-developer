export interface AchievementLink {
  label: string;
  href: string;
}

export interface Achievement {
  id: string;
  period: string;
  title: string;
  summary: string;
  details: string[];
  link?: AchievementLink;
  /** Add a URL to a certificate or proof here when you have one. */
  proofUrl?: string | null;
}

export const achievements: Achievement[] = [
  {
    id: "codealpha",
    period: "Feb 2025",
    title: "CodeAlpha — Front-end Developer Intern",
    summary: "Responsive interfaces, built with the web's own tools.",
    details: [
      "Worked with HTML, CSS, and JavaScript.",
      "Focused on responsive frontend development.",
    ],
    proofUrl: null,
  },
  {
    id: "sih",
    period: "2025",
    title: "Smart India Hackathon 2025",
    summary: "Selected at the college level with Civic Resolve.",
    details: [
      "Participated with Civic Resolve, a civic issue resolution platform.",
      "Selected at the college level.",
    ],
    proofUrl: null,
  },
  {
    id: "stem",
    period: "2025",
    title: "STEM Innovators Expo — Second Prize",
    summary: "An emergency alert prototype for guardians.",
    details: [
      "Received second prize at STEM Innovators Expo 2025.",
      "Presented a button-based emergency alert concept that emails guardians.",
    ],
    proofUrl: null,
  },
  {
    id: "avanzo",
    period: "Dec 2025 – Jan 2026",
    title: "Avanzo Cyber Solutions — Cybersecurity Intern",
    summary: "Security tools, technical reporting, and twelve rooms.",
    details: [
      "Exposure to cybersecurity tools and technical reporting.",
      "Completed 12 TryHackMe rooms.",
    ],
    link: { label: "My TryHackMe profile", href: "https://tryhackme.com/p/bamathi07" },
    proofUrl: null,
  },
  {
    id: "amazon-mlss",
    period: "2026",
    title: "Amazon ML Summer School 2026",
    summary: "Selected, then advanced to Round 2.",
    details: ["Selected for Amazon ML Summer School 2026.", "Advanced to Round 2."],
    proofUrl: null,
  },
  {
    id: "leetcode",
    period: "Ongoing",
    title: "LeetCode — 100-day streak",
    summary: "A hundred days, one problem at a time.",
    details: [
      "Reached the 100-day streak milestone.",
      "Continuing to learn Data Structures and Algorithms.",
    ],
    proofUrl: null,
  },
];
