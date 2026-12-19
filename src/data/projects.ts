import {
  CreditCard,
  QrCode,
  ScanLine,
  Radio,
  ShieldCheck,
  CalendarClock,
} from "lucide-react";
import type { FeaturedProject, OtherProject } from "@/types";

export const featuredProject: FeaturedProject = {
  name: "Eventrix",
  tagline: "Award-ceremony platform, from phone checkout to the live stage queue.",
  status: "Live",
  period: "2026 — PRESENT",
  summary:
    "A multi-tenant award-ceremony platform built for a Philippine olympiad organizer, one subdomain per event. Parents and teachers register students for several competitions in one HitPay checkout and get an emailed QR pass per student. On ceremony day, gate staff check students in by QR scan or typed code while an emcee desk drives a realtime Socket.io queue on the venue big screen. React 18 + Vite frontend on Cloudflare; Express 5 + Drizzle + PostgreSQL backend.",
  stats: [
    { value: "86", label: "REST Endpoints" },
    { value: "23", label: "Postgres Tables" },
    { value: "4", label: "User Roles" },
    { value: "5", label: "Check-in Outcomes" },
  ],
  tags: [
    "React 18",
    "TypeScript",
    "Vite",
    "Tailwind",
    "TanStack Query",
    "Zod",
    "Express 5",
    "Drizzle",
    "PostgreSQL",
    "Socket.io",
    "HitPay",
    "Firebase Auth",
    "zxing-wasm",
    "Cloudflare",
  ],
  problem:
    "An olympiad awarding ceremony has to turn many separate registrations into one orderly day. Families often register several students across several competitions and need to pay once, on a phone. On the day, staff must admit only paid students at the gate and call every awardee on stage in the right order, in a crowded venue.",
  approach:
    "Modeled the domain around the ceremony itself (event, competition, edition, subject, award) so one order can combine many competitions into a single HitPay hosted checkout, confirmed by an HMAC-verified webhook. Every paid student gets a printable XXX-XXX QR pass. Gate check-in leans on a database unique constraint, so two devices scanning the same pass at once resolve to one check-in and one \"already checked in\". Queue changes are pushed to every screen through a Socket.io room per event.",
  outcome:
    "Registration and payments run in production at eventrix.live, with gate check-in, the emcee desk, and the live queue built for ceremony day. 86 REST endpoints across 8 route modules sit behind Firebase auth, per-route role guards, and per-user rate limits sized for staff sharing one venue network. Admin waives and refunds land in an audit log.",
  features: [
    {
      icon: CreditCard,
      title: "One checkout, many competitions",
      description:
        "Several students, competitions, and award items in one HitPay hosted checkout. The webhook is verified with HMAC-SHA256 and a constant-time compare.",
    },
    {
      icon: QrCode,
      title: "Printable QR passes",
      description:
        "One XXX-XXX pass per student with no 0/O/1/I mix-ups, emailed with the receipt through MailerSend with a Resend fallback.",
    },
    {
      icon: ScanLine,
      title: "Race-safe gate check-in",
      description:
        "In-browser QR scanning with zxing-wasm or a typed code. Five explicit outcomes: ok, already checked in, unpaid, unknown, wrong event.",
    },
    {
      icon: Radio,
      title: "Realtime live queue",
      description:
        "The emcee desk advances the queue in one atomic step that presents the current awardee and calls the next; Socket.io pushes the snapshot to the big screen.",
    },
    {
      icon: CalendarClock,
      title: "Ceremony program & schedule",
      description:
        "School batch timeslots, awarding time windows with an overrun warning, and a per-student batch override for late changes.",
    },
    {
      icon: ShieldCheck,
      title: "Role-based staff tools",
      description:
        "Requestor, admin, emcee, and gate roles enforced per route. Admins create staff accounts; student search uses POST to keep names out of access logs.",
    },
  ],
  links: [{ label: "Live Site", href: "https://eventrix.live" }],
  images: ["/images/eventrix/1.png", "/images/eventrix/2.jpg"],
};

export const otherProjects: OtherProject[] = [
  {
    name: "Imperium",
    status: "LIVE",
    domain: "imperiuminternational.org · Client build",
    description:
      "A self-paced course marketplace for a Philippine review center. Students pay through HitPay hosted checkout and study SCORM packages in a progress-tracked player. Course uploads are extracted by a durable DBOS workflow, certificates auto-issue as PDFs, and CASL permissions are defined once in the backend and shipped to the React frontend.",
    tags: ["React", "TypeScript", "Express 5", "Prisma", "DBOS", "SCORM", "HitPay"],
    href: "https://imperiuminternational.org",
    images: ["/images/imperium/1.png"],
  },
  {
    name: "TeachOS",
    status: "LIVE",
    domain: "teach-os.xyz · FastAPI + React",
    description:
      "An AI lesson-plan platform that generates DepEd MATATAG/ILAW-compliant plans for Filipino teachers. Raw httpx dispatch to Gemini 2.5 Flash and xAI Grok 3 with teachers bringing their own key, plus server-side post-validation that enforces 5+ format fields regardless of model drift. FastAPI on AWS, React 19 on Vercel.",
    tags: ["React 19", "TypeScript", "FastAPI", "SQLAlchemy 2.0", "Gemini 2.5", "Grok 3", "AWS"],
    href: "https://www.teach-os.xyz",
    images: ["/images/teach-os/1.png", "/images/teach-os/2.png", "/images/teach-os/3.png"],
  },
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
