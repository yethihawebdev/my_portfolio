"use client";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, MessageCircle, Send } from "lucide-react";

export default function Contact() {
  const socialLinks = [
    { icon: <Mail size={24} />, label: "Email", href: "mailto:yethiha.webdev@gmail.com", color: "hover:text-accent-ghibli" },
    { icon: <Github size={24} />, label: "GitHub", href: "https://github.com/yethihawebdev", color: "hover:text-accent-ghibli" },
    { icon: <Linkedin size={24} />, label: "LinkedIn", href: "https://www.linkedin.com/in/ye-thiha", color: "hover:text-accent-ghibli" },
    { icon: <Send size={24} />, label: "Telegram", href: "#", color: "hover:text-accent-ghibli" },
    { icon: <MessageCircle size={24} />, label: "Messenger", href: "#", color: "hover:text-accent-ghibli" },
  ];

  return (
    <section id="contact" className="relative py-32 transition-colors duration-500 bg-background overflow-hidden z-10">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none z-0" />

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-b from-accent-ghibli/15 via-orange-400/5 to-transparent dark:from-blue-900/20 dark:via-blue-800/5 blur-[90px] rounded-full" />
      </div>

      <div className="container mx-auto px-6 max-w-4xl relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          className="mb-16"
        >
          <div className="relative inline-block mb-6">
            <h2 className="text-4xl md:text-6xl font-extrabold text-foreground tracking-tight drop-shadow-sm">
              Let&apos;s <span className="text-accent-ghibli">Connect</span>
            </h2>
          </div>
          <p className="text-lg text-text-muted max-w-xl mx-auto leading-relaxed mt-4">
            Whether you have a project in mind, want to discuss tech opportunities in Tokyo, or just want to say hi, my inbox is always open. Let&apos;s build something amazing together.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          className="flex flex-col items-center w-full mt-8"
        >
          <div className="flex flex-wrap justify-center gap-6 md:gap-10 w-full mb-16">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -8, scale: 1.05 }}
                className={`flex flex-col items-center gap-3 transition-all duration-300 text-text-muted ${social.color} group`}
              >
                <div className="relative flex items-center justify-center w-14 h-14 rounded-full bg-card/40 backdrop-blur-md border border-border-subtle group-hover:border-current group-hover:shadow-lg group-hover:shadow-current/20 transition-all duration-300">
                  <div className="transition-all duration-300 group-hover:scale-110">
                    {social.icon}
                  </div>
                </div>
                <span className="text-[11px] font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 -mt-1">
                  {social.label}
                </span>
              </motion.a>
            ))}
          </div>

          <a href="mailto:yethiha.dev@gmail.com" className="relative inline-flex h-14 w-60 overflow-hidden rounded-full p-[2px] group shadow-xl shadow-accent-ghibli/10 hover:shadow-accent-ghibli/20 transition-shadow duration-500">
            <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,var(--background)_0%,var(--accent-ghibli)_50%,var(--background)_100%)] opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-card px-8 py-3 text-sm font-bold text-foreground backdrop-blur-3xl transition-all duration-300 group-hover:bg-card/90 border border-border-subtle/30 gap-3">
              <Mail size={18} className="text-accent-ghibli" />
              Send Email
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}