import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { contact } from "../data/site";

export const reducedMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// seconds before the page content should start animating in (the curtain lifts at this point)
export const INTRO_DELAY = reducedMotion ? 0 : 3.0;

const SHOW_MS = 3000;

/* Opening animation: a dark screen where the name is drawn as an outline, fills in, then the curtain lifts. */
const Loader = ({ onDone }) => {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const t0 = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / (SHOW_MS - 250));
      setPct(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const done = setTimeout(onDone, SHOW_MS);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(done);
      document.body.style.overflow = "";
    };
  }, [onDone]);

  return (
    <motion.div
      role="status"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[100] overflow-hidden bg-[#050a1c]"
      initial={{ y: 0 }}
      exit={{ y: "-100%", transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] } }}
    >
      {/* soft aurora glows + faint grid */}
      <div className="loader-glow pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.28),transparent_65%)]" />
      <div className="loader-glow pointer-events-none absolute -bottom-40 -right-20 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.3),transparent_65%)]" style={{ animationDelay: "1s" }} />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "linear-gradient(#7fb4ff 1px, transparent 1px), linear-gradient(90deg, #7fb4ff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <p className="loader-fade absolute inset-x-0 top-[12%] text-center text-[11px] font-semibold uppercase tracking-[0.5em] text-sky-200/60" style={{ animationDelay: "0.2s" }}>
        Portfolio
      </p>

      <div className="absolute inset-0 grid place-items-center px-4">
        <svg viewBox="0 0 900 220" className="w-full max-w-[880px]" aria-hidden="true">
          <defs>
            <linearGradient id="loaderGrad" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="50%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <text
            x="450"
            y="185"
            textAnchor="middle"
            className="loader-stroke font-condensed"
            fontFamily="Anton, Impact, sans-serif"
            fontSize="220"
            letterSpacing="6"
            stroke="url(#loaderGrad)"
            strokeWidth="2.2"
            fill="url(#loaderGrad)"
          >
            PRATEEK
          </text>
        </svg>
      </div>

      <p className="loader-fade absolute inset-x-0 bottom-[20%] text-center text-xs uppercase tracking-[0.3em] text-sky-100/60" style={{ animationDelay: "0.9s" }}>
        Full-Stack Developer — {contact.location.split(",")[0]}
      </p>

      <div className="absolute inset-x-0 bottom-8 mx-auto flex w-[min(320px,70vw)] items-center gap-4 text-sky-200/70">
        <span className="relative h-px flex-1 overflow-hidden bg-white/15">
          <span className="absolute inset-y-0 left-0 bg-gradient-to-r from-sky-400 to-indigo-400" style={{ width: `${pct}%` }} />
        </span>
        <span className="w-9 text-right font-mono text-xs tabular-nums">{pct}%</span>
      </div>
    </motion.div>
  );
};

export default Loader;
