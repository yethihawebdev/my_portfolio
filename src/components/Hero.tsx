"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-10 transition-colors duration-500 bg-slate-50 dark:bg-[#0B0F1A]">
      
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-400/10 dark:bg-blue-600/5 blur-[100px] rounded-full pointer-events-none" />

      {/* Container ကို max-w-5xl နဲ့ အလယ်ကို စုထားသည် */}
      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          
          {/* Left Side: Text Content (အပေါ်မှ အောက်သို့ ဆင်းလာမည့် Animation) */}
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 text-center lg:text-left space-y-6 z-20"
          >
            <div className="inline-block px-4 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 text-xs font-bold tracking-widest uppercase">
              Frontend Developer & Designer
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-[1.1] text-[#2d3752] dark:text-white">
              TEST <br /> PHASE, 
              <span className="text-orange-500 italic block mt-2">Ghibli style.</span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-md mx-auto lg:mx-0">
              Building digital experiences that feel like magic, using React, Next.js and Tailwind CSS.
            </p>
            
            <div className="flex justify-center lg:justify-start pt-2">
              <button className="flex items-center gap-2 px-8 py-4 bg-[#2d3752] dark:bg-orange-500 text-white rounded-full font-bold shadow-xl hover:scale-105 transition-all group">
                Explore Projects
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>

          {/* Right Side: Image Block (အောက်မှ အပေါ်သို့ တက်လာမည့် Animation) */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="lg:col-span-7 relative flex justify-center lg:justify-end mt-12 lg:mt-0"
          >
            {/* Image Container - Aspect Ratio ကို 9:16 ပုံစံ ညှိထားသဖြင့် ဘေးဘောင်များ မကျန်တော့ပါ */}
            <div className="relative overflow-hidden lg:-ml-10 lg:-translate-y-10">
              
              {/* Light Mode Image */}
              <div className="dark:hidden block relative w-[500px] h-[500px]">
                <Image 
                  src="/day_version_expand_nobg.png" 
                  alt="Ghibli Day Version"
                  fill
                  className="object-cover" 
                  priority
                />
              </div>

              {/* Dark Mode Image */}
              <div className="hidden dark:block relative w-[500px] h-[500px]">
                <Image 
                  src="/night_version_modified_expand.png" 
                  alt="Ghibli Night Version"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}