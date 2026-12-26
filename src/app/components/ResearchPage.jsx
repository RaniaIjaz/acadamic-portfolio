"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FaMedal, FaAward, FaGraduationCap, FaLaptop, FaCertificate, FaGlobeAsia,
  FaEnvelope, FaPhone, FaGithub, FaLinkedin,
} from "react-icons/fa";
import ResearchNav from "./research/ResearchNav";
import TimelineTabs from "./research/TimelineTabs";
import MiniCollapse from "./research/MiniCollapse";
import DevProjects from "./research/DevProjects";
import { skillIcons } from "./research/skillIcons";
import {
  profile,
  intro,
  projects,
  manuscripts,
  webProjects,
  education,
  awards,
  industry,
  skills,
  focusAreas,
  certifications,
  activities,
  languages,
} from "./research/researchData";

// one marker per award, in the order they are listed
const awardIcons = [FaMedal, FaGraduationCap, FaAward, FaLaptop];

const fade = {
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-70px" },
  transition: { duration: 0.45 },
};

/* A section is a heading and its content. No boxes — a hairline and space. */
const Section = ({ id, title, children }) => (
  <motion.section
    id={id}
    className="scroll-mt-20 border-t border-black/[0.07] dark:border-white/[0.08] pt-12 pb-14"
    {...fade}
  >
    <h2 className="mb-10 text-center font-serif text-3xl text-neutral-900 dark:text-neutral-100">
      {title}
    </h2>
    {children}
  </motion.section>
);

const Meta = ({ children }) => (
  <p className="text-[11px] uppercase tracking-[0.14em] text-neutral-400 dark:text-neutral-500">
    {children}
  </p>
);

