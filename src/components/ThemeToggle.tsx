"use client";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { Sun, MoonStar } from "lucide-react";
import { useMounted } from "@/hooks/useMounted";

export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const mounted = useMounted();

  if (!mounted) return <div className="w-14 h-8 rounded-full bg-border-subtle animate-pulse" />;

  const isDark = theme === "dark" || resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={`relative flex items-center w-14 h-8 rounded-full p-1 transition-colors duration-500 overflow-hidden shadow-inner focus:outline-none focus:ring-2 focus:ring-accent-ghibli ${
        isDark ? "bg-[#1e293b] border border-white/10" : "bg-sky-200 border border-sky-300"
      }`}
      aria-label="Toggle Theme"
      role="switch"
      aria-checked={isDark}
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-full">
        {isDark ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0">
            <div className="absolute top-1.5 left-2 w-0.5 h-0.5 bg-white rounded-full opacity-80" />
            <div className="absolute top-4 left-4 w-1 h-1 bg-white rounded-full opacity-60" />
            <div className="absolute top-2 left-6 w-0.5 h-0.5 bg-white rounded-full opacity-40" />
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0">
            <div className="absolute top-4 right-2 w-4 h-1.5 bg-white/70 rounded-full" />
            <div className="absolute top-2 right-5 w-3 h-1 bg-white/60 rounded-full" />
          </motion.div>
        )}
      </div>

      <motion.div
        layout
        transition={{ type: "spring", stiffness: 700, damping: 30 }}
        className={`relative z-10 flex items-center justify-center w-6 h-6 rounded-full shadow-md ${
          isDark ? "bg-[#0B0F1A] ml-6" : "bg-white ml-0"
        }`}
      >
        {isDark ? (
          <MoonStar size={14} className="text-yellow-200" />
        ) : (
          <Sun size={14} className="text-orange-500" />
        )}
      </motion.div>
    </button>
  );
}