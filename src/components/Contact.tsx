"use client";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, MessageCircle, Send, Globe } from "lucide-react";

export default function Contact() {
  const socialLinks = [
    { icon: <Mail size={28} />, label: "Email", href: "mailto:your.email@example.com", color: "hover:text-red-500" },
    { icon: <Github size={28} />, label: "GitHub", href: "#", color: "hover:text-gray-900 dark:hover:text-white" },
    { icon: <Linkedin size={28} />, label: "LinkedIn", href: "#", color: "hover:text-blue-600" },
    { icon: <Send size={28} />, label: "Telegram", href: "#", color: "hover:text-sky-500" },
    { icon: <MessageCircle size={28} />, label: "Messenger", href: "#", color: "hover:text-blue-500" },
    { icon: <Globe size={28} />, label: "Website", href: "#", color: "hover:text-emerald-500" },
  ];

  return (
    <section id="contact" className="relative py-24 transition-colors duration-500 bg-slate-50 dark:bg-[#0B0F1A]">
      
      {/* Background Glows - Ghibli Style Vibes */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-500/5 dark:bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 max-w-4xl relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#2d3752] dark:text-white mb-6">
            Let&apos;s <span className="text-orange-500">Connect</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            ကျွန်တော့်ကို အချိန်မရွေး Gmail ကနေတစ်ဆင့် တိုက်ရိုက်ဆက်သွယ်လို့ ရပါတယ်ဗျ။
          </p>
        </motion.div>

        {/* Main Glassmorphism Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="p-10 md:p-16 rounded-[40px] bg-white/40 dark:bg-white/5 backdrop-blur-2xl border border-white/20 dark:border-white/10 shadow-2xl transition-all"
        >
          {/* Email Highlight */}
          <div className="mb-12">
            <a 
              href="mailto:your.email@example.com"
              className="text-2xl md:text-3xl font-medium text-[#2d3752] dark:text-slate-200 hover:text-orange-500 dark:hover:text-orange-500 transition-colors duration-300 break-all"
            >
              your.email@example.com
            </a>
            <div className="h-1 w-24 bg-orange-500 mx-auto mt-4 rounded-full opacity-50" />
          </div>

          {/* Social Icons Grid */}
          <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center justify-center">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                whileHover={{ y: -5 }}
                className={`flex flex-col items-center gap-3 transition-all duration-300 text-slate-400 dark:text-slate-500 ${social.color} group`}
              >
                <div className="relative flex items-center justify-center">
                  {/* Icon with Outline-to-Fill effect */}
                  <div className="transition-all duration-300 group-hover:fill-current fill-none stroke-current">
                    {social.icon}
                  </div>
                </div>
                <span className="text-xs font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {social.label}
                </span>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Ghibli style bottom message */}
        <p className="mt-12 text-sm italic text-slate-400 dark:text-slate-600">
          &ldquo;Waiting for your digital magic...&rdquo;
        </p>
      </div>
    </section>
  );
}