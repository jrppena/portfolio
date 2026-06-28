import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import type { NavItem, SocialLink } from "@/types";

export const siteConfig = {
  name: "Joseph Ryan Peña",
  handle: "jrppena",
  role: "Junior Full Stack Developer",
  title: "Joseph Ryan Peña — Full Stack Developer",
  description:
    "Junior Full Stack Developer building web products end-to-end with React, TypeScript, and FastAPI. UPLB Computer Science, Cum Laude.",
  location: "Goa, Camarines Sur",
  email: "penajosephryan19@gmail.com",
  phone: "+63 907 052 3221",
  github: "https://github.com/jrppena",
  linkedin: "https://www.linkedin.com/in/jrppena",
  cv: "/cv.pdf",
  url: "https://jrppena.vercel.app",
} as const;

export const navItems: NavItem[] = [
  { index: "00", label: "Home", href: "home" },
  { index: "01", label: "About", href: "about" },
  { index: "02", label: "Featured", href: "featured" },
  { index: "03", label: "Work", href: "work" },
  { index: "04", label: "Contact", href: "contact" },
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: siteConfig.github, icon: GithubIcon },
  { label: "LinkedIn", href: siteConfig.linkedin, icon: LinkedinIcon },
  { label: "Email", href: `mailto:${siteConfig.email}`, icon: Mail },
];
