import type { ProjectStat } from "@/types";

export const profile = {
  availability: "Available for work",
  locationLine: "Goa, Camarines Sur PH · UTC+8",
  firstName: "Joseph Ryan",
  lastName: "Peña",
  tagline: "Full-stack developer shipping end-to-end products.",
  intro:
    "I build web products end-to-end — from database schema to pixel-perfect UI. Currently a Junior Full Stack Developer at Offshorly Ltd., shipping React and TypeScript interfaces, FastAPI services, and AI-assisted tooling. UPLB Computer Science, Cum Laude, Batch 2025.",
  currentlyLabel: "Currently",
  currentlyValue: "Full Stack @ Offshorly",
  portraitCaption: "~/portrait.jpg",
};

export const heroStats: ProjectStat[] = [
  { value: "1.52", label: "GWA · Cum Laude" },
  { value: "12+", label: "Months Exp." },
  { value: "4+", label: "Projects" },
];

export const aboutCopy = {
  heading: { line1: "I ship", line2: "end-to-end." },
  paragraphs: [
    "Fresh Computer Science graduate from the University of the Philippines Los Baños (Cum Laude, Batch 2025). Over the last few years I've built MERN apps, async FastAPI services, and AI-powered platforms — and won a hackathon along the way.",
    "These days I work across the whole stack: writing the schema, wiring the backend, polishing the UI, and reviewing every PR before it ships. I lean on Claude Code in plan mode to architect first, but keep ownership of the specs, code review, and quality checks.",
  ],
  closing:
    "Hiring a generalist who owns the full stack and gets work in front of real users? Let's talk.",
};
