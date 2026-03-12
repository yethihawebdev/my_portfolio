"use client";
import { motion } from "framer-motion";
import { GraduationCap, Code2, Globe2, Rocket } from "lucide-react";

const experiences = [
  { id: 1, year: "March 2026 & Beyond", title: "The Next Chapter in Tokyo", company: "Relocating to Japan", description: "Preparing to embrace new technological challenges and expand my professional expertise within the dynamic Japanese IT industry.", icon: Rocket },
  { id: 2, year: "2022 - 2026", title: "International System Development", company: "Japan-Myanmar IT Company", description: "Contributed to large-scale projects, including comprehensive nursing care management systems.", icon: Globe2 },
  { id: 3, year: "2019 - 2022", title: "Volunteer Developer", company: "Freelance & Youth Non-Profit Organization", description: "Dedicated to self-improvement through specialized courses and hands-on projects.", icon: Code2 },
  { id: 4, year: "2017 - 2018", title: "Foundation in Technology", company: "IT Diploma Program", description: "Took the first step into the tech world. Built a strong fundamental understanding of computer science principles.", icon: GraduationCap },
];

export default function Experience() {
  return (
    <section id="exp" className="py-24 bg-background transition-colors duration-500 relative z-10">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none z-0" />

      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="relative inline-block">
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">My Journey</h2>
            <span className="absolute -bottom-3 left-1/4 right-1/4 h-1.5 rounded-full bg-accent-ghibli transition-colors duration-300" />
          </div>
          <p className="mt-6 text-text-muted max-w-2xl mx-auto">
            A timeline of my transition from an enthusiastic learner to a professional developer, building solutions that make an impact.
          </p>
        </motion.div>

        <div className="relative border-l-2 border-border-subtle ml-3 md:ml-6">
          {experiences.map((exp, index) => {
            const Icon = exp.icon;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="mb-12 pl-10 md:pl-16 relative group"
              >
                <div className="absolute w-12 h-12 rounded-full bg-card border-2 border-border-subtle -left-[25px] top-0 flex items-center justify-center group-hover:border-accent-ghibli group-hover:bg-accent-ghibli/10 transition-all duration-300 shadow-sm z-10">
                  <Icon className="w-5 h-5 text-text-muted group-hover:text-accent-ghibli group-hover:scale-110 transition-all duration-300" />
                </div>

                <div className="bg-card border border-border-subtle rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-accent-ghibli/50 transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                    <div>
                      <h3 className="text-xl font-bold text-foreground group-hover:text-accent-ghibli transition-colors">{exp.title}</h3>
                      <h4 className="text-sm font-semibold text-text-muted mt-1">{exp.company}</h4>
                    </div>
                    <span className="inline-block px-4 py-1.5 rounded-full bg-background border border-border-subtle text-xs font-bold text-text-muted shadow-inner shrink-0 w-fit">
                      {exp.year}
                    </span>
                  </div>
                  <p className="text-sm text-text-muted leading-relaxed">{exp.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}