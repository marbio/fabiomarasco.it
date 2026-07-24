import Image from "next/image";
import {
  HiOutlineAcademicCap,
  HiOutlineComputerDesktop,
  HiOutlineStar,
  HiOutlineBriefcase,
  HiOutlineCube,
  HiOutlineMusicalNote,
  HiOutlineGlobeAlt,
} from "react-icons/hi2";
import { MdAccessibility } from "react-icons/md";
import { TbGauge, TbLeaf } from "react-icons/tb";
import { FiCode, FiMail, FiLinkedin } from "react-icons/fi";

const timeline = [
  {
    icon: HiOutlineAcademicCap,
    period: "2007",
    role: "Java Developer",
    company: "Università della Calabria",
    description: "Tirocinio didattico presso il Dipartimento di Elettronica, Informatica e Sistemistica.",
  },
  {
    icon: FiCode,
    period: "2008 – 2012",
    role: "Web Developer",
    company: "Euroidee S.r.l.",
    description: "Sviluppo full-stack di applicazioni web e portali enterprise.",
  },
  {
    icon: HiOutlineComputerDesktop,
    period: "2012 – 2016",
    role: "Front-End Developer",
    company: "E-commerce Platforms",
    description: "Piattaforme digitali per brand luxury internazionali.",
  },
  {
    icon: HiOutlineStar,
    period: "2016 – 2023",
    role: "Senior Front-End Developer",
    company: "Gruppo SCAI",
    description: "YNAP (YOOX NET-A-PORTER) e altri progetti enterprise.",
  },
  {
    icon: HiOutlineBriefcase,
    period: "2023 – Oggi",
    role: "Senior Front-End Engineer",
    company: "GFT Italia",
    description: "Architetture scalabili, performance, accessibilità e leadership tecnica.",
  },
];

const specializations = [
  {
    icon: HiOutlineCube,
    title: "Architettura Front-End",
    iconColor: "text-orange-500",
    iconBg: "bg-orange-50",
    items: ["React, Next.js, TypeScript", "Design System", "Monorepo", "Component-Driven Development", "Scalabilità e manutenibilità"],
  },
  {
    icon: MdAccessibility,
    title: "Accessibilità",
    iconColor: "text-green-500",
    iconBg: "bg-green-50",
    items: ["WCAG 2.1", "WAI-ARIA", "Audit e remediation", "Inclusive Design", "Formazione e affiancamento dei team"],
  },
  {
    icon: TbGauge,
    title: "Performance Engineering",
    iconColor: "text-blue-500",
    iconBg: "bg-blue-50",
    items: ["Core Web Vitals", "Rendering strategies", "Caching", "Bundle optimization", "Lighthouse, Web Vitals"],
  },
];

const techTags = [
  "React", "Next.js", "TypeScript", "Vue.js", "Nuxt.js",
  "JavaScript (ES6+)", "Node.js", "GraphQL", "HTML5", "CSS3",
  "Sass", "Tailwind CSS", "Webpack", "Turborepo", "Git",
  "GitHub Actions", "CI/CD", "Jest", "Testing Library", "Playwright",
  "Okta", "NextAuth", "JWT", "Lighthouse", "Axe",
  "Figma", "Storybook", "ESLint", "Prettier",
];

const hobbies = [
  { icon: HiOutlineMusicalNote, label: "Musica Indie", description: "La colonna sonora delle mie giornate.", iconColor: "text-orange-500", iconBg: "bg-orange-50" },
  { icon: TbLeaf, label: "Giardinaggio", description: "Coltivare pazienza e nuove idee.", iconColor: "text-green-500", iconBg: "bg-green-50" },
  { icon: HiOutlineGlobeAlt, label: "Famiglia e viaggi", description: "Le mie radici e la mia ispirazione.", iconColor: "text-blue-500", iconBg: "bg-blue-50" },
];

