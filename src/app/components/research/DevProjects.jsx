"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { HiChevronDown } from "react-icons/hi";
import { CodeBracketIcon, EyeIcon } from "@heroicons/react/24/outline";

// Same presentation as the main portfolio's projects: alternating image/text
// columns, hover overlay with code and preview links, pill tech stack.

const fadeInVariant = (direction) => ({
  hidden: { opacity: 0, x: direction === "left" ? -100 : 100 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
});

const INITIAL = 3;

const DevProjects = ({ projects }) => {
  const [expanded, setExpanded] = useState(false);
  const shown = expanded ? projects : projects.slice(0, INITIAL);
  const hidden = projects.length - INITIAL;

  return (
    <div className="flex flex-col gap-20">
    {shown.map((project, index) => {
      const isEven = index % 2 === 0;
      return (
        <div
          key={index}
          className="grid grid-cols-1 items-center gap-10 md:grid-cols-2"
        >
          {/* Image */}
          <motion.div
            variants={fadeInVariant(isEven ? "left" : "right")}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className={`group relative overflow-hidden rounded-2xl shadow-lg ${
              isEven ? "md:order-1" : "md:order-2"
            }`}
          >
            {project.image ? (
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
                src={project.image}
                alt={project.title}
                className="h-72 w-full rounded-2xl object-cover shadow-xl"
              />
            ) : (
              <div className="flex h-72 w-full items-center justify-center rounded-2xl bg-neutral-100 px-8 text-center dark:bg-white/[0.05]">
                <span className="font-serif text-xl text-neutral-400 dark:text-neutral-500">
                  {project.title}
                </span>
              </div>
            )}

            {/* Overlay */}
            <div className="absolute inset-0 flex items-center justify-center gap-6 rounded-2xl bg-black/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              {project.code && (
                <a
                  href={project.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} source code`}
                  className="rounded-full bg-white p-3 transition-colors duration-200 hover:bg-gray-200"
                >
                  <CodeBracketIcon className="h-6 w-6 text-gray-800" />
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} live site`}
                  className="rounded-full bg-white p-3 transition-colors duration-200 hover:bg-gray-200"
                >
                  <EyeIcon className="h-6 w-6 text-gray-800" />
                </a>
              )}
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            variants={fadeInVariant(isEven ? "right" : "left")}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className={`flex flex-col ${isEven ? "md:order-2" : "md:order-1"}`}
          >
            <h3 className="mb-1 text-2xl font-semibold text-neutral-900 dark:text-white">
              {project.title}
            </h3>
            {(project.org || project.period) && (
              <p className="mb-4 text-sm text-neutral-500 dark:text-neutral-500">
                {[project.org, project.period].filter(Boolean).join(" · ")}
              </p>
            )}
            <p className="mb-5 leading-relaxed text-neutral-700 dark:text-neutral-300">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech, i) => (
                <span
                  key={i}
                  className="rounded-full bg-gray-200/60 px-2 py-1 text-xs text-gray-700 dark:bg-neutral-800/70 dark:text-gray-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      );
    })}

    {hidden > 0 && (
      <div className="flex justify-center">
        <button
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          className="group inline-flex items-center gap-2 rounded-full border border-neutral-300 px-5 py-2.5 text-sm text-neutral-700 transition-colors hover:border-primary-500 hover:text-primary-600 dark:border-white/15 dark:text-neutral-300 dark:hover:border-primary-400 dark:hover:text-primary-400"
        >
          {expanded ? "Show fewer projects" : `Show ${hidden} more project${hidden > 1 ? "s" : ""}`}
          <HiChevronDown
            size={17}
            className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
          />
        </button>
      </div>
    )}
  </div>
  );
};

export default DevProjects;
