import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/articoli", label: "Articoli" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/90 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-8 h-14 flex items-center justify-between">
        <Link
          href="/"
          className="text-s md:text-2xl font-semibold leading-10 tracking-tight text-black flex items-center gap-1.5"
        >
          Fabio Marasco
          <span className="inline-block w-2 h-2 bg-orange-500 rounded-full mt-0.5 " />
        </Link>
        <nav>
          <ul className="flex items-center gap-6 text-s">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-xs md:text-base text-zinc-700 hover:text-zinc-900 transition-colors"
                >
                  {label}<span className="text-orange-500">.</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
