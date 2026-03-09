"use client";
import { motion } from "framer-motion";
import { Globe, Layout, Zap, Code2, Layers, Smartphone } from "lucide-react";
import { useEffect, useState } from "react";

const skills = [
  { name: "Next.js", icon: <Globe size={24} />, color: "text-slate-600" },
  { name: "Tailwind", icon: <Layout size={24} />, color: "text-cyan-500" },
  { name: "Framer Motion", icon: <Zap size={24} />, color: "text-indigo-500" },
  { name: "TypeScript", icon: <Code2 size={24} />, color: "text-blue-600" },
  { name: "Zustand", icon: <Layers size={24} />, color: "text-amber-600" },
  { name: "UI/UX", icon: <Smartphone size={24} />, color: "text-emerald-500" },
];

export default function TechStack() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  
  return (
    <section className="py-24 bg-[#F8FAFC] dark:bg-[#0B0F1A] transition-colors duration-500">
      <div className="container mx-auto px-4 mb-16 flex justify-between items-center">
        <h2 className="text-4xl font-bold text-[#2d3752] dark:text-white">
          Digital Toolbox
        </h2>
      </div>

      <div className="flex whitespace-nowrap overflow-hidden">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="flex gap-6 pr-6"
        >
          {[...skills, ...skills].map((skill, idx) => (
            <div 
              key={idx}
              className="flex items-center gap-4 px-8 py-4 rounded-2xl 
                         bg-white dark:bg-[#2d3752]/20 
                         border border-slate-200 dark:border-[#2d3752]/50 
                         shadow-sm dark:shadow-none"
            >
              <div className={skill.color}>{skill.icon}</div>
              <span className="text-lg font-medium text-[#2d3752] dark:text-gray-300">
                {skill.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}