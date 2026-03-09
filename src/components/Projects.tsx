"use client";
import { motion } from "framer-motion";

const projects = [
    {
        id: 1,
        title: "AI Search Platform",
        description: "A specialized search engine for developers using Next.js.",
        tags: ["Next.js", "Tailwind", "AI"],
        color: "bg-blue-50",
    },
    {
        id: 2,
        title: "E-commerce Dashboard",
        description: "Modern dashboard with real-time analytics and state management.",
        tags: ["React", "Zustand", "Chart.js"],
        color: "bg-purple-50",
    },
    // နောက်ပိုင်း ဒီမှာ Project တွေ ထပ်တိုးသွားလို့ရတယ်
];

export default function Projects() {
    return (
        <section id="projects" className="bg-[#F8FAFC] dark:bg-[#0B0F1A] transition-colors duration-500">
            <div className="max-w-7xl mx-auto px-6 py-20">
                <h2 className="text-2xl font-bold text-gray-800 mb-10 font-mono">01. Selected Works</h2>

                {/* Grid System (ZHA style) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className={`p-10 rounded-[2rem] ${project.color} 
                                    relative overflow-hidden border border-white/50
                                    hover:shadow-2xl hover:shadow-blue-100/50 
                                    transition-all duration-500 cursor-pointer group`
                            }
                        >
                            <div className="flex flex-col h-full justify-between">
                                <div>
                                    <div className="flex gap-2 mb-4">
                                        {project.tags.map(tag => (
                                            <span key={tag} className="text-[10px] uppercase tracking-widest bg-white px-3 py-1 rounded-full border border-gray-100 font-bold text-gray-500">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <h3 className="text-3xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                                        {project.title}
                                    </h3>
                                    <p className="text-gray-500 leading-relaxed">
                                        {project.description}
                                    </p>
                                </div>

                                {/* Arrow Icon (ZHA style detail) */}
                                <div className="mt-10 flex justify-end">
                                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:bg-blue-500 group-hover:text-white transition-all">
                                        →
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}