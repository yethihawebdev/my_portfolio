"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Github, Linkedin, Mail, FileText } from "lucide-react";
import { Typewriter } from 'react-simple-typewriter';
import { useTheme } from "next-themes";
import { useMounted } from "@/hooks/useMounted";

export default function Hero() {
  const { theme, resolvedTheme } = useTheme();
  const mounted = useMounted();

  const currentTheme = mounted ? (theme === "system" ? resolvedTheme : theme) : "light";

  return (
    <section className="relative min-h-[100svh] lg:h-screen w-full flex items-end justify-center overflow-hidden transition-colors duration-500 bg-background pt-28 lg:pt-0">
      <div
        className="absolute inset-0 z-0 transition-opacity duration-1000"
        style={{
          maskImage: "linear-gradient(to bottom, black 65%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 65%, transparent 100%)"
        }}
      >
        {mounted && (
          <Image
            src={currentTheme === "dark" ? "/night_version_bg_full.webp" : "/day_bg_full.webp"}
            alt="Cinematic Background"
            fill
            className="object-cover opacity-80 dark:opacity-40"
            priority
          />
        )}
      </div>

      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500/10 blur-[120px] rounded-full pointer-events-none z-0" />

      <div className="container mx-auto px-6 max-w-5xl relative z-10 pb-10 lg:pb-0">
        <div className="flex flex-col-reverse lg:flex-row items-center lg:items-end justify-center gap-4 lg:gap-8 w-full">

          <motion.div
            initial={{ opacity: 0, y: -80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-[45%] text-center lg:text-left space-y-5 lg:space-y-6 z-20 mb-8 lg:mb-12"
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-card text-foreground text-xs font-bold tracking-widest uppercase border border-border-subtle shadow-sm mt-4 lg:mt-0">
              Full Stack Developer
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.1] text-foreground">
              I&apos;m
              <span className="text-accent-ghibli italic block mt-2">Ye Thi Ha</span>
            </h1>

            <div className="text-xl sm:text-2xl md:text-3xl font-semibold text-foreground h-[40px] mt-2">
              <span className="mr-2">A </span>
              <span className="text-accent-ghibli">
                {mounted && (
                  <Typewriter
                    words={['Full Stack Developer', 'React & Next.js Enthusiast', 'PHP & Laravel Developer']}
                    loop={true}
                    cursor
                    cursorStyle='|'
                    typeSpeed={70}
                    deleteSpeed={50}
                    delaySpeed={1000}
                  />
                )}
              </span>
            </div>

            <p className="text-base md:text-lg text-text-muted max-w-sm mx-auto lg:mx-0">
              Building digital experiences that feel like magic, using React, Next.js and Tailwind CSS.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                className="flex items-center gap-2 px-6 py-3 rounded-full font-semibold shadow-md transition-all hover:scale-105 active:scale-95 bg-foreground text-background hover:opacity-90"
              >
                <FileText size={18} />
                Download CV
              </button>

              <div className="flex items-center gap-3">
                <a href="https://github.com/yethihawebdev" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-3 rounded-full bg-card/80 backdrop-blur-sm border border-border-subtle text-foreground shadow-sm transition-all hover:-translate-y-1 hover:border-accent-ghibli hover:text-accent-ghibli">
                  <Github size={20} />
                </a>
                <a href="https://www.linkedin.com/in/ye-thiha" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-3 rounded-full bg-card/80 backdrop-blur-sm border border-border-subtle text-foreground shadow-sm transition-all hover:-translate-y-1 hover:border-accent-ghibli hover:text-accent-ghibli">
                  <Linkedin size={20} />
                </a>
                <a href="mailto:yethiha.webdev@gmail.com" aria-label="Email" className="p-3 rounded-full bg-card/80 backdrop-blur-sm border border-border-subtle text-foreground shadow-sm transition-all hover:-translate-y-1 hover:border-accent-ghibli hover:text-accent-ghibli">
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
            className="w-full lg:w-[75%] relative flex justify-center lg:justify-end items-end z-10"
          >
            <div className="relative w-full max-w-[280px] sm:max-w-[320px] md:max-w-[450px] lg:max-w-[800px] aspect-square">
              <Image
                src="/day_version_expand_nobg.png"
                alt="Ye Thi Ha Character"
                fill
                className="object-contain drop-shadow-2xl"
                priority
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}