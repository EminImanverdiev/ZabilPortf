import { SOCIALS } from '@/constans/common'
import { FaGithub, FaLinkedin, FaMedium, FaWhatsapp, FaYoutube } from 'react-icons/fa'

export const dynamic = 'force-dynamic'

export default function HomePage() {
  return (
    <div className="relative flex min-h-full w-full flex-col items-center justify-center py-10">
      <div className="relative flex flex-col items-center justify-center py-6">
        <h1 className="relative text-center">
          <span className="block text-center text-sm font-semibold uppercase tracking-widest opacity-80">I AM</span>
          <span className="z-10 block text-[calc(2.2rem+6vw)] font-extrabold leading-none tracking-tight">Emin</span>
          <span className="block text-right text-sm font-medium opacity-90">Backend &amp; Software Developer</span>
        </h1>

        <p className="mt-6 max-w-lg text-center text-sm leading-relaxed opacity-80">
          Specializing in C#, .NET Core, High-Performance Databases, Microservices, and Modern Web Architecture.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={SOCIALS.GH}
            aria-label="GitHub"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded bg-neutral-100 px-4 py-2 text-xs font-semibold transition-colors hover:bg-black hover:text-white dark:bg-neutral-800 dark:hover:bg-white dark:hover:text-black"
          >
            <FaGithub size={16} /> GitHub
          </a>
          <a
            href={SOCIALS.IN}
            aria-label="LinkedIn"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded bg-neutral-100 px-4 py-2 text-xs font-semibold transition-colors hover:bg-black hover:text-white dark:bg-neutral-800 dark:hover:bg-white dark:hover:text-black"
          >
            <FaLinkedin size={16} /> LinkedIn
          </a>
          <a
            href={SOCIALS.MD}
            aria-label="Medium"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded bg-neutral-100 px-4 py-2 text-xs font-semibold transition-colors hover:bg-black hover:text-white dark:bg-neutral-800 dark:hover:bg-white dark:hover:text-black"
          >
            <FaMedium size={16} /> Medium
          </a>
          <a
            href={SOCIALS.YT}
            aria-label="YouTube"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded bg-neutral-100 px-4 py-2 text-xs font-semibold transition-colors hover:bg-black hover:text-white dark:bg-neutral-800 dark:hover:bg-white dark:hover:text-black"
          >
            <FaYoutube size={16} /> YouTube
          </a>
          <a
            href={SOCIALS.WA}
            aria-label="WhatsApp"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded bg-neutral-100 px-4 py-2 text-xs font-semibold transition-colors hover:bg-black hover:text-white dark:bg-neutral-800 dark:hover:bg-white dark:hover:text-black"
          >
            <FaWhatsapp size={16} /> WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}
