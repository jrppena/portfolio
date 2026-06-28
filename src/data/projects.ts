import {
  Sparkles,
  ShieldCheck,
  Zap,
  Code2,
  KeyRound,
  FileCheck2,
} from "lucide-react";
import type { FeaturedProject, OtherProject } from "@/types";

export const featuredProject: FeaturedProject = {
  name: "TeachOS",
  tagline: "AI lesson-plan generation for Filipino teachers.",
  status: "Live",
  period: "2026 — PRESENT",
  summary:
    "A provider-agnostic AI lesson-plan platform that generates DepEd MATATAG/ILAW-compliant plans. Built over raw httpx — no vendor SDKs — dispatching to both Google Gemini 2.5 Flash and xAI Grok 3, with teachers bringing their own API key. FastAPI backend Dockerized and deployed on AWS; React 19 frontend on Vercel.",
  stats: [
    { value: "113", label: "Source Files" },
    { value: "9", label: "Async Endpoints" },
    { value: "2", label: "AI Providers" },
    { value: "5+", label: "Enforced Fields" },
  ],
  tags: [
    "React 19",
    "TypeScript",
    "FastAPI",
    "SQLAlchemy 2.0",
    "asyncpg",
    "NeonDB",
    "Firebase Auth",
    "Alembic",
    "Gemini 2.5",
    "Grok 3",
    "Docker",
    "AWS",
    "Vercel",
  ],
  problem:
    "Filipino teachers spend hours hand-formatting lesson plans to the DepEd MATATAG/ILAW standard. Generic AI tools drift from the required format and lock teachers into a single paid provider.",
  approach:
    "Engineered a provider-agnostic generation layer over raw httpx that dispatches to Gemini 2.5 Flash and Grok 3 without vendor SDKs. A structured-prompt + post-validation pipeline overrides 5+ deterministic fields server-side, making format non-compliance impossible regardless of model drift.",
  outcome:
    "A fully async REST API across 9 FastAPI endpoints with zero blocking I/O, paired with a type-safe React 19 + TanStack Query v5 + Zod frontend across 113 files. Backend Dockerized and shipped to AWS; frontend deployed on Vercel. Field-name mismatch bugs eliminated via camelCase ↔ snake_case aliasing at the API boundary.",
  features: [
    {
      icon: Sparkles,
      title: "Provider-agnostic AI",
      description:
        "Raw httpx dispatch to Gemini 2.5 Flash and xAI Grok 3 — no vendor SDKs, two fewer dependencies. Teachers supply their own key.",
    },
    {
      icon: FileCheck2,
      title: "DepEd format enforcement",
      description:
        "Structured prompts plus server-side post-validation override header, signatories, and session labels — compliance is guaranteed.",
    },
    {
      icon: Zap,
      title: "Fully async API",
      description:
        "9 FastAPI endpoints on SQLAlchemy 2.0 async + asyncpg. No blocking I/O — concurrent AI calls and DB writes without contention.",
    },
    {
      icon: Code2,
      title: "Type-safe frontend",
      description:
        "React 19 + TypeScript across 113 files, TanStack Query v5 for server state, and Zod for runtime schema validation.",
    },
    {
      icon: KeyRound,
      title: "Stateless auth",
      description:
        "Firebase Admin SDK verifies a Bearer token on every protected route — credential storage delegated entirely to Firebase.",
    },
    {
      icon: ShieldCheck,
      title: "Bring your own key",
      description:
        "Per-teacher API keys across either provider keep usage costs in the teacher's hands and the platform vendor-neutral.",
    },
  ],
  links: [
    { label: "Landing Page", href: "https://www.teach-os.xyz" },
  ],
  images: ["/images/teach-os/1.png", "/images/teach-os/2.png", "/images/teach-os/3.png"],
};

export const otherProjects: OtherProject[] = [
  {
    name: "AcadBridge",
    status: "LIVE",
    domain: "acadbridge · MERN",
    description:
      "An academic record management system with grade tracking, ReCharts performance visualization, and real-time Socket.io messaging. Hardened with JWT auth, RBAC, and NoSQL-injection prevention — 100% pass rate across 5 security test categories.",
    tags: ["MongoDB", "Express", "React", "Node.js", "Socket.io", "Jest"],
    href: "https://special-problem-5lie.onrender.com",
    images: ["/images/acadbridge/1.png", "/images/acadbridge/2.png", "/images/acadbridge/3.png", "/images/acadbridge/4.png"],
  },
  {
    name: "Flowture",
    status: "1ST RUNNER UP",
    domain: "C(old) St)art 2024 Hackathon",
    description:
      "Built with team UPLBCOSS — an AI-powered dance routine generator and social platform prototype. Took home 2nd Place overall, the Coding Wizardry Award for best frontend design, and the Showstopper Award for most impactful and engaging delivery.",
    tags: ["AI", "React", "Social", "Hackathon"],
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7268571698696716288/",
    images: ["/images/flowture/1.jpg"],
  },
];
