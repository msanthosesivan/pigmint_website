"use client";
import { useEffect } from "react";

/** Loads the animation libraries and starts the motion for one page. Runs once per page load. */
export default function Motion({ page }: { page: string }) {
  useEffect(() => {
    const w = window as any;
    if (w.__pgMotion) return;
    w.__pgMotion = true;
    (async () => {
      try {
        const [g, st, l] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("lenis")]);
        w.gsap = g.default; w.ScrollTrigger = st.ScrollTrigger; w.Lenis = l.default;
        w.PG = { cur: page, enter: {}, lenis: null };
        if (page === "home") {
          try { w.THREE = await import("three"); } catch {}
          const m = await import("./motion/home");
          m.runHome(); m.runMenu();
        } else if (page === "what-we-make") {
          const [m, s, k] = await Promise.all([import("./motion/home"), import("./motion/sub"), import("./motion/make")]);
          s.runCommon(); m.runMenu(); k.runMake();
        } else {
          const [m, s] = await Promise.all([import("./motion/home"), import("./motion/sub")]);
          s.runCommon(); m.runMenu(); s.runSub();
        }
      } catch (err) {
        document.documentElement.classList.remove("pre");
        console.error(err);
      }
    })();
  }, [page]);
  return null;
}
