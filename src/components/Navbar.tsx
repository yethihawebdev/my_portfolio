"use client";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useMounted } from "@/hooks/useMounted";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { name: "Skills", href: "#tech-stack" },
  { name: "Projects", href: "#projects" },
  { name: "Experiences", href: "#exp" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const mounted = useMounted();
  const [isAtTop, setIsAtTop] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsAtTop(currentScrollY < 50);

      if (currentScrollY > lastScrollY && !isMobileMenuOpen && currentScrollY > 50) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  if (!mounted) return null;

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4 md:p-6 pointer-events-none">
      <div className="relative pointer-events-auto w-full max-w-5xl flex justify-center">

        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: isVisible ? 0 : -100, opacity: isVisible ? 1 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className={`
            flex items-center justify-between gap-4 md:gap-8 px-4 md:px-6 py-3 rounded-full 
            transition-all duration-500 border relative z-50 w-auto
            ${isAtTop && !isMobileMenuOpen
              ? "bg-transparent border-transparent"
              : "bg-white/80 dark:bg-card/80 shadow-lg border-border-subtle backdrop-blur-xl"
            }
          `}
        >
          <Link
            href="/"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setIsMobileMenuOpen(false);
            }}
            className="flex items-center gap-3 group"
            aria-label="Home"
          >
            <div className="relative w-10 h-10 md:w-12 md:h-12 overflow-hidden rounded-full border border-border-subtle group-hover:border-accent-ghibli transition-colors shadow-sm bg-white flex items-center justify-center">
              <Image
                src="/ye-thi-ha.png"
                alt="YTH Logo"
                fill
                className="object-contain p-2 transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-6 text-xs font-bold uppercase tracking-widest text-text-muted">
            <div className="w-[1px] h-5 bg-border-subtle" />
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="relative px-2 py-1 transition-colors hover:text-accent-ghibli group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-accent-ghibli rounded-full scale-0 transition-transform duration-300 group-hover:scale-100" />
              </a>
            ))}
            <div className="w-[1px] h-5 bg-border-subtle" />
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button
              className="md:hidden p-2 text-foreground rounded-full hover:bg-border-subtle/50 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Mobile Menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </motion.div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 10, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 right-0 mt-2 mx-4 p-4 rounded-3xl bg-card/95 backdrop-blur-2xl border border-border-subtle shadow-2xl flex flex-col gap-2 z-40 md:hidden overflow-hidden"
            >
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="px-6 py-4 text-sm font-bold uppercase tracking-widest text-center text-foreground hover:text-accent-ghibli hover:bg-accent-ghibli/10 rounded-2xl transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </nav>
  );
}