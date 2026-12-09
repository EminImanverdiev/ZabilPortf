import { SOCIALS } from '@/constans/common'
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa'

export const dynamic = 'force-dynamic'

export default function HomePage() {
  return (
    <div className="relative flex min-h-full w-full flex-col items-center justify-center py-10">
      <div className="relative flex flex-col items-center justify-center py-6">
        <h1 className="relative text-center">
          <span className="block text-center text-sm font-semibold uppercase tracking-widest opacity-80">I AM</span>
          <span className="z-10 block text-[calc(2.2rem+6vw)] font-extrabold leading-none tracking-tight">Zabil</span>
          <span className="block text-right text-sm font-medium opacity-90">Senior .NET Developer &amp; Technical Lead</span>
        </h1>

        <p className="mt-6 max-w-lg text-center text-sm leading-relaxed opacity-80">
          7+ years of hands-on experience in system architecture, microservices, multi-tenant ERP platforms, and high-load .NET systems.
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
