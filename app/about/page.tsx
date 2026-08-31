import Image from "next/image";
import ParticlesBackground from "@/components/particles-background";
import SectionSeparator from "@/components/section-separator";
import SectionTitle from "@/components/section-title";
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
import { FiCode, FiMail, FiLinkedin, FiExternalLink } from "react-icons/fi";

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
    company: "Euroidee Srl",
    description: "Ho contribuito allo sviluppo di applicazioni web e portali enterprise, seguendo l'intero ciclo di vita dei progetti dalla progettazione delle interfacce all'implementazione back-end. Ho realizzato soluzioni full-stack su stack PHP e Java, integrando CMS e collaborando con team e stakeholder anche su iniziative SEO e digital marketing.",
  },
  {
    icon: HiOutlineComputerDesktop,
    period: "2012 – 2016",
    role: "Front-End Developer",
    company: "ScaiLab Srl",
    description: "Ho collaborato allo sviluppo di piattaforme digitali per brand luxury internazionali, realizzando interfacce responsive, performanti e coerenti su diversi dispositivi. Ho sviluppato componenti front-end con HTML, CSS e JavaScript, creato template dinamici con XSLT e contribuito all'evoluzione delle piattaforme con attenzione a qualità, manutenibilità ed esperienza utente.",
  },
  {
    icon: HiOutlineStar,
    period: "2016 – 2023",
    role: "Senior Front-End Developer",
    company: "Gruppo SCAI",
    description: "Ho contribuito allo sviluppo e all'evoluzione di piattaforme e-commerce globali per brand luxury, migliorando scalabilità delle interfacce, qualità applicativa e standardizzazione del front-end. Ho introdotto soluzioni PWA con caching avanzato, progettato design system modulari e promosso best practice condivise, integrando accessibilità WCAG nei componenti e nelle applicazioni.",
  },
  {
    icon: HiOutlineBriefcase,
    period: "2023 – Oggi",
    role: "Senior Front-End Engineer",
    company: "GFT Italia",
    description: "Progetto applicazioni web enterprise per il luxury retail con React, Next.js e TypeScript, definendo architetture modulari in monorepo, standard tecnici condivisi e strategie di performance. Guido iniziative di accessibilità WCAG 2.1, supportando team di sviluppo e QA su adozione, conformità e formazione.",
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
    iconColor: "text-orange-500",
    iconBg: "bg-orange-50",
    items: ["WCAG 2.1", "WAI-ARIA", "Audit e remediation", "Inclusive Design", "Formazione e affiancamento dei team"],
  },
  {
    icon: TbGauge,
    title: "Performance Engineering",
    iconColor: "text-orange-500",
    iconBg: "bg-orange-50",
    items: ["Core Web Vitals", "Rendering strategies", "Caching", "Bundle optimization", "Lighthouse, Lighthouse CI, WebPageTest"],
  },
];

const techTags = [
  "React", "Next.js", "TypeScript", "JavaScript (ES6+)", "Node.js",
  "Front-End Architecture", "Design Systems", "Component-Driven Development", "Monorepo (Turborepo)",
  "Accessibility (WCAG 2.1)", "WAI-ARIA", "Screen Readers",
  "Performance Engineering", "Core Web Vitals", "Lighthouse", "Lighthouse CI", "WebPageTest",
  "Testing Library", "Playwright", "AI Agents", "MCP", "Angular", "Vue.js", "Nuxt.js",
  "Tailwind CSS", "Sass/Scss", "Storybook", "GraphQL",
  "CI/CD", "GitHub Actions", "Webpack", "Git",
  "Okta", "NextAuth", "JWT", "Figma", "ESLint", "Prettier",
];

const aiWorkflowTags = [
  "AI-Assisted Development",
  "Prompt Engineering",
  "AI Agents",
  "Skills Design",
  "MCP (Model Context Protocol)",
  "Workflow Automation",
];

const hobbies = [
  { icon: HiOutlineMusicalNote, label: "Musica Indie", description: "La colonna sonora delle mie giornate.", iconColor: "text-orange-500", iconBg: "bg-orange-50" },
  { icon: TbLeaf, label: "Giardinaggio", description: "Coltivare pazienza e nuove idee.", iconColor: "text-orange-500", iconBg: "bg-orange-50" },
  { icon: HiOutlineGlobeAlt, label: "Famiglia e viaggi", description: "Le mie radici e la mia ispirazione.", iconColor: "text-orange-500", iconBg: "bg-orange-50" },
];

