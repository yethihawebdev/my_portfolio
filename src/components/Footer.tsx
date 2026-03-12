"use client";
import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 transition-colors duration-500 bg-background overflow-hidden z-10 border-t border-border-subtle/50">
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500/10 blur-[120px] rounded-full pointer-events-none z-0" />

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="text-center md:text-left"
          >
            <p>© {currentYear} Ye <span className="text-accent-ghibli">Thiha.</span> All rights reserved.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ delay: 0.1 }}
            className="text-sm text-text-muted font-medium flex flex-col items-center md:items-end"
          >
            <h3 className="text-2xl font-extrabold text-foreground tracking-tight">
              Ye <span className="text-accent-ghibli">Thiha</span>
            </h3>
            <p className="text-[11px] mt-1.5 opacity-60 uppercase tracking-widest">
              Built with Next.js 15 & Tailwind v4
            </p>
          </motion.div>

        </div>

        <div className="mt-12 flex justify-center items-center gap-3 opacity-80">
          <div className="w-1.5 h-1.5 rounded-full bg-accent-ghibli/40" />
          <div className="w-2.5 h-2.5 rounded-full bg-accent-ghibli shadow-[0_0_10px_rgba(249,115,22,0.5)]" />
          <div className="w-1.5 h-1.5 rounded-full bg-accent-ghibli/40" />
        </div>
      </div>
    </footer>
  );
}