"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import ThemeToggle from "../ThemeToggle";
import ResultChart from "./ResultChart";
import { waterChart, phishingChart, eyeChart } from "./researchData";

const charts = { water: waterChart, phishing: phishingChart, eye: eyeChart };

const fade = {
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-70px" },
  transition: { duration: 0.45 },
};

const ProjectDetail = ({ project }) => {
  const chart = project.chart ? charts[project.chart] : null;

  return (
    <div className="min-h-screen bg-[#fdfdfc] dark:bg-[#0b0b0c] text-neutral-700 dark:text-neutral-300">
      <nav className="sticky top-0 z-40 border-b border-black/[0.07] dark:border-white/[0.08] bg-[#fdfdfc]/85 dark:bg-[#0b0b0c]/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-6">
          <Link
            href="/"
            className="text-[13px] text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-500 dark:hover:text-neutral-200"
          >
            ← Academic portfolio
          </Link>
          <ThemeToggle />
        </div>
      </nav>

      <article className="mx-auto max-w-3xl px-6 sm:px-8 py-14">
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-[11px] uppercase tracking-[0.14em] text-neutral-400 dark:text-neutral-500">
            {project.context}
          </p>
          <h1 className="mt-3 font-serif text-[2.25rem] leading-[1.15] tracking-[-0.01em] text-neutral-900 dark:text-neutral-100">
            {project.title}
          </h1>
          <p className="mt-3 font-serif text-lg italic text-neutral-500 dark:text-neutral-400">
            {project.tagline}
          </p>
          <p className="mt-5 text-[16.5px] leading-[1.75] text-neutral-700 dark:text-neutral-300">
            {project.summary}
          </p>

          <p className="mt-6 flex flex-wrap gap-x-5 text-[14px]">
            <a
              href={project.code}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-600 transition-opacity hover:opacity-70 dark:text-primary-400"
            >
              Repository →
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
        </motion.header>

        {/* Headline numbers — rules, not a box */}
        <motion.dl
          className="mt-11 grid grid-cols-1 gap-7 border-y border-black/[0.07] dark:border-white/[0.08] py-8 sm:grid-cols-3"
          {...fade}
        >
          {project.headline.map((stat, i) => (
            <div key={i}>
              <dt className="font-serif text-[2rem] leading-none tabular-nums text-neutral-900 dark:text-neutral-100">
                {stat.value}
              </dt>
              <dd className="mt-2 text-[12.5px] leading-snug text-neutral-500 dark:text-neutral-400">
                {stat.label}
              </dd>
            </div>
          ))}
        </motion.dl>

        {chart && (
          <motion.div {...fade}>
            <ResultChart config={chart} />
          </motion.div>
        )}

        {project.gallery && (
          <motion.div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3" {...fade}>
            {project.gallery.map((shot, i) => (
              <figure key={i}>
                <div className="relative h-32 overflow-hidden rounded-md bg-neutral-100 dark:bg-neutral-900">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 240px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-[12.5px] leading-snug text-neutral-400 dark:text-neutral-500">
                  {shot.alt}
                </figcaption>
              </figure>
            ))}
          </motion.div>
        )}

        <div className="mt-12">
          {project.sections.map((section, i) => (
            <motion.section key={i} className="mb-12" {...fade}>
              <h2 className="mb-4 font-serif text-[1.4rem] leading-snug text-neutral-900 dark:text-neutral-100">
                {section.heading}
              </h2>
              <div className="space-y-4">
                {section.body.map((para, j) => (
                  <p
                    key={j}
                    className="text-[16.5px] leading-[1.75] text-neutral-700 dark:text-neutral-300"
                  >
                    {para}
                  </p>
                ))}
              </div>

              {section.figure && (
                <figure className="mt-7">
                  <div className="overflow-hidden rounded-md border border-black/[0.07] bg-white dark:border-white/[0.08]">
                    <Image
                      src={section.figure.src}
                      alt={section.figure.alt}
                      width={1400}
                      height={800}
                      className="h-auto w-full"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-[12.5px] text-neutral-400 dark:text-neutral-500">
                    {section.figure.caption}
                  </figcaption>
                </figure>
              )}
            </motion.section>
          ))}
        </div>

        <motion.section
          className="border-t border-black/[0.07] pt-9 dark:border-white/[0.08]"
          {...fade}
        >
          <h2 className="mb-4 text-[11px] uppercase tracking-[0.14em] text-neutral-400 dark:text-neutral-500">
            Limitations
          </h2>
          <ul className="space-y-2">
            {project.limitations.map((item, i) => (
              <li
                key={i}
                className="relative pl-4 text-[14.5px] leading-relaxed text-neutral-600 dark:text-neutral-400 before:absolute before:left-0 before:top-[10px] before:h-[3px] before:w-[3px] before:rounded-full before:bg-neutral-400"
              >
                {item}
              </li>
            ))}
          </ul>
        </motion.section>

        <p className="mt-9 text-[13px] text-neutral-500 dark:text-neutral-500">
          {project.stack.join(" · ")}
        </p>

        <div className="mt-12 border-t border-black/[0.07] pt-8 dark:border-white/[0.08]">
          <Link
            href="/"
            className="text-[14px] text-primary-600 transition-opacity hover:opacity-70 dark:text-primary-400"
          >
            ← Back to all projects
          </Link>
        </div>
      </article>
    </div>
  );
};

export default ProjectDetail;
