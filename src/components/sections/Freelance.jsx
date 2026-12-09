import { FaWhatsapp } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import { motion } from "framer-motion";
import { projects, services, whatsappLink } from "../../data/site";
import { ProjectLink, Reveal, ServiceIcon, SiteMock } from "../ui";

const clientTitles = ["Royal Infra", "Wander Realtors", "VB Construction", "Unix Aquatech"];
const clients = clientTitles.map((t) => projects.find((p) => p.title === t)).filter(Boolean);

// Numbered showcase of work delivered to clients: Client 01, Client 02 …
const ClientShowcase = () => (
  <div className="mt-16">
    <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <span className="eyebrow">Delivered for clients</span>
        <h3 className="mt-3 font-condensed text-5xl font-normal uppercase leading-none sm:text-6xl">
          Client work <span className="text-accent">({String(clients.length).padStart(2, "0")})</span>
        </h3>
      </div>
      <p className="max-w-sm text-sm text-muted-400">Live websites built end to end for real businesses.</p>
    </Reveal>

    <div className="grid gap-6 md:grid-cols-2">
      {clients.map((p, i) => (
        <Reveal key={p.title} delay={(i % 2) * 0.1}>
          <motion.article
            whileHover={{ y: -8 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="card group relative overflow-hidden p-4 sm:p-5"
          >
            <div
              className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full opacity-25 blur-3xl transition-opacity duration-500 group-hover:opacity-50"
              style={{ background: p.color }}
            />
            <div className="relative flex items-end justify-between gap-3">
              <span className="font-condensed text-6xl uppercase leading-[0.85] text-fg transition-colors duration-300 group-hover:text-accent sm:text-7xl">
                Client {String(i + 1).padStart(2, "0")}
              </span>
              <span className="mb-1 font-mono text-[11px] text-muted-500">{i + 1}/{clients.length}</span>
            </div>
            <div className="relative mt-4 overflow-hidden rounded-2xl transition-transform duration-500 group-hover:scale-[1.02]">
              <SiteMock project={p} compact />
            </div>
            <div className="relative mt-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-display text-lg font-bold text-fg">{p.title}</p>
                <p className="text-sm text-muted-400">{p.subtitle}</p>
              </div>
              <ProjectLink link={p.link} className="text-sm" />
            </div>
          </motion.article>
        </Reveal>
      ))}
    </div>
  </div>
);

// Compact "I also build websites for clients" section.
const Freelance = () => (
  <section id="freelance" className="py-24">
    <div className="container-x">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-accent/25 bg-gradient-to-br from-accent/[0.10] via-ink-850 to-ink-850 p-7 sm:p-10 md:p-12">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <span className="eyebrow">Freelance</span>
              <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">Need a website for your business?</h2>
              <p className="mt-4 leading-relaxed text-muted-400">
                Alongside my full-time work, I build websites and web apps for clients — designed around your requirements,
                built end to end and deployed live. Royal Infra, Wander Realtors, VB Construction and Unix Aquatech are a few I&apos;ve delivered.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#contact" className="btn-primary group">
                  Discuss your project <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                </a>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  <FaWhatsapp className="text-[#25D366]" /> WhatsApp
                </a>
              </div>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              {services.map((s) => (
                <li key={s.title} className="flex items-start gap-3 rounded-2xl border border-fg/[0.07] bg-ink-900/60 p-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                    <ServiceIcon name={s.icon} />
                  </span>
                  <span>
                    <span className="block font-semibold text-fg">{s.title}</span>
                    <span className="mt-0.5 block text-sm leading-snug text-muted-500">{s.short}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>

      <ClientShowcase />
    </div>
  </section>
);

export default Freelance;
