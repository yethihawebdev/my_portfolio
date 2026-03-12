"use client";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { useMounted } from "@/hooks/useMounted";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const mounted = useMounted();

  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <NextThemesProvider 
      attribute="class" 
      defaultTheme="system" 
      enableSystem
      disableTransitionOnChange // Theme အကူးအပြောင်းတွင် ဖျတ်ခနဲဖြစ်ခြင်းကို ကာကွယ်ရန်
    >
      {children}
    </NextThemesProvider>
  );
}