"use client";
import { motion } from "framer-motion";
import { Briefcase, Code2, Layers } from "lucide-react";

const STATS = [
  { id: 1, title: "Experience", value: "3+ Years", description: "In professional web development", icon: Briefcase },
  { id: 2, title: "Hands-on Projects", value: "5+", description: "Complex system developments", icon: Code2 },
  { id: 3, title: "OJT & Internal Systems", value: "20+", description: "Successfully built and deployed", icon: Layers },
];

export default function About() {
  return (
    <section id="about" className="relative w-full py-24 bg-background overflow-hidden transition-colors duration-500">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none z-0" />

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16 flex flex-col items-center"
        >
          <div className="relative inline-block">
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">About Me</h2>
            <span className="absolute -bottom-3 left-1/4 right-1/4 h-1.5 rounded-full bg-accent-ghibli transition-colors duration-300" />
          </div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2 space-y-6 text-text-muted text-lg leading-relaxed text-center lg:text-left"
          >
            <p>
              Hello! I&apos;m a passionate Full Stack Developer focused on crafting clean, efficient, and scalable web applications. I enjoy turning complex problems into simple, beautiful, and intuitive designs.
            </p>
            <p>
              With a strong foundation in modern frontend libraries like React and Next.js, alongside robust backend frameworks such as PHP and Laravel, I am fully equipped to handle projects from the initial concept all the way to final deployment.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {STATS.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-6 rounded-2xl bg-card border border-border-subtle hover:border-accent-ghibli/50 shadow-sm hover:shadow-md hover:shadow-accent-ghibli/5 transition-all duration-300 hover:-translate-y-1 group flex flex-col items-center text-center sm:items-start sm:text-left ${index === 2 ? "sm:col-span-2 sm:flex-row sm:items-center sm:gap-6" : ""
                    }`}
                >
                  <div className={`flex items-center justify-center w-12 h-12 rounded-xl mb-4 sm:mb-0 bg-accent-ghibli/10 text-accent-ghibli group-hover:bg-accent-ghibli/20 group-hover:scale-110 transition-all duration-300 ${index !== 2 ? "sm:mb-4" : ""}`}>
                    <Icon size={24} />
                  </div>
                  <div>
                    <h3 className="text-3xl font-extrabold text-foreground mb-1 group-hover:text-accent-ghibli transition-colors">
                      {stat.value}
                    </h3>
                    <h4 className="font-semibold text-foreground text-sm">{stat.title}</h4>
                    <p className="text-xs text-text-muted mt-1">{stat.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}