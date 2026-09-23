"use client";
import React, { useState, useEffect } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import ThemeToggle from "../ThemeToggle";

const links = [
  { title: "About", id: "about" },
  { title: "Education", id: "education" },
  { title: "Research", id: "research" },
  { title: "Projects", id: "projects" },
  { title: "Skills", id: "skills" },
  { title: "Awards", id: "awards" },
  { title: "Contact", id: "contact" },
];

const ResearchNav = ({ name }) => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("about");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="sticky top-0 z-40 border-b border-black/[0.07] dark:border-white/[0.08] bg-[#fdfdfc]/85 dark:bg-[#0b0b0c]/85 backdrop-blur-md">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <div className="flex h-14 items-center justify-between">
          <a
            href="#top"
            className="font-serif text-lg text-neutral-900 dark:text-neutral-100"
          >
            {name}
          </a>

          <div className="hidden items-center gap-6 md:flex">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`text-[13px] transition-colors ${
                  active === link.id
                    ? "text-neutral-900 dark:text-neutral-100"
                    : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-500 dark:hover:text-neutral-200"
                }`}
              >
                {link.title}
              </a>
            ))}
            <span className="ml-1">
              <ThemeToggle />
            </span>
          </div>

          <div className="flex items-center gap-4 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              className="text-neutral-600 dark:text-neutral-400"
            >
              {open ? <HiX size={22} /> : <HiMenu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="border-t border-black/[0.07] dark:border-white/[0.08] md:hidden">
          <ul className="mx-auto max-w-5xl px-6 sm:px-8 py-2">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className="block py-2.5 text-sm text-neutral-600 dark:text-neutral-400"
                >
                  {link.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default ResearchNav;
