import {
  Code2,
  Layout,
  Server,
  Smartphone,
  Database,
  Wrench,
} from "lucide-react";
import type { SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    icon: Code2,
    skills: ["Python", "JavaScript", "TypeScript", "Java", "PHP"],
  },
  {
    label: "Frontend",
    icon: Layout,
    skills: ["React", "Next.js", "Tailwind CSS", "TanStack Query", "Zod", "HTML5 / CSS3"],
  },
  {
    label: "Backend",
    icon: Server,
    skills: ["Node.js", "Express", "FastAPI", "Laravel", "SQLAlchemy", "REST APIs"],
  },
  {
    label: "Mobile",
    icon: Smartphone,
    skills: ["Flutter"],
  },
  {
    label: "Databases",
    icon: Database,
    skills: ["PostgreSQL", "NeonDB", "MongoDB", "MariaDB", "Firebase"],
  },
  {
    label: "Tools & AI",
    icon: Wrench,
    skills: ["Git / GitHub", "Claude Code", "GitHub Copilot", "Alembic", "Firebase Auth", "Jira / Trello"],
  },
];
