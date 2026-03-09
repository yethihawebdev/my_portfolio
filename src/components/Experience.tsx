"use client";
import { motion } from "framer-motion";

const experiences = [
  { year: "2023 - Present", title: "Full Stack Developer", company: "Freelance" },
  { year: "2022 - 2023", title: "Junior Web Dev", company: "Tech Agency" },
];

export default function Experience() {
  return (
    <section className="py-20 container mx-auto px-4 bg-[#F8FAFC] dark:bg-[#0B0F1A] transition-colors duration-500">
      <h2 className="text-3xl font-bold mb-12 text-center text-blue-500">My Journey</h2>
      <div className="space-y-8 max-w-3xl mx-auto">
        {experiences.map((exp, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex gap-4 border-l-2 border-gray-800 pl-6 pb-8 relative"
          >
            <div className="absolute w-4 h-4 bg-blue-600 rounded-full -left-[9px] top-1" />
            <div>
              <span className="text-sm text-gray-500">{exp.year}</span>
              <h3 className="text-xl font-semibold">{exp.title}</h3>
              <p className="text-gray-400">{exp.company}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}