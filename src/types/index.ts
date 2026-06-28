import type { ComponentType, SVGProps } from "react";

/** Any icon component that accepts a className — lucide icons or our brand SVGs. */
export type IconType = ComponentType<SVGProps<SVGSVGElement>>;

export interface NavItem {
  /** Two-digit index label shown before the name, e.g. "01". */
  index: string;
  label: string;
  /** Section id this links to (without the leading #). */
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: IconType;
}

export interface RecognitionItem {
  title: string;
  meta: string;
  icon: IconType;
}

export interface SkillGroup {
  label: string;
  icon: IconType;
  skills: string[];
}

export interface ExperienceEntry {
  period: string;
  role: string;
  org: string;
  description: string;
  tags: string[];
}

export interface ProjectStat {
  value: string;
  label: string;
}

export interface FeatureCard {
  icon: IconType;
  title: string;
  description: string;
}

export interface FeaturedProject {
  name: string;
  tagline: string;
  status: string;
  period: string;
  summary: string;
  stats: ProjectStat[];
  tags: string[];
  problem: string;
  approach: string;
  outcome: string;
  features: FeatureCard[];
  links: { label: string; href: string }[];
  images?: string[];
}

export interface OtherProject {
  name: string;
  status: string;
  domain: string;
  description: string;
  tags: string[];
  href: string;
  images?: string[];
}
