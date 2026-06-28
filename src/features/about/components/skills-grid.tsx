import { Pill } from "@/components/ui/pill";
import { skillGroups } from "@/data/skills";

export function SkillsGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {skillGroups.map(({ label, icon: Icon, skills }) => (
        <div
          key={label}
          className="rounded-2xl border border-border bg-surface p-5"
        >
          <div className="flex items-center gap-2">
            <Icon className="h-4 w-4 text-accent" />
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
              {label}
            </h3>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <Pill key={skill}>{skill}</Pill>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
