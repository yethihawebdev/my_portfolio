"use client";
import { motion } from "framer-motion";
import { LayoutTemplate, Server, Wrench, Database } from "lucide-react";

export default function TechStack() {
  const stacks = [
    { title: "Frontend Development", icon: <LayoutTemplate size={24} />, skills: ["React", "Next.js 15", "Tailwind CSS", "Framer Motion", "JavaScript", "Zustand"], colSpan: "md:col-span-2" },
    { title: "Backend", icon: <Server size={24} />, skills: ["PHP", "Laravel", "Node.js", "Express"], colSpan: "md:col-span-1" },
    { title: "Database", icon: <Database size={24} />, skills: ["MySQL", "PostgreSQL"], colSpan: "md:col-span-1" },
    { title: "Tools & Testing", icon: <Wrench size={24} />, skills: ["Python", "Git", "Figma", "Vagrant", "DBeaver"], colSpan: "md:col-span-2" },
  ];

  return (
    <section id="tech-stack" className="py-24 bg-background transition-colors duration-500 relative z-10">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none z-0" />
      <div className="container mx-auto px-6 max-w-5xl relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-center mb-16"
        >
          <div className="relative inline-block mb-4">
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">Tech Arsenal</h2>
            <span className="absolute -bottom-3 left-1/4 right-1/4 h-1.5 rounded-full bg-accent-ghibli" />
          </div>
          <p className="mt-4 text-text-muted">Tools and technologies I use to bring magic to life.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stacks.map((stack, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ delay: index * 0.1 }}
              className={`p-8 rounded-[32px] bg-card border border-border-subtle hover:border-accent-ghibli/50 shadow-sm hover:shadow-lg hover:shadow-accent-ghibli/5 transition-all duration-300 group ${stack.colSpan}`}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-2xl bg-background border border-border-subtle text-text-muted group-hover:text-accent-ghibli group-hover:scale-110 transition-all duration-300">
                  {stack.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground group-hover:text-accent-ghibli transition-colors">
                  {stack.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {stack.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 rounded-full text-sm font-medium bg-background border border-border-subtle text-text-muted hover:text-foreground hover:border-accent-ghibli transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}