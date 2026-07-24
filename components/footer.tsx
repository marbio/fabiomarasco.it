import { FiLinkedin, FiGithub, FiMail } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="w-full border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-8 py-5 sm:flex-row">
        <nav className="flex items-center gap-6">
          <a
            href="https://www.linkedin.com/in/fabiomarasco"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-zinc-950"
          >
            <FiLinkedin className="h-4 w-4" />
            LinkedIn
          </a>
          <a
            href="https://github.com/fabiomarasco"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-zinc-950"
          >
            <FiGithub className="h-4 w-4" />
            GitHub
          </a>
          <a
            href="mailto:ciao@fabiomarasco.it"
            className="flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-zinc-950"
          >
            <FiMail className="h-4 w-4" />
            Email
          </a>
        </nav>
        <p className="text-sm text-zinc-400">
          © {new Date().getFullYear()} Fabio Marasco. Tutti i diritti riservati.
        </p>
      </div>
    </footer>
  );
}
