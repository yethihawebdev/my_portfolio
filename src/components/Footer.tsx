"use client";
import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 transition-colors duration-500 bg-slate-50 dark:bg-[#0B0F1A] overflow-hidden">
      
      {/* Background Subtle Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[1px] bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-800 to-transparent" />

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Left Side: Name & Motto */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <h3 className="text-xl font-bold text-[#2d3752] dark:text-white tracking-tight">
              Ye <span className="text-orange-500">Thiha</span>
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">
              Crafting digital magic, one pixel at a time.
            </p>
          </motion.div>

          {/* Right Side: Copyright */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm text-slate-400 dark:text-slate-600 font-medium"
          >
            © {currentYear} Ye Thiha. All rights reserved.
          </motion.div>

        </div>

        {/* Bottom Ghibli-esque Sparkle Decor */}
        <div className="mt-8 flex justify-center gap-2">
          <div className="w-1 h-1 rounded-full bg-orange-500/40" />
          <div className="w-1 h-1 rounded-full bg-blue-500/40" />
          <div className="w-1 h-1 rounded-full bg-orange-500/40" />
        </div>
      </div>
    </footer>
  );
}