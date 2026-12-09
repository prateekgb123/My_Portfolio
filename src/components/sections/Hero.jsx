import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SimpleIconsLeetcode } from "../icons";
import { INTRO_DELAY, reducedMotion } from "../Loader";
import { contact, stats, techMarquee } from "../../data/site";

const ease = [0.22, 1, 0.36, 1];

// soft cumulus clouds drawn with blurred white blobs
const Cloud = ({ className = "" }) => (
  <div className={`pointer-events-none absolute ${className}`}>
    <div className="relative h-24 w-72">
      <span className="absolute bottom-0 left-0 h-14 w-full rounded-full bg-white/80 blur-xl" />
      <span className="absolute bottom-4 left-10 h-20 w-28 rounded-full bg-white/80 blur-xl" />
      <span className="absolute bottom-3 left-32 h-24 w-32 rounded-full bg-white/70 blur-xl" />
    </div>
  </div>
);

/* One word of the headline: every letter flips up out of a mask (staggered), then keeps gently bobbing in a wave. */
const Word = ({ text, start = 0, shimmer = false }) => (
  <span className="inline-flex overflow-hidden pb-[0.08em] pt-[0.02em]" style={{ perspective: 600 }}>
    {text.split("").map((ch, i) => (
      <motion.span
        key={i}
        className="inline-block origin-bottom"
        initial={{ y: "115%", rotateX: -80, opacity: 0 }}
        animate={{ y: 0, rotateX: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 110, damping: 13, delay: INTRO_DELAY + start + i * 0.07 }}
      >
        <span
          className={`letter-bob inline-block ${shimmer ? "letter-shimmer" : "text-white"}`}
          style={{ animationDelay: `${(INTRO_DELAY + start + i * 0.07 + 0.9).toFixed(2)}s${shimmer ? `, ${(-i * 0.35).toFixed(2)}s` : ""}` }}
        >
          {ch === " " ? " " : ch}
        </span>
      </motion.span>
    ))}
  </span>
);

/* hand-drawn underline that draws itself under the name, plus a twinkling spark */
const NameUnderline = () => (
  <svg viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute -bottom-[0.02em] left-0 h-[0.14em] w-full overflow-visible">
    <motion.path
      d="M4 14 C 60 2, 110 22, 170 12 S 290 4, 396 12"
      fill="none"
      stroke="white"
      strokeWidth="7"
      strokeLinecap="round"
      vectorEffect="non-scaling-stroke"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 0.9 }}
      transition={{ duration: 0.9, delay: INTRO_DELAY + 1.15, ease: "easeInOut" }}
    />
  </svg>
);

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: INTRO_DELAY + delay, ease },
});

/* Big outlined watermarks + a spinning text badge that fill the empty sky around the headline. */
const Watermarks = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[calc(100%-110px)] select-none overflow-hidden">
    {/* dotted texture */}
    <div
      className="absolute inset-0 opacity-40"
      style={{
        backgroundImage: "radial-gradient(rgba(255,255,255,0.55) 1.2px, transparent 1.4px)",
        backgroundSize: "34px 34px",
        maskImage: "linear-gradient(to bottom, black 0%, black 55%, transparent 100%)",
      }}
    />
    <span className="outline-text wm-float absolute -right-6 top-[10%] hidden font-hero text-[17rem] font-black leading-none md:block" style={{ "--r": "8deg" }}>
      {"</>"}
    </span>
    <span className="outline-text absolute -left-6 top-[46%] font-hero text-[7rem] font-black leading-none sm:text-[12rem] lg:text-[15rem]">
      MERN
    </span>
    <span className="outline-text wm-float absolute bottom-[4%] right-[8%] font-hero text-[5rem] font-black leading-none sm:text-[9rem]" style={{ "--r": "-4deg" }}>
      AI
    </span>
  </div>
);

