import eminProfile from '@/assets/emin.jpg'
import { RESUME_URL } from '@/constans/common'
import { EDUCATION, LANGUAGES, PERSONAL_INFO, SOFT_SKILLS, TECHNICAL_SKILLS, WORK_EXPERIENCES } from '@/constans/cvData'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { FaBriefcase, FaCheckCircle, FaCode, FaGlobe, FaGraduationCap, FaUserTie } from 'react-icons/fa'
import PageTitle from '../components/PageTitle'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'About - Emin Imanverdiev',
  openGraph: {
    title: 'About - Emin Imanverdiev',
    url: '/about',
  },
  alternates: {
    canonical: '/about',
  },
}

export default function AboutPage() {
  return (
    <div className="space-y-12 pb-10">
      <PageTitle title="About Me" />

      {/* Header Bio Section */}
      <div className="md:flex md:items-start md:gap-8">
        <div className="mb-6 shrink-0 md:mb-0 md:w-52">
          <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 shadow-md dark:border-neutral-800 dark:bg-neutral-900">
            <Image
              src={eminProfile}
              alt="Emin Imanverdiev"
              width={600}
              height={600}
              className="block aspect-square h-auto w-full object-cover transition-transform duration-300 hover:scale-105"
              placeholder="blur"
              priority
            />
          </div>
        </div>

        <div className="flex-1 space-y-4">
          <h2 className="text-2xl font-extrabold tracking-tight">Hey, I’m Emin Imanverdiev 👋</h2>
          <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
            {PERSONAL_INFO.title} • {PERSONAL_INFO.address}
          </p>

          <p className="text-sm leading-relaxed opacity-90">{PERSONAL_INFO.bio}</p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              download
              target="_blank"
              rel="noopener noreferrer nofollow"
              href={RESUME_URL}
              className="inline-flex items-center gap-2 rounded-lg bg-black px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
            >
              Download CV
            </a>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 px-5 py-2.5 text-xs font-semibold transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
            >
              Contact Me
            </Link>
          </div>
        </div>
      </div>

      {/* Work Experience Section */}
      <div className="space-y-6">
        <div className="flex items-center gap-3 border-b border-neutral-200 pb-3 dark:border-neutral-800">
          <FaBriefcase size={20} className="text-neutral-500" />
          <h3 className="text-xl font-bold">Work Experience</h3>
        </div>

        <div className="relative ml-3 space-y-8 border-l border-neutral-300 pl-6 dark:border-neutral-700">
          {WORK_EXPERIENCES.map((exp, idx) => (
            <div key={idx} className="group relative">
              <div className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-neutral-400 transition-colors group-hover:bg-black dark:bg-neutral-600 dark:group-hover:bg-white" />

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <h4 className="text-base font-bold">{exp.role}</h4>
                <span className="font-mono text-xs opacity-75">{exp.period}</span>
              </div>

              <p className="mb-2 text-xs font-semibold text-neutral-600 dark:text-neutral-400">{exp.company}</p>

              <ul className="list-inside list-disc space-y-1.5 text-xs opacity-90">
                {exp.highlights.map((item, iIndex) => (
                  <li key={iIndex} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Education & Certificates Section */}
      <div className="space-y-6">
        <div className="flex items-center gap-3 border-b border-neutral-200 pb-3 dark:border-neutral-800">
          <FaGraduationCap size={22} className="text-neutral-500" />
          <h3 className="text-xl font-bold">Education &amp; Certification</h3>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {EDUCATION.map((edu, idx) => (
            <div
              key={idx}
              className="space-y-2 rounded-xl border border-neutral-200 bg-neutral-50/50 p-4 dark:border-neutral-800 dark:bg-neutral-900/40"
            >
              <span className="block font-mono text-[11px] opacity-70">{edu.period}</span>
              <h4 className="text-sm font-bold leading-snug">{edu.degree}</h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-400">{edu.institution}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Technical Skills Section */}
      <div className="space-y-6">
        <div className="flex items-center gap-3 border-b border-neutral-200 pb-3 dark:border-neutral-800">
          <FaCode size={20} className="text-neutral-500" />
          <h3 className="text-xl font-bold">Technical Skills</h3>
        </div>

        <div className="grid grid-cols-1 gap-6 text-xs md:grid-cols-2">
          <div className="space-y-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">Backend &amp; Core .NET</h4>
            <div className="flex flex-wrap gap-1.5">
              {TECHNICAL_SKILLS.backend.map((skill, i) => (
                <span key={i} className="rounded bg-neutral-200/80 px-2.5 py-1 font-medium dark:bg-neutral-800">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">Architecture &amp; Patterns</h4>
            <div className="flex flex-wrap gap-1.5">
              {TECHNICAL_SKILLS.architecture.map((skill, i) => (
                <span key={i} className="rounded bg-neutral-200/80 px-2.5 py-1 font-medium dark:bg-neutral-800">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">Databases</h4>
            <div className="flex flex-wrap gap-1.5">
              {TECHNICAL_SKILLS.databases.map((skill, i) => (
                <span key={i} className="rounded bg-neutral-200/80 px-2.5 py-1 font-medium dark:bg-neutral-800">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">DevOps, Tools &amp; Frameworks</h4>
            <div className="flex flex-wrap gap-1.5">
              {TECHNICAL_SKILLS.devopsTools.map((skill, i) => (
                <span key={i} className="rounded bg-neutral-200/80 px-2.5 py-1 font-medium dark:bg-neutral-800">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-2 md:col-span-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">Frontend Technologies</h4>
            <div className="flex flex-wrap gap-1.5">
              {TECHNICAL_SKILLS.frontend.map((skill, i) => (
                <span key={i} className="rounded bg-neutral-200/80 px-2.5 py-1 font-medium dark:bg-neutral-800">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Soft Skills & Languages Section */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {/* Soft Skills */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 border-b border-neutral-200 pb-2 dark:border-neutral-800">
            <FaUserTie size={18} className="text-neutral-500" />
            <h3 className="text-lg font-bold">Soft Skills</h3>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            {SOFT_SKILLS.map((skill, idx) => (
              <span
                key={idx}
                className="flex items-center gap-1.5 rounded-full border border-neutral-300 px-3 py-1 font-medium dark:border-neutral-700"
              >
                <FaCheckCircle className="text-emerald-500" size={12} />
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Languages */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 border-b border-neutral-200 pb-2 dark:border-neutral-800">
            <FaGlobe size={18} className="text-neutral-500" />
            <h3 className="text-lg font-bold">Languages</h3>
          </div>
          <div className="space-y-2 text-xs">
            {LANGUAGES.map((lang, idx) => (
              <div key={idx} className="flex items-center justify-between border-b border-neutral-100 pb-1.5 dark:border-neutral-850">
                <span className="font-semibold">{lang.language}</span>
                <span className="font-mono opacity-75">{lang.level}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
