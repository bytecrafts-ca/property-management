"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IntroSequence } from "@/components/home/intro-sequence";
import { isBarePath } from "@/lib/bare-paths";

gsap.registerPlugin(ScrollTrigger);

const INTRO_SESSION_KEY = "ninth-star-intro-seen";

type IntroContextValue = {
  introDone: boolean;
};

const IntroContext = createContext<IntroContextValue>({ introDone: true });

export function useIntroReady() {
  return useContext(IntroContext).introDone;
}

export function IntroProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [introDone, setIntroDone] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
    } catch {
      return false;
    }
  });

  const handleComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      // ignore storage errors in private browsing
    }
    setIntroDone(true);
    window.dispatchEvent(new CustomEvent("nav-theme-sync"));
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, []);

  if (isBarePath(pathname)) {
    return <IntroContext.Provider value={{ introDone: true }}>{children}</IntroContext.Provider>;
  }

  return (
    <IntroContext.Provider value={{ introDone }}>
      {!introDone && <IntroSequence onComplete={handleComplete} />}
      {children}
    </IntroContext.Provider>
  );
}
