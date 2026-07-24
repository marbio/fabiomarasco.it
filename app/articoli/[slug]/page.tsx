import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Link from "next/link";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { getArticleSlugs } from "@/lib/articles";
import { mdxComponents } from "@/lib/mdx-components";

export function generateStaticParams() {
  return getArticleSlugs().map((slug) => ({ slug }));
}

export const dynamicParams = false;

async function getArticle(slug: string) {
  const filePath = path.join(process.cwd(), "content/articoli", `${slug}.mdx`);
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return { data, content };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { data } = await getArticle(slug);
  return {
    title: data.title,
    description: data.excerpt,
  };
}

export default async function ArticoloPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { data, content } = await getArticle(slug);

  return (
    <main className="max-w-3xl mx-auto py-16 px-8">
      <Link
        href="/articoli"
        className="text-sm text-zinc-400 hover:text-zinc-600 mb-10 block"
      >
        ← Articoli
      </Link>
      <header className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight">{data.title}</h1>
        <div className="mt-3 text-sm text-zinc-400 flex gap-3">
          <span>{data.date}</span>
          {data.categories?.length > 0 && (
            <span>{data.categories.join(", ")}</span>
          )}
        </div>
      </header>
      <div className="font-serif text-lg leading-8 text-zinc-700">
        <MDXRemote source={content} components={mdxComponents} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
      </div>
    </main>
  );
}
