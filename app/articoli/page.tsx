import Link from "next/link";
import { getArticles } from "@/lib/articles";

export const metadata = {
  title: "Articoli",
  description: "Note e articoli tecnici sul mondo dello sviluppo web e web design.",
};

export default function ArticoliPage() {
  const articles = getArticles();

  return (
    <main className="max-w-3xl mx-auto py-16 px-8">
      <h1 className="text-3xl font-semibold tracking-tight mb-2">Articoli</h1>
      <p className="text-zinc-500 mb-12">
        Note e articoli tecnici sul mondo dello sviluppo web e web design.
      </p>
      <ul className="flex flex-col divide-y divide-zinc-100">
        {articles.map((article) => (
          <li key={article.slug} className="py-8">
            <Link href={`/articoli/${article.slug}`} className="group block">
              <h2 className="text-xl font-medium group-hover:underline underline-offset-2">
                {article.title}
              </h2>
              <p className="text-zinc-600 mt-2 font-serif leading-7">
                {article.excerpt}
              </p>
              <div className="mt-3 text-sm text-zinc-400 flex gap-3">
                <span>{article.date}</span>
                {article.categories.length > 0 && (
                  <span>{article.categories.join(", ")}</span>
                )}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