const certifications = [
  {
    title: "Web Accessibility Expert",
    issuer: "Intertek",
    issueDate: "giu 2026",
    expiryDate: "giu 2031",
    credentialId: "ECFPROFESSIONAL2025-00293",
    credentialUrl: "https://app.myopenbadge.com/receive/shared/AotpUgjZD-d5d1987cabe885fbbf0997c1fbdd1418-hJy5uXqvQL8-3/public",
    description: "Certificazione delle competenze per il profilo Web Accessibility Expert, inquadrato dalla norma UNI 11621-3, con focus su implementazione e verifica dell'accessibilità di interfacce, applicazioni e contenuti web. Attesta conoscenze operative sulle linee guida WCAG, capacità di supporto a team e stakeholder e presidio dei processi di miglioramento continuo. Il titolo è emesso da Intertek, ente accreditato Accredia, con validità quinquennale e requisiti di mantenimento professionale.",
  },
  {
    title: "Front-End JavaScript Frameworks: Angular",
    issuer: "Coursera",
    issueDate: "gen 2023",
    expiryDate: "",
    credentialId: "3CJRSJPUJGYV",
    credentialUrl: "https://www.coursera.org/account/accomplishments/certificate/3CJRSJPUJGYV",
    description: "Corso online erogato su Coursera e sviluppato dalla Hong Kong University of Science and Technology, focalizzato sull'ecosistema Angular per lo sviluppo front-end moderno. Approfondisce component architecture, routing, form management e integrazione con TypeScript, con un approccio pratico orientato alla realizzazione di applicazioni web scalabili e manutenibili.",
  },
];

