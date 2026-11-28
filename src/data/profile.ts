export interface ProfileLinks {
  github: string;
  linkedin: string;
  /** Add the exact profile URL here. Until then it renders as a marked placeholder. */
  leetcode: string | null;
  email: string;
  tryhackme: string;
}

export const profile = {
  name: "Bamathi Gopalakrishnan",
  displayName: "Bamathi G.",
  monogram: "B.G.",
  role: ["Information Technology Student", "Curious Mind", "Future Builder"],
  location: "Coimbatore, Tamil Nadu, India",
  education: {
    degree: "B.Tech Information Technology",
    institution: "KPR Institute of Engineering and Technology, Coimbatore",
    period: "2024 – 2028",
    year: "Third year",
    cgpa: "8.47 / 10",
  },
  links: {
    github: "https://github.com/Bamathi-2007",
    linkedin: "https://linkedin.com/in/bamathi-gopalakrishnan/",
    leetcode: null,
    email: "bamathi07@gmail.com",
    tryhackme: "https://tryhackme.com/p/bamathi07",
  } satisfies ProfileLinks,
  /**
   * Drop your resume at `public/resume.pdf` and set this to "/resume.pdf".
   * While it is null the resume action renders as a clearly marked placeholder.
   */
  resumePath: null as string | null,
};