/* Spinning text badge — sits in the headline grid, top-right. */
const SpinBadge = () => (
  <div aria-hidden="true" className="relative hidden h-[clamp(7rem,15vh,11rem)] w-[clamp(7rem,15vh,11rem)] lg:block">
    <svg viewBox="0 0 200 200" className="spin-slow h-full w-full">
      <defs>
        <path id="badgeCircle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
      </defs>
      <text fill="rgba(255,255,255,0.9)" fontSize="14" fontWeight="700" fontFamily="Unbounded, sans-serif">
        <textPath href="#badgeCircle" textLength="486" lengthAdjust="spacing">FULL-STACK • MERN • AI • FREELANCE •</textPath>
      </text>
    </svg>
    <span className="absolute inset-0 grid place-items-center font-hero text-3xl font-black text-white">✦</span>
  </div>
);

/* Falling tech tokens drawn on a canvas behind the headline, filling the empty sky around the big type. */
const TOKENS = ["</>", "{ }", "React", "Node.js", "MongoDB", "API", "npm run dev", "const", "async", "AI", "Express", "git push", "=>", "JWT", "RAG", "Tailwind", "SELECT *", "fetch()", "useState", "200 OK", "deploy", "FastAPI", "01", "10"];

const CodeRain = () => {
  const ref = useRef(null);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, raf = 0, visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let parts = [];
    let avoid = null;

    const make = (initial) => {
      const size = 11 + Math.random() * 13;
      return {
        t: TOKENS[(Math.random() * TOKENS.length) | 0],
        x: Math.random() * w,
        y: initial ? Math.random() * h : -30 - Math.random() * 120,
        v: 0.35 + Math.random() * 1.1 + size / 40,
        size,
        a: 0.18 + Math.random() * 0.4,
        sway: Math.random() * Math.PI * 2,
        glow: Math.random() < 0.18,
      };
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      const el = document.querySelector("[data-norain]");
      if (el) { const q = el.getBoundingClientRect(); avoid = { l: q.left - r.left - 16, r: q.right - r.left + 16, t: q.top - r.top - 12, b: q.bottom - r.top + 12 }; }
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(46, Math.max(16, w / 30)));
      parts = Array.from({ length: n }, () => make(true));
    };

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.y += p.v;
        p.sway += 0.012;
        const x = p.x + Math.sin(p.sway) * 8;
        // fade in at the top and out near the bottom of the sky
        const edge = Math.min(1, p.y / 80, (h - p.y) / 120);
        if (edge <= 0) { Object.assign(p, make(false)); continue; }
        const hidden = avoid && x > avoid.l && x < avoid.r && p.y > avoid.t && p.y < avoid.b;
        ctx.globalAlpha = p.a * Math.max(0, edge) * (hidden ? 0.08 : 1);
        ctx.font = `600 ${p.size}px "JetBrains Mono", ui-monospace, Menlo, Consolas, monospace`;
        ctx.fillStyle = "#ffffff";
        if (p.glow) { ctx.shadowColor = "rgba(255,255,255,0.9)"; ctx.shadowBlur = 12; } else ctx.shadowBlur = 0;
        ctx.fillText(p.t, x, p.y);
      }
      ctx.globalAlpha = 1;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[calc(100%-110px)] w-full" />;
};

