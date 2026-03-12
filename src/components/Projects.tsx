"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Folder } from "lucide-react";

const projects = [
    { id: 1, title: "Insurance System Development", description: "Implemented insurance organizations and their annual data maintenance. Focused on robust data handling and system reliability.", tags: ["React", "Laravel", "MySQL"], github: "#", live: "#" },
    { id: 2, title: "Nursing Care System", description: "Nursing Care Service development, featuring new feature additions, version upgrades, and comprehensive system maintenance.", tags: ["PHP", "JavaScript", "PostgreSQL", "Vagrant", "VirtualBox"], github: "#", live: "#" },
    { id: 3, title: "Nutrition Balance System", description: "Implemented custom designs and complex calculations for nutrition balance. Managed new feature integrations and system testing.", tags: ["PHP", "JavaScript", "Ajax", "jQuery"], github: "#", live: "#" },
    { id: 4, title: "Assets Management System", description: "A system for calculating total office assets, counting asset values, and maintaining storage records.", tags: ["Laravel", "Inertia", "MySQL", "Figma"], github: "#", live: "#" },
    { id: 5, title: "Tasks Management System", description: "Platform to handle daily office work assignments and reports. Features individual process checks and strict role-based access control (RBAC).", tags: ["React", "Node.js"], github: "#", live: "#" }
];

export default function Projects() {
    const [showAll, setShowAll] = useState(false);
    const displayedProjects = showAll ? projects : projects.slice(0, 4);

    return (
        <section id="projects" className="py-20 bg-background transition-colors duration-500 relative z-10">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none z-0" />

            <div className="max-w-6xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.3 }}
                    className="text-center mb-20"
                >
                    <div className="relative inline-block">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">Feature Projects</h2>
                        <span className="absolute -bottom-3 left-1/4 right-1/4 h-1.5 rounded-full bg-accent-ghibli transition-colors duration-300" />
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <AnimatePresence mode="popLayout">
                        {displayedProjects.map((project, index) => (
                            <motion.div
                                layout
                                key={project.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.4, delay: (index % 4) * 0.1 }}
                                className="group flex flex-col justify-between p-8 rounded-2xl bg-card border border-border-subtle hover:border-accent-ghibli/50 transition-all duration-300 hover:shadow-xl hover:shadow-accent-ghibli/10 hover:-translate-y-1 h-full"
                            >
                                <div>
                                    <div className="flex justify-between items-center mb-8">
                                        <Folder className="text-accent-ghibli w-10 h-10 stroke-[1.5]" />
                                        <div className="flex gap-4 text-text-muted">
                                            <a href={project.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent-ghibli transition-colors" aria-label="GitHub Repository">
                                                <Github className="w-5 h-5" />
                                            </a>
                                            <a href={project.live} target="_blank" rel="noopener noreferrer" className="hover:text-accent-ghibli transition-colors" aria-label="Live Demo">
                                                <ExternalLink className="w-5 h-5" />
                                            </a>
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-accent-ghibli transition-colors">{project.title}</h3>
                                        <p className="text-text-muted leading-relaxed text-sm">{project.description}</p>
                                    </div>
                                </div>
                                <div className="mt-8 flex flex-wrap gap-2 pt-6 border-t border-border-subtle/50 mt-auto">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="text-xs font-medium font-mono text-text-muted bg-background border border-border-subtle px-3 py-1 rounded-md">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {projects.length > 4 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: false }}
                        className="mt-16 text-center"
                    >
                        <button
                            onClick={() => setShowAll(!showAll)}
                            className="px-8 py-3 border border-border-subtle text-foreground rounded-full hover:bg-card hover:border-accent-ghibli transition-all duration-300 font-medium backdrop-blur-sm hover:shadow-lg hover:shadow-accent-ghibli/10 active:scale-95"
                        >
                            {showAll ? "Show Less" : "View More"}
                        </button>
                    </motion.div>
                )}
            </div>
        </section>
    );
}