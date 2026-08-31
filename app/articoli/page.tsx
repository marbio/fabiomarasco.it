import Link from "next/link";
import { getArticles } from "@/lib/articles";
import ParticlesBackground from "@/components/particles-background";
import SectionSeparator from "@/components/section-separator";

export const metadata = {
  title: "Articoli",
  description: "Note e articoli tecnici sul mondo dello sviluppo web e web design.",
};

export default function ArticoliPage() {
  const articles = getArticles();

  return (
    <div className="flex flex-col flex-1 bg-zinc-50 font-sans">
      {/** Hero with particles */}
      <div className="relative overflow-hidden w-full">
        <ParticlesBackground />
        <div className="relative z-10 max-w-6xl w-full mx-auto py-24 px-8">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-950">
            Articoli e Note<span className="text-orange-500">.</span>
          </h1>
          <p className="text-xl mt-8 leading-8 text-zinc-600 font-serif">Note e articoli tecnici sul mondo dello sviluppo web e web design.</p>
        </div>
      </div>
      <main className="max-w-6xl mx-auto py-16 px-8">
        <ul className="flex flex-col">
          {articles.map((article) => (
            <li key={article.slug} className="">
              <Link href={`/articoli/${article.slug}`} className="group block py-16">
                <h2 className="text-xl font-medium group-hover:underline underline-offset-2 mb-6">
                  {article.title}
                </h2>
                <p className="text-zinc-600 text-lg mt-2 font-serif leading-7 mb-6">
                  {article.excerpt}
                </p>
                <div className="mt-3 text-m text-zinc-500 flex gap-3">
                  <span>{article.date}</span> |
                  {article.categories.length > 0 && (
                    <span>{article.categories.join(", ")}</span>
                  )}
                </div>
              </Link>
              <SectionSeparator />
            </li>

          ))}
        </ul>
      </main>
    </div >
  );
}