/* ---------- 3D ring of "about me" cards (projects are showcased further down) ---------- */
const aboutCards = [
  { label: "Role", title: "Full-Stack Developer", note: "MERN & AI", color: "#2F6FED", to: "#1D4FC0" },
  { label: "Now", title: "Octopus Estates", note: "Full Stack Web Development Intern", color: "#38BDF8", to: "#0369A1" },
  { label: "Education", title: "CMR Institute of Technology", note: "B.E. Information Science", color: "#818CF8", to: "#4338CA" },
  { label: "Stack", title: "React · Node · MongoDB", note: "Plus FastAPI, LangChain & Gemini", color: "#A78BFA", to: "#6D28D9" },
  { label: "Delivered", title: "10 Live Projects", note: "Real sites & apps you can visit", color: "#FB7185", to: "#BE123C" },
  { label: "Based in", title: "Bengaluru, India", note: "Working with clients everywhere", color: "#2DD4BF", to: "#0F766E" },
  { label: "Experience", title: "3 Industry Internships", note: "Cognizant · Edutainer · CODTECH", color: "#FBBF24", to: "#D97706" },
  { label: "Freelance", title: "Websites for Clients", note: "Business sites, stores & web apps", color: "#F472B6", to: "#BE185D" },
  { label: "Problem solving", title: "LeetCode & DSA", note: "Java · Python · C", color: "#34D399", to: "#047857" },
];
const CARD_W = 320;
const CARD_H = 190;
const radius = Math.round(CARD_W / 2 / Math.tan(Math.PI / aboutCards.length)) + 30;

