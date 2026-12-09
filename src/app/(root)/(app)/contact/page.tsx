import { FORMSPREE_KEY, SOCIALS } from '@/constans/common'
import { PERSONAL_INFO } from '@/constans/cvData'
import type { Metadata } from 'next'
import { FaGithub, FaLinkedin, FaMedium, FaWhatsapp, FaYoutube } from 'react-icons/fa'
import PageTitle from '../components/PageTitle'
import ContactForm from './components/ContactForm'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Contact - Emin Imanverdiev',
  openGraph: {
    title: 'Contact - Emin Imanverdiev',
    url: '/contact',
  },
  alternates: {
    canonical: '/contact',
  },
}

export default function ContactPage() {
  return (
    <>
      <PageTitle title="Contact" />
      <div className="flex flex-col gap-8 lg:flex-row">
        <div className="w-full space-y-6 text-sm lg:w-[420px]">
          <div>
            <h2 className="mb-2 text-base font-bold uppercase tracking-wide opacity-90">LOCATION</h2>
            <p className="leading-relaxed opacity-80">{PERSONAL_INFO.address}</p>
          </div>

          <div>
            <h2 className="mb-2 text-base font-bold uppercase tracking-wide opacity-90">EMAIL ADDRESS</h2>
            <p className="leading-relaxed">
              <a href={`mailto:${PERSONAL_INFO.email}`} rel="noopener noreferrer" className="font-medium hover:underline">
                {PERSONAL_INFO.email}
              </a>
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-base font-bold uppercase tracking-wide opacity-90">PHONE &amp; WHATSAPP</h2>
            <div className="space-y-1 leading-relaxed">
              <div>
                <span className="opacity-75">Mobile: </span>
                <a
                  href={`tel:${PERSONAL_INFO.phone.replace(/[^0-9+]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium hover:underline"
                >
                  {PERSONAL_INFO.phone}
                </a>
              </div>
              <div>
                <span className="opacity-75">WhatsApp: </span>
                <a href={SOCIALS.WA} target="_blank" rel="noopener noreferrer" className="font-medium hover:underline">
                  {PERSONAL_INFO.phone}
                </a>
              </div>
            </div>
          </div>

          <div>
            <h2 className="mb-3 text-base font-bold uppercase tracking-wide opacity-90">SOCIAL MEDIA</h2>
            <div className="flex flex-wrap gap-3">
              <a
                href={SOCIALS.GH}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded bg-neutral-100 p-2 transition-colors hover:bg-black hover:text-white dark:bg-neutral-800 dark:hover:bg-white dark:hover:text-black"
              >
                <FaGithub size={18} />
              </a>
              <a
                href={SOCIALS.IN}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded bg-neutral-100 p-2 transition-colors hover:bg-black hover:text-white dark:bg-neutral-800 dark:hover:bg-white dark:hover:text-black"
              >
                <FaLinkedin size={18} />
              </a>
              <a
                href={SOCIALS.MD}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Medium"
                className="rounded bg-neutral-100 p-2 transition-colors hover:bg-black hover:text-white dark:bg-neutral-800 dark:hover:bg-white dark:hover:text-black"
              >
                <FaMedium size={18} />
              </a>
              <a
                href={SOCIALS.YT}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="rounded bg-neutral-100 p-2 transition-colors hover:bg-black hover:text-white dark:bg-neutral-800 dark:hover:bg-white dark:hover:text-black"
              >
                <FaYoutube size={18} />
              </a>
              <a
                href={SOCIALS.WA}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="rounded bg-neutral-100 p-2 transition-colors hover:bg-black hover:text-white dark:bg-neutral-800 dark:hover:bg-white dark:hover:text-black"
              >
                <FaWhatsapp size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:flex-1">
          <ContactForm formspreeKey={FORMSPREE_KEY} />
        </div>
      </div>
    </>
  )
}
