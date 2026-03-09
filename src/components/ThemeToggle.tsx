"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // useEffect(() => {
  //   // Use setTimeout instead of requestAnimationFrame for more reliable hydration
  //   const timer = setTimeout(() => {
  //     setMounted(true);
  //   }, 0);
  //   return () => clearTimeout(timer);
  // }, []);

  // // Always return the same placeholder during SSR/hydration
  // if (!mounted) {
  //   return (
  //     <div className="p-2 w-9 h-9 rounded-xl bg-slate-200" />
  //   );
  // }

  // Component က Browser ထဲကို တကယ်ရောက်မှ (Mount ဖြစ်မှ) 
  // theme ကို ပြသဖို့အတွက် ဒီအပိုင်းက အရေးကြီးဆုံးပါ
  useEffect(() => {
    setMounted(true);
  }, []);

  // Mount မဖြစ်သေးခင် (Server side render အချိန်မှာ) 
  // ဘာ class မှ မပါတဲ့ နေရာလွတ်လေးပဲ ပြထားပါမယ်
  if (!mounted) {
    return <div className="p-2 w-9 h-9 invisible" />;
  }

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="p-2 rounded-xl bg-slate-200 dark:bg-[#2d3752] transition-all hover:scale-110 active:scale-95"
      aria-label="Toggle Theme"
    >
      {theme === "dark" ? (
        <Sun className="text-yellow-400" size={20} />
      ) : (
        <Moon className="text-[#2d3752]" size={20} />
      )}
    </button>
  );
}