const AboutRing = () => {
  return (
    <motion.div
      aria-hidden="true"
      className="ring-wrap pointer-events-none select-none relative mx-auto mb-20 mt-10 h-[300px] w-full overflow-visible sm:h-[340px]"
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.1, delay: INTRO_DELAY + 0.5, ease }}
      style={{ perspective: 2400 }}
    >
      <div
        className="absolute left-1/2 top-1/2 h-0 w-0 scale-[0.8] sm:scale-100"
        style={{ transformStyle: "preserve-3d", transform: "translate(-50%,-50%) rotateX(-7deg)" }}
      >
        <div style={{ transformStyle: "preserve-3d" }}>
          <div className="ring-spin">
            {aboutCards.map((c, i) => (
              <div
                key={i}
                className="ring-card absolute left-0 top-0"
                style={{
                  width: CARD_W,
                  height: CARD_H,
                  marginLeft: -CARD_W / 2,
                  marginTop: -CARD_H / 2,
                  transform: `rotateY(${(360 / aboutCards.length) * i}deg) translateZ(${radius}px)`,
                }}
              >
                  <div
                    className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/40 p-5 text-white shadow-[0_18px_40px_-14px_rgba(13,40,100,0.55)]"
                    style={{ background: `linear-gradient(145deg, ${c.color} 0%, ${c.to} 100%)` }}
                  >
                    <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80">
                      <span>{c.label}</span>
                      <span className="h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_10px_2px_rgba(255,255,255,0.8)]" />
                    </div>
                    <div>
                      <p className="font-condensed text-[2.3rem] uppercase leading-[0.98] text-white">{c.title}</p>
                      <p className="mt-2 text-[11px] leading-snug text-white/85">{c.note}</p>
                    </div>
                  </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Hero = () => (
  <section className="relative -mt-[76px] overflow-hidden pt-[76px]">
    {/* sky backdrop, extends up behind the floating header */}
    <div className="pointer-events-none absolute inset-x-0 top-0 h-[calc(100%-110px)] bg-sky" />
    <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-white/20 blur-[120px]" />
    {/* the clouds that would sit behind the text are desktop-only, so the copy stays readable on phones */}
    <Cloud className="hidden left-[-4%] top-[18%] scale-110 animate-drift opacity-90 lg:block" />
    <Cloud className="right-[2%] top-[6%] scale-75 animate-drift-slow opacity-80" />
    <Cloud className="hidden left-[30%] top-[58%] scale-150 animate-drift-slow opacity-70 lg:block" />
    <Cloud className="right-[-6%] top-[52%] scale-125 animate-drift opacity-80" />
    <Watermarks />
    <CodeRain />

    <div className="on-sky container-x relative flex !max-w-[1560px] flex-col pb-4 pt-6 md:pt-10 lg:min-h-[calc(100svh-76px)] lg:justify-center">
      <motion.span
        {...fadeUp(0)}
        className="inline-flex w-fit items-center gap-2.5 rounded-full border border-white/40 bg-white/15 py-1.5 pl-2 pr-4 text-sm text-white backdrop-blur-md"
      >
        <span className="h-2 w-2 animate-pulse-dot rounded-full bg-white" />
        Open to opportunities &amp; freelance work
      </motion.span>

      {/* headline + intro share one grid so there are no dead gaps:
          "HEY, I'M" top-left, badge top-right, intro text bottom-left, "PRATEEK" bottom-right */}
      <div className="mt-5 grid gap-x-8 gap-y-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-y-8">
        <h1 className="flex flex-wrap items-end gap-x-[0.28em] font-hero text-[clamp(2.3rem,min(9.4vw,15.5vh),8.8rem)] font-black uppercase leading-[1.04] tracking-[-0.04em] lg:col-span-2 lg:col-start-1 lg:row-start-1 lg:whitespace-nowrap lg:text-[clamp(2.3rem,min(6.9vw,15.5vh),8rem)]">
          <Word text="Hey, I'm" />
          <span className="relative inline-block">
            <Word text="Prateek" start={0.45} shimmer />
            <NameUnderline />
            <motion.span
              aria-hidden="true"
              className="absolute -right-[0.35em] -top-[0.05em] text-[0.34em] text-white"
              initial={{ scale: 0, rotate: -90, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: "spring", delay: INTRO_DELAY + 1.6 }}
            >
              <span className="inline-block animate-spin" style={{ animationDuration: "8s" }}>✦</span>
            </motion.span>
          </span>
        </h1>

        <div className="lg:col-start-2 lg:row-start-2 lg:self-end lg:justify-self-end">
          <SpinBadge />
        </div>

        <div data-norain className="lg:col-start-1 lg:row-start-2 lg:max-w-[38rem] lg:pb-3">
          <motion.p {...fadeUp(0.55)} className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white/80">
            ({stats[1].value} live websites &amp; apps) · Full-Stack · MERN &amp; AI
          </motion.p>
          <motion.p {...fadeUp(0.65)} className="mt-3 text-base leading-relaxed text-muted-400 sm:text-lg">
            Full Stack Web Development Intern at <span className="font-semibold text-white">Octopus Estates</span> and Information Science graduate from CMR
            Institute of Technology, {contact.location.split(",")[0]}. I build responsive web apps, backend services and
            AI-powered products — and take on freelance website projects too.
          </motion.p>

          <motion.div {...fadeUp(0.75)} className="mt-6 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary group px-5 sm:px-6">
              View projects
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </a>
            <a href={contact.cv} target="_blank" rel="noopener noreferrer" className="btn-ghost px-5 sm:px-6">
              <FiDownload /> Download CV
            </a>
            <div className="flex gap-2">
              {[
                { href: contact.github, icon: <FaGithub />, label: "GitHub" },
                { href: contact.linkedin, icon: <FaLinkedin />, label: "LinkedIn" },
                { href: contact.leetcode, icon: <SimpleIconsLeetcode width={17} height={17} />, label: "LeetCode" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/40 bg-white/15 text-lg text-white backdrop-blur-md transition hover:bg-white hover:text-accent"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <AboutRing />
    </div>

    {/* stats */}
    <div className="container-x relative !max-w-[1560px]">
      <div className="glass grid grid-cols-2 overflow-hidden rounded-3xl md:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`p-6 md:p-8 ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b md:border-b-0" : ""} ${
              i === 1 ? "md:border-r" : ""
            } border-fg/[0.07]`}
          >
            <p className="font-display text-3xl font-bold text-fg md:text-4xl">{s.value}</p>
            <p className="mt-1 text-sm text-muted-400">{s.label}</p>
          </div>
        ))}
      </div>
    </div>

    {/* tech marquee */}
    <div className="mt-16 border-y border-accent/10 bg-white/50 py-5 backdrop-blur-md">
      <div className="mask-fade-x overflow-hidden">
        <div className="flex w-max animate-marquee gap-10">
          {[...techMarquee, ...techMarquee].map((t, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-lg font-semibold text-muted-500">
              {t}
              <span className="text-accent/60">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
