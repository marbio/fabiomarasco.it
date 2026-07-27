import Link from "next/link";
import ParticlesBackground from "@/components/particles-background";
import SectionTitle from "@/components/section-title";
import { SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiGraphql, SiNodedotjs, SiVuedotjs, SiNuxt, SiAngular, SiSass, SiDocker, SiGit, SiWebpack, SiWebcomponentsdotorg, SiCss, SiHtml5 } from "react-icons/si";
import { HiOutlineCube, HiOutlineSparkles, HiOutlineCommandLine, HiOutlineArrowsPointingOut } from "react-icons/hi2";
import { MdAccessibility } from "react-icons/md";
import { TbGauge } from "react-icons/tb";
import { FiCheck, FiArrowRight, FiCalendar, FiCode, FiUsers, FiZap } from "react-icons/fi";
import { getArticles } from "@/lib/articles";

const currentlyLearning = [
  { icon: HiOutlineSparkles, label: "AI-assisted Development" },
  { icon: HiOutlineCommandLine, label: "Claude Code" },
  { icon: HiOutlineArrowsPointingOut, label: "Model Context Protocol (MCP)" },
  { icon: MdAccessibility, label: "Accessibility in Enterprise" },
  { icon: TbGauge, label: "Performance Optimization" },
];

const experiences = [
  { role: "Senior Front-End Engineer", company: "GFT Italia", period: "2023 - Oggi" },
  { role: "Senior Front-End Developer", company: "Gruppo SCAI", period: "2016 - 2023" },
  { role: "Front-End Developer", company: "SCAI Lab Srl", period: "2012 - 2016" },
  { role: "Web Developer", company: "Euroidee Srl", period: "2008 - 2012" },
];

const techStack = [
  { icon: SiReact, label: "React", color: "#61DAFB" },
  { icon: SiNextdotjs, label: "Next.js", color: "#000000" },
  { icon: SiTypescript, label: "TypeScript", color: "#3178C6" },
  { icon: SiJavascript, label: "JavaScript", color: "#F7DF1E" },
  { icon: SiGraphql, label: "GraphQL", color: "#E10098" },
  { icon: SiNodedotjs, label: "Node.js", color: "#339933" },
  { icon: SiWebpack, label: "Webpack", color: "#8DD6F9" },
  { icon: SiWebcomponentsdotorg, label: "Web Components", color: "#29ABE2" },
  { icon: SiDocker, label: "Docker", color: "#2496ED" },
  { icon: SiGit, label: "Git", color: "#F05032" },
  { icon: SiVuedotjs, label: "Vue.js", color: "#4FC08D" },
  { icon: SiNuxt, label: "Nuxt.js", color: "#00DC82" },
  { icon: SiAngular, label: "Angular", color: "#DD0031" },
  { icon: SiSass, label: "SCSS", color: "#CC6699" },
  { icon: SiCss, label: "CSS3", color: "#1572B6" },
  { icon: SiHtml5, label: "HTML5", color: "#E34F26" },
];

const stats = [
  { icon: FiCalendar, value: "15+", label: "Anni di esperienza" },
  { icon: FiCode, value: "50+", label: "Progetti realizzati" },
  { icon: FiUsers, value: "3", label: "Specializzazioni" },
  { icon: FiZap, value: "100%", label: "Passione per il web" },
];

const services = [
  {
    icon: HiOutlineCube,
    title: "Architettura Front-end",
    description: "Progetto soluzioni scalabili e manutenibili basate su componenti riutilizzabili.",
    features: ["Design System", "Monorepo", "Component-driven Development"],
    href: "/about",
  },
  {
    icon: MdAccessibility,
    title: "Accessibilità",
    description: "Rendo il web più inclusivo seguendo gli standard WCAG e le migliori pratiche.",
    features: ["WCAG 2.1", "Audit e remediation", "Formazione e affiancamento dei team"],
    href: "/about",
  },
  {
    icon: TbGauge,
    title: "Performance Engineering",
    description: "Ottimizzo ogni aspetto dell'applicazione per offrire la migliore esperienza possibile.",
    features: ["Core Web Vitals", "Caching e rendering", "Bundle optimization"],
    href: "/about",
  },
];

