import fs from "fs";
import path from "path";
import matter from "gray-matter";

const articlesDir = path.join(process.cwd(), "content/articoli");

export type ArticleMeta = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  categories: string[];
  readingTime: number;
};

export function getArticles(): ArticleMeta[] {
  const files = fs.readdirSync(articlesDir).filter((f) => f.endsWith(".mdx"));

  return files
    .map((file) => {
      const slug = file.replace(".mdx", "");
      const raw = fs.readFileSync(path.join(articlesDir, file), "utf-8");
      const { data, content } = matter(raw);
      const words = content.trim().split(/\s+/).length;
      const readingTime = Math.max(1, Math.round(words / 200));
      return {
        slug,
        title: data.title ?? "",
        date: data.date ?? "",
        excerpt: data.excerpt ?? "",
        categories: data.categories ?? [],
        readingTime,
      };
    })
    .sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
}

export function getArticleSlugs(): string[] {
  return fs
    .readdirSync(articlesDir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(".mdx", ""));
}
