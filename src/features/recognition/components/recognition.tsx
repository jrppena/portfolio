import { Reveal } from "@/components/ui/reveal";
import { recognition } from "@/data/recognition";

export function Recognition() {
  return (
    <section className="border-y border-border px-6 py-14">
      <div className="mx-auto w-full max-w-6xl">
        <Reveal className="flex items-center gap-3">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            [ Recognition ]
          </span>
          <span className="h-px flex-1 bg-border" />
        </Reveal>

        <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {recognition.map(({ title, meta, icon: Icon }, i) => (
            <Reveal
              key={title}
              delay={i * 80}
              className="flex items-start gap-3 bg-background p-5"
            >
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <div>
                <p className="font-medium leading-snug text-foreground">
                  {title}
                </p>
                <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-wider text-faint">
                  {meta}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