export default function About() {
  return (
    <main className="flex flex-col flex-1 bg-zinc-50 font-sans">

      {/** Hero with particles */}
      <div className="relative overflow-hidden w-full">
        <ParticlesBackground />
        <div className="relative z-10 max-w-6xl w-full mx-auto grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center py-24 px-8">
          <div className="flex flex-col gap-5">
            <h1 className="max-w-xs text-l text-orange-500 uppercase leading-5 tracking-widest">
              About me
            </h1>
            <h2 className="text-4xl font-bold tracking-tight text-zinc-950">
              Il mio percorso, le mie competenze, la mia visione<span className="text-orange-500">.</span>
            </h2>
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
      </div>

      <main className="w-full max-w-6xl mx-auto flex flex-col gap-24 py-24 px-8">
        {/** Introduction */}
        <SectionSeparator />
        <p className="text-xl leading-8 text-zinc-600 font-serif">
          Sono un Senior Front-End Engineer con oltre 15 anni di esperienza nello sviluppo web.
          Progetto architetture front-end scalabili e guido iniziative di accessibilità e performance engineering per applicazioni web enterprise.
          Il mio obiettivo è creare esperienze digitali di qualità, accessibili a tutti e performanti nel tempo.
        </p>
        <SectionSeparator />
        {/** Timeline */}
        <div className="flex flex-col gap-8">
          <SectionTitle>Il mio percorso</SectionTitle>
          <div className="relative">
            {/* vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-zinc-200" />
            <div className="flex flex-col gap-8">
              {[...timeline].reverse().map(({ icon: Icon, period, role, company, description }) => (
                <div key={`${period}-${role}`} className="relative flex items-start gap-4">
                  <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white">
                    <Icon className="h-6 w-6 text-zinc-500" />
                  </div>
                  <div className="flex flex-col gap-1 pt-1">
                    <span className="text-m font-semibold text-orange-500">{period}</span>
                    <span className="font-semibold text-xl text-zinc-950">{role}</span>
                    <span className="text-m text-zinc-600">{company}</span>
                    <p className="mt-1 text-lg text-zinc-600 font-serif leading-8">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/** Corsi e Certificazioni */}
        <div className="flex flex-col gap-8">
          <SectionTitle>Corsi e Certificazioni</SectionTitle>

          <div className="grid grid-cols-1 gap-5">
            {certifications.map(({ title, issuer, issueDate, expiryDate, credentialId, credentialUrl, description }) => (
              <article key={`${title}-${credentialId}`} className="rounded-xl border border-zinc-200 bg-white p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-xl font-semibold text-zinc-950">{title}</h3>
                    <p className="text-lg text-zinc-700">{issuer}</p>
                    <p className="text-m text-zinc-500">Data di rilascio: {issueDate}{expiryDate ? ` · Data di scadenza: ${expiryDate}` : ""}</p>
                    <p className="text-m text-zinc-500">ID credenziali: {credentialUrl ? (
                      <a
                        href={credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1 text-m text-orange-500 "
                      >
                        {credentialId}<FiExternalLink className="h-4 w-4" />
                      </a>
                    ) : credentialId}</p>
                  </div>
                </div>
                <p className="mt-4 text-lg text-zinc-600 font-serif leading-8">{description}</p>
              </article>
            ))}
          </div>
        </div>

        {/** Specializations */}
        <div className="flex flex-col gap-8">
          <SectionTitle>Le aree in cui porto maggiore valore</SectionTitle>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {specializations.map(({ icon: Icon, title, iconColor, iconBg, items }) => (
              <div key={title} className="flex flex-col gap-4 rounded-lg border border-zinc-200 bg-white p-6">
                <div className="flex items-center gap-3">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${iconBg}`}>
                    <Icon className={`h-6 w-6 ${iconColor}`} />
                  </div>
                  <h3 className="font-bold text-lg text-zinc-950 leading-tight">{title}</h3>
                </div>
                <ul className="flex flex-col gap-1.5">
                  {items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-m text-zinc-600">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <SectionSeparator />

        {/* Il mio approccio */}
        <div className="flex flex-col gap-8">
          <SectionTitle>Il mio approccio</SectionTitle>
          <div className="flex flex-col text-xl gap-4 text-zinc-600 font-serif leading-8">
            <p>Non considero il front-end semplicemente come implementazione di interfacce. Credo che qualità, accessibilità, performance e manutenibilità debbano essere integrate fin dalle prime fasi di progettazione.</p>
            <p>Collaboro con sviluppatori, designer, QA e stakeholder per definire standard condivisi, promuovere best practice e creare soluzioni sostenibili nel tempo.</p>
          </div>
          <blockquote className="border-l-4 border-orange-500 pl-4 mt-2">
            <p className="text-zinc-950 font-semibold leading-snug">
              La qualità non è mai un caso. È il risultato di scelte consapevoli e attenzione ai dettagli.
            </p>
          </blockquote>
        </div>

        {/* AI nel workflow */}
        <div className="flex flex-col gap-8">
          <SectionTitle>AI nel workflow</SectionTitle>
          <div className="flex flex-col text-xl gap-4 text-zinc-600 font-serif leading-8">
            <p>Integro quotidianamente strumenti di AI nel mio workflow per aumentare produttività, qualità del codice e velocità di delivery, mantenendo solidità architetturale e manutenibilità.</p>
            <p>Oltre a prompt engineering e AI agents, definisco e adotto skills dedicate per standardizzare attività ricorrenti, migliorare la consistenza degli output e accelerare onboarding e collaborazione tra team. In questo modo riduco il time-to-solution su attività ad alto volume e libero più tempo per decisioni progettuali, qualità dell’esperienza utente e miglioramento continuo del prodotto.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {aiWorkflowTags.map((tag) => (
              <span key={tag} className="rounded-full border border-zinc-200 bg-white px-4 py-2 text-m text-zinc-700">
                {tag}
              </span>
            ))}
          </div>
        </div>


        {/* Tecnologie */}
        <div className="flex flex-col gap-8">
          <SectionTitle>Tecnologie e strumenti</SectionTitle>
          <div className="flex flex-wrap gap-4">
            {techTags.map((tag) => (
              <span key={tag} className="rounded border border-zinc-200 bg-white px-3 py-2 text-m text-zinc-700">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <SectionSeparator />


        {/* Oltre il lavoro */}
        <div className="flex flex-col gap-8">
          <SectionTitle>Oltre il lavoro</SectionTitle>

          <div className="grid grid-cols-3 gap-4">
            {hobbies.map(({ icon: Icon, label, description, iconColor, iconBg }) => (
              <div key={label} className="flex flex-col gap-3">
                <div className={`flex h-12 w-12 items-center justify-center rounded-full ${iconBg}`}>
                  <Icon className={`h-5 w-5 ${iconColor}`} />
                </div>
                <div>
                  <p className="font-semibold text-m text-zinc-950">{label}</p>
                  <p className="text-lg text-zinc-600 mt-0.5 leading-relaxed font-serif">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <SectionSeparator />


        {/* Parliamone */}
        <div className="flex flex-col gap-6">
          <SectionTitle>Parliamone</SectionTitle>
          <p className="text-zinc-600 text-lg font-serif leading-8">
            Sono sempre interessato a nuove sfide, collaborazioni e opportunità di crescita.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="mailto:info@fabiomarasco.it"
              className="flex items-center gap-2 rounded-md bg-orange-500 px-5 py-3 text-m font-medium text-white transition-colors hover:bg-orange-600"
            >
              <FiMail className="h-4 w-4" />
              Scrivimi una email
            </a>
            <a
              href="https://www.linkedin.com/in/fabiomarasco"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-md border border-zinc-200 bg-white px-5 py-3 text-m font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
            >
              <FiLinkedin className="h-4 w-4" />
              Contattami su LinkedIn
            </a>
          </div>
        </div>

      </main>
    </main>
  );
}
