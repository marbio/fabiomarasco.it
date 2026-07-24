import type { MDXComponents } from "mdx/types";

export function useMDXComponents(): MDXComponents {
  return {
    h1: ({ children }) => (
      <h1 className="text-3xl font-semibold tracking-tight mb-6">{children}</h1>
    ),
    h2: ({ children }) => (
      <h2 className="text-2xl font-semibold tracking-tight mt-10 mb-4">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-xl font-semibold mt-8 mb-3">{children}</h3>
    ),
    p: ({ children }) => (
      <p className="mb-5 leading-8">{children}</p>
    ),
    ul: ({ children }) => (
      <ul className="list-disc pl-6 mb-5 space-y-1">{children}</ul>
    ),
    ol: ({ children }) => (
      <ol className="list-decimal pl-6 mb-5 space-y-1">{children}</ol>
    ),
    code: ({ children }) => (
      <code className="bg-zinc-100 text-zinc-800 px-1.5 py-0.5 rounded text-sm font-mono">
        {children}
      </code>
    ),
    pre: ({ children }) => (
      <pre className="bg-zinc-100 rounded-lg p-4 overflow-x-auto mb-5 text-sm font-mono">
        {children}
      </pre>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-zinc-300 pl-4 italic text-zinc-600 mb-5">
        {children}
      </blockquote>
    ),
    a: ({ href, children }) => (
      <a href={href} className="underline underline-offset-2 hover:text-zinc-500">
        {children}
      </a>
    ),
  };
}
