import type { ExperienceEntry } from "@/types";

export const experience: ExperienceEntry[] = [
  {
    period: "AUG 2025 — JUL 2026",
    role: "Junior Full Stack Developer",
    org: "Offshorly Ltd. · Remote",
    description:
      "Shipped 20+ high-fidelity React/TypeScript pages from Figma with pixel-perfect fidelity. Implemented Firebase Auth + CASL RBAC across 3+ roles, integrated the Bullhorn CRM API for real-time recruitment data, and configured DBOS async workflows powering a custom reports module for stakeholders.",
    tags: ["React", "TypeScript", "Firebase Auth", "CASL", "Bullhorn API", "DBOS"],
  },
  {
    period: "JUN 2024 — AUG 2024",
    role: "Software Engineering Intern",
    org: "Argon Software Development Services · Remote",
    description:
      "Integrated the Xendit payment gateway with Laravel Livewire using webhook-driven redirects and automated failure handling. Built a voucher system that converts duplicate enrollments into reusable, schedule-based vouchers.",
    tags: ["Laravel", "Livewire", "Xendit", "Webhooks"],
  },
];
