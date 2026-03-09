"use client";
import Hero from "@/components/Hero";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    // ZHA ရဲ့ Style အတိုင်း Background ကို အရောင်ဖျော့ဖျော့လေး ပေးထားပါတယ်
    <main className="min-h-screen bg-[#fafafa]">
      {/* Hero Section က စစချင်း ပေါ်လာမှာပါ */}
      <Hero />
      <TechStack />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </main>
  );
}