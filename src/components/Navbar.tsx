"use client";
import { motion } from "framer-motion"; // [cite: 9]
import ThemeToggle from "./ThemeToggle";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6 pointer-events-none">
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`
          flex items-center gap-4 md:gap-8 px-6 py-3 rounded-full pointer-events-auto
          transition-all duration-500 border backdrop-blur-md
          ${scrolled
            ? "bg-white/70 dark:bg-[#2d3752]/70 shadow-lg border-white/20 dark:border-white/10"
            : "bg-transparent border-transparent"}
        `}
      >
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-purple-500 flex items-center justify-center text-white font-bold text-[10px]">
            YTH
          </div>
          <span className="hidden sm:block font-bold text-[#2d3752] dark:text-white group-hover:text-blue-500 transition-colors">
            DEV.PORTFOLIO
          </span>
        </Link>

        <div className="w-[1px] h-4 bg-slate-300 dark:bg-slate-600" />

        {/* Links */}
        <div className="flex items-center gap-5 text-xs font-bold uppercase tracking-widest text-slate-600 dark:text-slate-300">
          <a
            href="#projects"
            className="hover:text-blue-500 transition-colors scroll-smooth"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Projects
          </a>
          <a
            href="#contact"
            className="hover:text-blue-500 transition-colors scroll-smooth"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Contact
          </a>
        </div>

        <div className="w-[1px] h-4 bg-slate-300 dark:bg-slate-600" />

        {/* Theme Toggle Button */}
        <ThemeToggle />
      </motion.div>
    </nav>
  );
}