export default async function Home() {
  const articles = getArticles().slice(0, 3);
  return (
    <main className="justify-center bg-zinc-50 ">
      <div className="relative overflow-hidden w-full">
        <ParticlesBackground />
        {/** Hero Section */}
        <div className="relative z-10 max-w-6xl w-full mx-auto flex flex-col items-center gap-6 text-center sm:items-start sm:text-left py-32 px-8">
          <h1 className="max-w-xs text-l text-orange-500 uppercase leading-5 tracking-widest">
            Senior Front-end Engineer
          </h1>
          <h2 className="text-4xl font-bold tracking-tight text-zinc-950">
            Progetto applicazioni web scalabili, accessibili e ad alte prestazioni<span className="text-orange-500">.</span>
          </h2>
          <p className="text-xl leading-8 text-zinc-600 font-serif">Aiuto team e aziende a realizzare esperienze digitali di qualità, attraverso architetture solide, attenzione all&apos;accessibilità e una forte focalizzazione sulle performance.</p>
        </div>
      </div>
      <div className="max-w-6xl w-full m-auto flex-col items-center justify-between sm:items-start pb-24 px-8">

        {/** Cards Section */}
        <div className="mt-32 w-full grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, description, features }) => (
            <div key={title} className="flex flex-col gap-4 rounded-lg border border-zinc-200 bg-white p-6">
                <div className="flex items-center gap-3">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-50`}>
                    <Icon className={`h-6 w-6 text-orange-500`} />
                  </div>
                  <h3 className="font-bold text-lg text-zinc-950 leading-tight">{title}</h3>
                </div>
              <p className="text-lg leading-relaxed text-zinc-600 font-serif">{description}</p>
              <ul className="flex flex-col gap-1.5">
                {features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-m text-zinc-600">
                    <FiCheck className="h-4 w-4 shrink-0 text-orange-500" />
                    {f}
                  </li>
                ))}
              </ul>

            </div>
          ))}
        </div>
        {/** Stats Section */}
        <div className="mt-32 w-full flex flex-col sm:flex-row rounded-lg border border-zinc-200 bg-white overflow-hidden">
          {stats.map(({ icon: Icon, value, label }, index) => (
            <div key={label} className={`flex flex-1 items-center gap-4 px-6 py-5 ${index < stats.length - 1 ? "border-b border-zinc-200 sm:border-b-0 sm:border-r" : ""}`}>
              <Icon className="h-7 w-7 shrink-0 text-orange-500" />
              <div className="flex flex-col">
                <span className="text-2xl font-bold leading-tight">{value}</span>
                <span className="text-m text-zinc-500">{label}</span>
              </div>
            </div>
          ))}
        </div>
        {/** Tech Stack Section */}
        <div className="mt-32 w-full flex flex-col gap-4">
          <SectionTitle>Tech stack</SectionTitle>
          <div className="flex flex-wrap gap-3">
            {techStack.map(({ icon: Icon, label, color }) => (
              <div key={label} className="flex items-center gap-2.5 rounded-lg border border-zinc-200 bg-white px-4 py-3 text-m font-medium text-zinc-700">
                <Icon style={{ color }} className="h-5 w-5 shrink-0" />
                {label}
              </div>
            ))}
          </div>
        </div>
        {/** Esperienza + Articoli Section */}
        <div className="mt-32 w-full grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Esperienza */}
          <div className="flex flex-col gap-4">
            <SectionTitle>Esperienza</SectionTitle>
            <div className="flex flex-col rounded-lg border border-zinc-200 bg-white overflow-hidden px-6 py-4">
              {experiences.map(({ role, company, period }, index) => (
                <div key={role} className="flex items-start gap-4">
                  {/* Timeline line + dot */}
                  <div className="flex flex-col items-center">
                    <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-orange-500" />
                    {index < experiences.length - 1 && (
                      <span className="w-px flex-1 bg-zinc-200 my-1" style={{ minHeight: "2rem" }} />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col pb-4">
                    <span className="font-medium text-zinc-950">{role}</span>
                    <span className="text-m text-zinc-500">{company}</span>
                  </div>
                  <span className="shrink-0 text-m text-zinc-400 mt-0.5">{period}</span>
                </div>
              ))}
              <Link href="/about" className="mt-2 flex items-center gap-1 text-m font-medium text-orange-500 hover:gap-2 transition-all">
                Vedi il percorso completo <FiArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Articoli in evidenza */}
          <div className="flex flex-col gap-4">
            <SectionTitle>Articoli in evidenza</SectionTitle>
            <div className="flex flex-col rounded-lg border border-zinc-200 bg-white overflow-hidden">
              {articles.map(({ slug, title, categories, readingTime }, index) => (
                <Link key={slug} href={`/articoli/${slug}`} className={`flex items-center gap-4 px-4 py-3 hover:bg-zinc-50 transition-colors ${index < articles.length - 1 ? "border-b border-zinc-200" : ""}`}>
                  <div className="h-14 w-20 shrink-0 rounded bg-zinc-900 flex items-center justify-center overflow-hidden">
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-wide">{categories[0] ?? ""}</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-m font-medium text-zinc-950 leading-snug line-clamp-2">{title}</span>
                    <span className="text-m text-zinc-400">{categories[0] ?? ""} · {readingTime} min di lettura</span>
                  </div>
                </Link>
              ))}
            </div>
            <Link href="/articoli" className="flex items-center gap-1 text-m font-medium text-orange-500 hover:gap-2 transition-all">
              Vedi tutti gli articoli <FiArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
        {/** Currently Learning Section */}
        <div className="mt-32 w-full flex flex-col gap-4">
          <SectionTitle>Attualmente sto approfondendo</SectionTitle>
          <div className="flex flex-wrap gap-3">
            {currentlyLearning.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-m text-zinc-700">
                <Icon className="h-4 w-4 shrink-0 text-orange-500" />
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