export default function About() {
  return (
    <div className="flex flex-col flex-1 bg-zinc-50 font-sans">
      <main className="w-full max-w-6xl mx-auto flex flex-col gap-24 py-24 px-8">

        {/** Hero */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-5">
            <span className="text-sm font-semibold uppercase tracking-widest text-orange-500">About me</span>
            <h1 className="text-4xl font-bold tracking-tight text-zinc-950 leading-tight">
              Il mio percorso, le mie competenze, la mia visione<span className="text-orange-500">.</span>
            </h1>
            <div className="flex flex-col gap-3 text-zinc-600 font-serif text-base leading-7">
              <p>Sono un Senior Front-End Engineer con oltre 15 anni di esperienza nello sviluppo web.</p>
              <p>Progetto architetture front-end scalabili e guido iniziative di accessibilità e performance engineering per applicazioni web enterprise.</p>
              <p>Il mio obiettivo è creare esperienze digitali di qualità, accessibili a tutti e performanti nel tempo.</p>
            </div>

          </div>
          <div className="hidden lg:flex items-center justify-center">
            <Image
              src="/fabio.jfif"
              alt="Fabio Marasco"
              width={600}
              height={280}
              className="rounded-lg object-cover"
            />

          </div>
        </div>

        {/** Timeline */}
        <div className="flex flex-col gap-8">
          <h2 className="text-2xl font-bold text-zinc-950">Il mio percorso</h2>
          <div className="relative">
            {/* horizontal line */}
            <div className="absolute top-8 left-8 right-8 h-px bg-zinc-200 hidden lg:block" />
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
              {timeline.map(({ icon: Icon, period, role, company, description }) => (
                <div key={role} className="flex flex-col items-start lg:items-center gap-3">
                  <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white">
                    <Icon className="h-6 w-6 text-zinc-500" />
                  </div>
                  <div className="flex flex-col gap-1 lg:items-center lg:text-center">
                    <span className="text-sm font-semibold text-orange-500">{period}</span>
                    <span className="font-semibold text-zinc-950">{role}</span>
                    <span className="text-sm text-zinc-500">{company}</span>
                    <p className="mt-1 text-xs text-zinc-400 leading-relaxed">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/** Specializations */}
        <div className="flex flex-col gap-8">
          <h2 className="text-2xl font-bold text-zinc-950">Le aree in cui porto maggiore valore</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {specializations.map(({ icon: Icon, title, iconColor, iconBg, items }) => (
              <div key={title} className="flex flex-col gap-4 rounded-lg border border-zinc-200 bg-white p-6">
                <div className="flex items-center gap-3">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${iconBg}`}>
                    <Icon className={`h-6 w-6 ${iconColor}`} />
                  </div>
                  <h3 className="font-bold text-zinc-950 leading-tight">{title}</h3>
                </div>
                <ul className="flex flex-col gap-1.5">
                  {items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-zinc-600">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/** Approccio + Tech */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Il mio approccio */}
          <div className="flex flex-col gap-5">
            <h2 className="text-2xl font-bold text-zinc-950">Il mio approccio</h2>
            <div className="flex flex-col gap-4 text-zinc-600 font-serif leading-7">
              <p>Non considero il front-end semplicemente come implementazione di interfacce. Credo che qualità, accessibilità, performance e manutenibilità debbano essere integrate fin dalle prime fasi di progettazione.</p>
              <p>Collaboro con sviluppatori, designer, QA e stakeholder per definire standard condivisi, promuovere best practice e creare soluzioni sostenibili nel tempo.</p>
              <p>Integro quotidianamente strumenti di AI nel mio workflow per aumentare produttività, qualità del codice e velocità di delivery.</p>
            </div>
            <blockquote className="border-l-4 border-orange-500 pl-4 mt-2">
              <p className="text-zinc-950 font-semibold leading-snug">
                La qualità non è mai un caso. È il risultato di scelte consapevoli e attenzione ai dettagli.
              </p>
            </blockquote>
          </div>

          {/* Tecnologie */}
          <div className="flex flex-col gap-5">
            <h2 className="text-2xl font-bold text-zinc-950">Tecnologie e strumenti</h2>
            <div className="flex flex-wrap gap-2">
              {techTags.map((tag) => (
                <span key={tag} className="rounded border border-zinc-200 bg-white px-3 py-1 text-sm text-zinc-700">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/** Hobby + CTA */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Oltre il lavoro */}
          <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-bold text-zinc-950">Oltre il lavoro</h2>
            <div className="grid grid-cols-3 gap-4">
              {hobbies.map(({ icon: Icon, label, description, iconColor, iconBg }) => (
                <div key={label} className="flex flex-col gap-3">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-full ${iconBg}`}>
                    <Icon className={`h-5 w-5 ${iconColor}`} />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-zinc-950">{label}</p>
                    <p className="text-xs text-zinc-500 mt-0.5 leading-relaxed">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Parliamone */}
          <div className="flex flex-col gap-5">
            <h2 className="text-2xl font-bold text-zinc-950">Parliamone</h2>
            <p className="text-zinc-600 font-serif leading-7">
              Sono sempre interessato a nuove sfide, collaborazioni e opportunità di crescita.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:ciao@fabiomarasco.it"
                className="flex items-center gap-2 rounded-md bg-orange-500 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-orange-600"
              >
                <FiMail className="h-4 w-4" />
                Scrivimi una email
              </a>
              <a
                href="https://www.linkedin.com/in/fabiomarasco"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-md border border-zinc-200 bg-white px-5 py-3 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
              >
                <FiLinkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
