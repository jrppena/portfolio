import { Download, Mail, MapPin, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/config/site";

const details = [
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone.replace(/\s/g, "")}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: siteConfig.location,
    href: undefined,
  },
];

export function Contact() {
  return (
    <section id="contact" className="bg-grid scroll-mt-20 border-t border-border px-6 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-4xl text-center">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            [ 04 ] Contact
          </p>
          <h2 className="mt-6 font-display text-6xl font-bold leading-[0.95] tracking-tight sm:text-7xl">
            <span className="block text-foreground">Got a project?</span>
            <span className="block text-foreground/25">Let&apos;s build it.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base text-muted sm:text-lg">
            Open to full-time roles, contract work, and partnerships. Happy to
            chat about React products, FastAPI services, or shipping for the
            Filipino market.
          </p>
        </Reveal>

        <Reveal
          delay={120}
          className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border text-left sm:grid-cols-3"
        >
          {details.map(({ icon: Icon, label, value, href }) => {
            const content = (
              <>
                <Icon className="h-4 w-4 text-accent" />
                <p className="mt-4 font-mono text-[0.6rem] uppercase tracking-wider text-faint">
                  {label}
                </p>
                <p className="mt-1 break-words text-sm text-foreground">{value}</p>
              </>
            );
            return href ? (
              <a
                key={label}
                href={href}
                className="bg-background p-6 transition-colors hover:bg-surface"
              >
                {content}
              </a>
            ) : (
              <div key={label} className="bg-background p-6">
                {content}
              </div>
            );
          })}
        </Reveal>

        <Reveal delay={200} className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href={`mailto:${siteConfig.email}`} variant="primary" size="lg">
            <Mail className="h-4 w-4" />
            Send a message
          </Button>
          <Button
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            size="lg"
          >
            <GithubIcon className="h-4 w-4" />
            GitHub
          </Button>
          <Button
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            size="lg"
          >
            <LinkedinIcon className="h-4 w-4" />
            LinkedIn
          </Button>
          <Button
            href={siteConfig.cv}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            size="lg"
          >
            <Download className="h-4 w-4" />
            CV
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