const ResearchPage = () => (
  <div
    id="top"
    className="min-h-screen bg-[#fdfdfc] dark:bg-[#0b0b0c] text-neutral-700 dark:text-neutral-300"
  >
    <ResearchNav name={profile.name} />

    <div className="mx-auto max-w-5xl px-6 sm:px-8">
      {/* ---- Hero: two columns. Photo + details left, About right. ---- */}
      <motion.header
        id="about"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="scroll-mt-20 grid grid-cols-1 gap-10 py-14 md:grid-cols-[268px_minmax(0,1fr)] md:gap-14"
      >
        {/* Left: photo with the details stacked under it */}
        <div>
          <div className="relative h-40 w-40 overflow-hidden rounded-full">
            <Image
              src={profile.photo}
              alt={profile.name}
              fill
              sizes="160px"
              className="object-cover"
              priority
            />
          </div>

          <h1 className="mt-6 font-serif text-[2.1rem] leading-[1.15] tracking-[-0.01em] text-neutral-900 dark:text-neutral-100">
            {profile.name}
          </h1>
          <p className="mt-2.5 text-[14px] leading-relaxed text-neutral-500 dark:text-neutral-400">
            {profile.focus}
          </p>
          <p className="mt-2 text-[14px] leading-relaxed text-neutral-500 dark:text-neutral-400">
            {profile.credential}
          </p>
          <p className="mt-2 text-[14px] text-neutral-400 dark:text-neutral-500">
            {profile.location}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 px-2.5 py-1.5 text-[12.5px] text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-900 dark:border-white/12 dark:text-neutral-300 dark:hover:border-white/30 dark:hover:text-white">
              <FaEnvelope size={11} className="shrink-0 text-neutral-400" /> Email
            </a>
            <a href={profile.phoneHref} className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 px-2.5 py-1.5 text-[12.5px] text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-900 dark:border-white/12 dark:text-neutral-300 dark:hover:border-white/30 dark:hover:text-white">
              <FaPhone size={11} className="shrink-0 text-neutral-400" /> {profile.phone}
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 px-2.5 py-1.5 text-[12.5px] text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-900 dark:border-white/12 dark:text-neutral-300 dark:hover:border-white/30 dark:hover:text-white"
            >
              <FaGithub size={11} className="shrink-0 text-neutral-400" /> GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 px-2.5 py-1.5 text-[12.5px] text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-900 dark:border-white/12 dark:text-neutral-300 dark:hover:border-white/30 dark:hover:text-white"
            >
              <FaLinkedin size={11} className="shrink-0 text-neutral-400" /> LinkedIn
            </a>
          </div>
        </div>

        {/* Right: how I got here */}
        <div className="min-w-0">
          <h2 className="font-serif text-2xl text-neutral-900 dark:text-neutral-100">
            How I got here
          </h2>
          <div className="mt-6 space-y-4">
            {intro.map((para, i) => (
              <p
                key={i}
                className="text-[16.5px] leading-[1.75] text-neutral-700 dark:text-neutral-300"
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </motion.header>

      {/* ---- Everything below: one column ---- */}
      <main>
        <Section id="education" title="Education &amp; Experience">
          <TimelineTabs experience={industry} education={education} />
        </Section>

        <Section id="research" title="Research Projects">
          <div className="space-y-7">
            {projects.map((project) => (
              <article
                key={project.slug}
                className="group rounded-2xl border border-neutral-200 bg-white p-6 transition-all hover:border-neutral-300 hover:shadow-[0_4px_24px_-8px_rgba(0,0,0,0.12)] dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-white/20 sm:p-7"
              >
                <div className="flex flex-col gap-6 sm:flex-row">
                  <Link
                    href={`/research/${project.slug}`}
                    className="relative h-28 w-full shrink-0 overflow-hidden rounded-xl bg-neutral-50 dark:bg-white/[0.04] sm:h-[116px] sm:w-44"
                  >
                    {project.spark ? (
                      <MiniCollapse {...project.spark} />
                    ) : (
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="176px"
                        className="object-cover"
                      />
                    )}
                  </Link>

                  <div className="min-w-0">
                    <Meta>{project.context}</Meta>
                    <h3 className="mt-1.5 font-serif text-[22px] leading-snug text-neutral-900 dark:text-neutral-100">
                      <Link
                        href={`/research/${project.slug}`}
                        className="transition-colors hover:text-primary-600 dark:hover:text-primary-400"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-1.5 font-serif text-[15px] italic text-neutral-500 dark:text-neutral-400">
                      {project.tagline}
                    </p>
                    <p className="mt-3 text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {project.summary}
                    </p>
                  </div>
                </div>

                {/* the numbers that make the result legible at a glance */}
                <dl className="mt-6 grid grid-cols-1 gap-5 rounded-xl bg-neutral-50 px-5 py-4 dark:bg-white/[0.04] sm:grid-cols-3">
                  {project.headline.map((stat, i) => (
                    <div key={i}>
                      <dt className="font-serif text-[26px] leading-none tabular-nums text-neutral-900 dark:text-neutral-100">
                        {stat.value}
                      </dt>
                      <dd className="mt-1.5 text-[11.5px] leading-snug text-neutral-500 dark:text-neutral-500">
                        {stat.label}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                  <p className="text-[12.5px] text-neutral-400 dark:text-neutral-500">
                    {project.stack.slice(0, 6).join(" · ")}
                  </p>
                  <p className="flex flex-wrap gap-x-5 text-[14px]">
                    <Link
                      href={`/research/${project.slug}`}
                      className="text-primary-600 transition-opacity hover:opacity-70 dark:text-primary-400"
                    >
                      Read the write-up →
                    </Link>
                    <a
                      href={project.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-500 dark:hover:text-neutral-200"
                    >
                      Code
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-500 dark:hover:text-neutral-200"
                      >
                        Live app
                      </a>
                    )}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="manuscript" title="Manuscript">
          {manuscripts.map((paper) => (
            <div key={paper.title}>
              <Meta>{paper.status}</Meta>
              <h3 className="mt-1.5 font-serif text-[20px] leading-snug text-neutral-900 dark:text-neutral-100">
                {paper.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                {paper.detail}
              </p>
              <Link
                href={paper.href}
                className="mt-2 inline-block text-[14px] text-primary-600 transition-opacity hover:opacity-70 dark:text-primary-400"
              >
                Read about the project →
              </Link>
            </div>
          ))}
        </Section>

        <Section id="projects" title="Software Engineering Projects">
          <DevProjects projects={webProjects} />
        </Section>

        <Section id="skills" title="Technical Skills">
          <div className="grid grid-cols-1 gap-x-12 gap-y-9 sm:grid-cols-2">
            {skills.map((group, i) => (
              <div key={i}>
                <h3 className="mb-4 font-serif text-lg text-neutral-900 dark:text-neutral-100">
                  {group.group}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item, j) => {
                    const entry = skillIcons[item];
                    const Icon = entry && entry.Icon;
                    return (
                      <span
                        key={j}
                        className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5 text-[13px] text-neutral-700 transition-colors hover:border-neutral-400 dark:border-white/10 dark:bg-white/[0.03] dark:text-neutral-300 dark:hover:border-white/25"
                      >
                        {Icon && (
                          <Icon
                            size={15}
                            className={
                              entry.mono
                                ? "text-neutral-800 dark:text-neutral-200"
                                : undefined
                            }
                            style={entry.mono ? undefined : { color: entry.color }}
                          />
                        )}
                        {item}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <h3 className="mb-4 font-serif text-lg text-neutral-900 dark:text-neutral-100">
              Focus Areas
            </h3>
            <div className="flex flex-wrap gap-2">
              {focusAreas.map((area, i) => (
                <span
                  key={i}
                  className="rounded-lg border border-dashed border-neutral-300 px-2.5 py-1.5 text-[13px] text-neutral-600 dark:border-white/15 dark:text-neutral-400"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </Section>

        <Section id="awards" title="Honours &amp; Awards">
          <div className="divide-y divide-black/[0.07] dark:divide-white/[0.08]">
            {awards.map((award, i) => {
              const Icon = awardIcons[i] || FaAward;
              return (
                <div key={i} className={`flex gap-5 ${i === 0 ? "pb-6" : "py-6"}`}>
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-neutral-200 text-neutral-400 dark:border-white/10 dark:text-neutral-500">
                    <Icon size={15} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <h3 className="font-serif text-[19px] text-neutral-900 dark:text-neutral-100">
                        {award.title}
                      </h3>
                      <span className="text-[13px] text-neutral-400 dark:text-neutral-500">
                        {award.issuer}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {award.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Section>

        <Section id="certifications" title="Certifications &amp; Languages">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
            <div>
              <h3 className="mb-4 font-serif text-lg text-neutral-900 dark:text-neutral-100">
                Certifications
              </h3>
              <ul className="space-y-3">
                {certifications.map((cert, i) => (
                  <li key={i} className="flex gap-3">
                    <FaCertificate
                      size={12}
                      className="mt-1.5 shrink-0 text-neutral-300 dark:text-neutral-600"
                    />
                    <div>
                      {cert.link ? (
                        <a
                          href={cert.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[15px] text-neutral-800 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-primary-500 dark:text-neutral-200 dark:decoration-neutral-700"
                        >
                          {cert.title}
                        </a>
                      ) : (
                        <span className="text-[15px] text-neutral-800 dark:text-neutral-200">
                          {cert.title}
                        </span>
                      )}
                      <p className="text-[12.5px] text-neutral-400 dark:text-neutral-500">
                        {cert.issuer}
                      </p>
                      {cert.detail && (
                        <p className="mt-1 text-[13px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                          {cert.detail}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-serif text-lg text-neutral-900 dark:text-neutral-100">
                Languages
              </h3>
              <ul className="space-y-3">
                {languages.map((lang, i) => (
                  <li key={i} className="flex gap-3">
                    <FaGlobeAsia
                      size={12}
                      className="mt-1.5 shrink-0 text-neutral-300 dark:text-neutral-600"
                    />
                    <div>
                      <span className="text-[15px] text-neutral-800 dark:text-neutral-200">
                        {lang.name}
                      </span>
                      <p className="text-[12.5px] text-neutral-400 dark:text-neutral-500">
                        {lang.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section id="activities" title="Activities">
          <div className="divide-y divide-black/[0.07] dark:divide-white/[0.08]">
            {activities.map((item, i) => (
              <div key={item.title} className={i === 0 ? "pb-6" : "py-6"}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-serif text-[19px] text-neutral-900 dark:text-neutral-100">
                    {item.title}
                  </h3>
                  {item.org && (
                    <span className="text-[13px] text-neutral-400 dark:text-neutral-500">
                      {item.org}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <motion.section
          id="contact"
          className="scroll-mt-20 border-t border-black/[0.07] py-14 dark:border-white/[0.08]"
          {...fade}
        >
          <h2 className="mb-8 text-center font-serif text-3xl text-neutral-900 dark:text-neutral-100">
            Get in Touch
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-center text-[16.5px] leading-[1.75] text-neutral-700 dark:text-neutral-300">
            I am looking for fully funded master&apos;s positions in artificial intelligence, security, data and
            related areas of computer science, and I am glad to hear about research collaborations or scholarship opportunities. If my work overlaps with
            yours, please write.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Email", value: profile.email, icon: FaEnvelope, link: `mailto:${profile.email}` },
              { title: "Phone", value: profile.phone, icon: FaPhone, link: profile.phoneHref },
              { title: "GitHub", value: "github.com/RaniaIjaz", icon: FaGithub, link: profile.github },
              { title: "LinkedIn", value: "linkedin.com/in/rania-ijaz", icon: FaLinkedin, link: profile.linkedin },
            ].map((c, i) => {
              const Icon = c.icon;
              return (
                <a
                  key={i}
                  href={c.link}
                  target={c.link.startsWith("http") ? "_blank" : undefined}
                  rel={c.link.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex flex-col items-center justify-center gap-3 rounded-xl border border-neutral-200 bg-white p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <Icon size={24} className="text-primary-500" />
                  <h3 className="font-serif text-[17px] text-neutral-900 dark:text-neutral-100">
                    {c.title}
                  </h3>
                  <p className="break-words text-[13px] text-neutral-500 dark:text-neutral-400">
                    {c.value}
                  </p>
                </a>
              );
            })}
          </div>
        </motion.section>
      </main>

      <footer className="border-t border-black/[0.07] dark:border-white/[0.08] py-8 text-[13px] text-neutral-400 dark:text-neutral-500">
        {profile.name} · {profile.location}
      </footer>
    </div>
  </div>
);

export default ResearchPage;
