"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";

// Same shape as the timeline on the main portfolio: joined tab buttons, a rail
// down the left with dots on it, and a bordered card per entry.

const TimelineCard = ({ icon, title, subtitle, period, points }) => (
  <div className="group relative mb-10 ml-4 transition-all duration-300 hover:-translate-y-1 last:mb-0">
    {/* Dot on the rail */}
    <span className="absolute -left-[37px] top-5 flex h-5 w-5 items-center justify-center rounded-full bg-primary-500 ring-4 ring-[#fdfdfc] dark:ring-[#0b0b0c]">
      {icon}
    </span>

    <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-md transition-all duration-300 group-hover:shadow-lg dark:border-white/10 dark:bg-white/[0.03]">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">{title}</h3>
        <span className="text-xs text-neutral-500 dark:text-neutral-500">{period}</span>
      </div>
      <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{subtitle}</p>

      {points && points.length > 0 && (
        <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-400">
          {points.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
      )}
    </div>
  </div>
);

const TimelineTabs = ({ experience, education }) => {
  const [tab, setTab] = useState("education");
  const rows = tab === "education" ? education : experience;

  return (
    <div>
      {/* Joined tab buttons, centred */}
      <div className="mb-10 flex justify-center">
        <button
          onClick={() => setTab("education")}
          className={`rounded-l-lg border px-6 py-2 text-sm transition-colors ${
            tab === "education"
              ? "border-primary-500 bg-primary-500 text-white"
              : "border-neutral-300 bg-neutral-100 text-neutral-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-neutral-300"
          }`}
        >
          Education
        </button>
        <button
          onClick={() => setTab("experience")}
          className={`rounded-r-lg border px-6 py-2 text-sm transition-colors ${
            tab === "experience"
              ? "border-primary-500 bg-primary-500 text-white"
              : "border-neutral-300 bg-neutral-100 text-neutral-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-neutral-300"
          }`}
        >
          Experience
        </button>
      </div>

      {/* Timeline */}
      <div className="relative border-l-2 border-neutral-200 pl-8 dark:border-neutral-800">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            {rows.map((row, i) => (
              <TimelineCard
                key={i}
                icon={
                  tab === "education" ? (
                    <FaGraduationCap size={11} className="text-white" />
                  ) : (
                    <FaBriefcase size={10} className="text-white" />
                  )
                }
                title={tab === "education" ? row.degree : row.role}
                subtitle={
                  tab === "education" ? `${row.institution} · ${row.detail}` : row.company
                }
                period={row.period}
                points={row.points}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default TimelineTabs;
