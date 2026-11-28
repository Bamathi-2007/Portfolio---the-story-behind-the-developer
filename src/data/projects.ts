export type ProjectGlyph =
  | "calculator"
  | "recycle"
  | "civic"
  | "bridge"
  | "clara"
  | "beacon"
  | "bank";

export type ProjectTone = "gold" | "sage" | "moss";

export interface Project {
  id: string;
  name: string;
  kicker: string;
  problem: string;
  whatItDoes: string;
  /** Only verified technologies. Leave empty when the stack is not known. */
  technologies: string[];
  role?: string;
  status?: string;
  team?: string;
  repoUrl?: string;
  glyph: ProjectGlyph;
  tone: ProjectTone;
}

export const projects: Project[] = [
  {
    id: "purple-calculator",
    name: "Purple Calculator",
    kicker: "Web · First builds",
    problem: "Arithmetic shouldn't need a page reload.",
    whatItDoes:
      "A small in-browser calculator for the four basic arithmetic operations.",
    technologies: ["HTML", "CSS", "JavaScript"],
    role: "Personal project — the interface and the calculation logic.",
    repoUrl: "https://github.com/Bamathi-2007/purple-calculator",
    glyph: "calculator",
    tone: "gold",
  },
  {
    id: "trash-tracker",
    name: "Trash Tracker",
    kicker: "Collaborative prototype",
    problem: "Hostel cleanliness is hard to keep fair, visible, and shared.",
    whatItDoes:
      "A smart waste-management prototype that tracks residents' cleanliness contributions with a points system and a leaderboard.",
    technologies: ["Python", "Face recognition"],
    role: "Collaborative team prototype — one of the contributors.",
    status: "Prototype",
    repoUrl: "https://github.com/Joy-boy00/trash-tracker",
    glyph: "recycle",
    tone: "sage",
  },
  {
    id: "civic-resolve",
    name: "Civic Resolve",
    kicker: "Civic platform",
    problem: "Public complaints disappear into queues with no visible progress.",
    whatItDoes:
      "A civic issue resolution platform where citizens submit complaints, prioritise issues, and track resolution progress.",
    technologies: [],
    role: "Team project, selected at the college level for Smart India Hackathon 2025.",
    status: "Selected · SIH 2025 (college level)",
    repoUrl: "https://github.com/ar-lw/Civic-Resolve",
    glyph: "civic",
    tone: "moss",
  },
  {
    id: "bridgeup",
    name: "BridgeUp",
    kicker: "Mentorship concept",
    problem: "Juniors often don't know which senior to ask for help.",
    whatItDoes:
      "A student mentorship platform concept connecting juniors and seniors by availability and problem fit, exploring how peer mentorship could become more accessible.",
    technologies: [],
    role: "Concept-stage exploration.",
    status: "Concept",
    repoUrl: "https://github.com/Bamathi-2007/BridgeUp",
    glyph: "bridge",
    tone: "gold",
  },
  {
    id: "clara",
    name: "CLARA",
    kicker: "LLM experiment",
    problem: "I wanted to see what an assistant of my own could feel like.",
    whatItDoes:
      "An experimental LLM chat assistant with a Gradio chat interface, powered by Google's Gemini API. Not an autonomous agent.",
    technologies: ["Python", "Gemini API", "Gradio"],
    role: "Personal prototype — my first LLM-based assistant.",
    status: "Experimental prototype",
    repoUrl: "https://github.com/Bamathi-2007/Clara",
    glyph: "clara",
    tone: "sage",
  },
  {
    id: "stem-alert",
    name: "STEM Emergency Alert Prototype",
    kicker: "STEM Innovators Expo · Second prize",
    problem: "In an emergency, reaching a guardian quickly matters.",
    whatItDoes:
      "A button-based emergency alert concept that sends email notifications to guardians.",
    technologies: [],
    role: "Presented at STEM Innovators Expo 2025, where it received second prize.",
    status: "Prototype · Second prize 2025",
    glyph: "beacon",
    tone: "gold",
  },
  {
    id: "campus-banking",
    name: "Campus Banking Integration",
    kicker: "Campus Innovation '26",
    problem: "PS95 — Campus Banking System Integration.",
    whatItDoes:
      "A team project built around the PS95 — Campus Banking System Integration problem statement.",
    technologies: [],
    role: "One of six team members.",
    status: "Team project",
    team: "Team of 6 · Campus Innovation '26",
    glyph: "bank",
    tone: "moss",
  },
];
