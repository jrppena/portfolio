"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Section, SectionLabel } from "@/components/ui/section";
import { education } from "@/data/education";
import { aboutCopy } from "@/data/profile";
import { cn } from "@/lib/utils";
import { ExperienceTimeline } from "./experience-timeline";
import { SkillsGrid } from "./skills-grid";

const tabs = ["Skills", "Experience", "Education"] as const;
type Tab = (typeof tabs)[number];

export function About() {
  const [tab, setTab] = useState<Tab>("Skills");

  return (
    <Section id="about" className="border-t border-border">
      <SectionLabel index="01">About</SectionLabel>

      <div className="mt-8 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="flex flex-col justify-between gap-8">
          <h2 className="font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl">
            <span className="block text-foreground">{aboutCopy.heading.line1}</span>
            <span className="block text-foreground/25">
              {aboutCopy.heading.line2}
            </span>
          </h2>
          <p className="text-base font-medium leading-relaxed text-foreground">
            {aboutCopy.closing}
          </p>
        </div>

        <div className="space-y-5">
          {aboutCopy.paragraphs.map((p) => (
            <p key={p} className="text-base leading-relaxed text-muted">
              {p}
            </p>
          ))}
        </div>
      </div>

      {/* Tab switcher */}
      <div className="mt-14 flex justify-center">
        <div className="inline-flex rounded-full border border-border bg-surface p-1">
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={cn(
                "relative rounded-full px-8 py-2.5 text-sm font-medium transition-colors",
                tab === t ? "text-accent-foreground" : "text-muted hover:text-foreground",
              )}
            >
              {tab === t && (
                <motion.span
                  layoutId="about-tab"
                  className="absolute inset-0 rounded-full bg-accent"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10">{t}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {tab === "Skills" ? (
              <SkillsGrid />
            ) : tab === "Experience" ? (
              <ExperienceTimeline />
            ) : (
              <ExperienceTimeline entries={education} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </Section>
  );
}
