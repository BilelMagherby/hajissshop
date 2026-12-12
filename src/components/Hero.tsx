import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Coffee } from "lucide-react";
import heroImg from "@/assets/images/hero.jpg";
import { BRAND } from "@/data/menu";
import { useI18n } from "@/i18n";

const EASE = [0.22, 1, 0.36, 1] as const;
const lineReveal = {
  hidden: { y: "115%" },
  show: (i: number) => ({ y: "0%", transition: { duration: 1.05, ease: EASE, delay: 0.35 + i * 0.13 } }),
};

export default function Hero() {
  const ref = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();
  const { t } = useI18n();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "14%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "38%"]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section ref={ref} id="top" className="relative flex min-h-[100svh] items-end overflow-hidden bg-espresso-950">
      <motion.div style={{ y: imageY }} className="absolute inset-0 will-change-transform">
        <motion.img
          src={heroImg}
          alt="Hajiss Café specialty coffee and fresh bakes"
          initial={{ scale: 1.18, opacity: 0.6 }}
          animate={{ scale: 1.06, opacity: 1 }}
          transition={{ duration: 2.4, ease: EASE }}
          className="h-[112%] w-full object-cover"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-r from-espresso-950/96 via-espresso-950/72 to-espresso-950/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-espresso-950 via-espresso-950/25 to-espresso-950/55" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_30%,rgba(205,168,106,0.16),transparent_55%)]" />
      <div className="grain-layer pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay" />

      {/* Rotating badge */}
      <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.5, duration: 1, ease: EASE }}
        className="absolute right-10 top-1/2 z-10 hidden -translate-y-1/2 xl:block">
        <div className="relative grid h-40 w-40 place-items-center">
          <svg viewBox="0 0 200 200" className="animate-spin-slow absolute inset-0 h-full w-full">
            <defs><path id="badge-circle" d="M 100,100 m -78,0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0" /></defs>
            <text className="fill-brass-300/90 text-[12.5px] font-bold uppercase" style={{ letterSpacing: "0.34em" }}>
              <textPath href="#badge-circle">Specialty Coffee · Hajiss · Riyadh ·</textPath>
            </text>
          </svg>
          <span className="grid h-16 w-16 place-items-center rounded-full border border-brass-400/40 bg-espresso-950/40 backdrop-blur-sm">
            <Coffee className="h-7 w-7 text-brass-300" strokeWidth={1.5} />
          </span>
        </div>
      </motion.div>

      <motion.div style={{ y: contentY, opacity: fade }} className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-24 pt-36 sm:px-8 sm:pb-28 sm:pt-40">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.9, ease: EASE }}
          className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="h-px w-12 bg-brass-400" />
          <p className="text-[11px] font-extrabold uppercase tracking-[0.42em] text-brass-300 sm:text-xs">{t.hero.eyebrow}</p>
          <span lang="ar" dir="rtl" className="font-ar-display text-base font-bold text-cream-200/80">{t.hero.eyebrowAr}</span>
        </motion.div>

        <h1 className="max-w-4xl font-display text-[clamp(3rem,9.2vw,7.2rem)] font-light leading-[0.95] tracking-[-0.025em] text-cream-50">
          <span className="block overflow-hidden pb-1">
            <motion.span custom={0} variants={lineReveal} initial="hidden" animate="show" className="block">{t.hero.titleA}</motion.span>
          </span>
          <span className="block overflow-hidden pb-2">
            <motion.span custom={1} variants={lineReveal} initial="hidden" animate="show" className="gold-text block font-medium italic">{t.hero.titleEm}</motion.span>
          </span>
        </h1>

        <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.95, duration: 0.9, ease: EASE }}
          className="mt-6 max-w-xl text-balance text-[15px] leading-relaxed text-cream-200/82 sm:text-lg">{t.hero.sub}</motion.p>

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.12, duration: 0.9, ease: EASE }}
          className="mt-9 flex flex-wrap items-center gap-3.5">
          <a href="#menu"
            className="group inline-flex h-14 items-center gap-3 rounded-full bg-brass-400 px-8 text-[15px] font-extrabold text-espresso-950 shadow-brass transition-all duration-300 hover:bg-brass-300 hover:shadow-[0_22px_50px_-14px_rgba(205,168,106,0.75)] active:scale-[0.97]">
            {t.hero.ctaMenu}
            <ArrowRight size={18} strokeWidth={2.6} className="transition-transform duration-300 group-hover:translate-x-1.5 rtl:rotate-180 rtl:group-hover:-translate-x-1.5" />
          </a>
          <a href={BRAND.orderingUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex h-14 items-center gap-2.5 rounded-full border border-cream-100/30 bg-cream-50/[0.04] px-8 text-[15px] font-bold text-cream-50 backdrop-blur-sm transition-all duration-300 hover:border-cream-100/70 hover:bg-cream-50/10 active:scale-[0.97]">
            {t.hero.ctaVisit}
            <ArrowRight size={17} className="text-brass-300 rtl:rotate-180" />
          </a>
        </motion.div>

        <motion.dl initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 0.9, ease: EASE }}
          className="mt-14 grid grid-cols-2 gap-x-6 gap-y-7 sm:mt-16 sm:flex sm:flex-wrap sm:gap-x-12 sm:gap-y-6">
          {t.hero.stats.map((stat, i) => (
            <div key={stat.label} className={i > 0 ? "sm:border-s sm:border-cream-100/15 sm:ps-10 lg:ps-12" : ""}>
              <dt className="font-display text-2xl font-semibold text-cream-50 sm:text-[1.75rem]">{stat.value}</dt>
              <dd className="mt-1 text-[10.5px] font-bold uppercase tracking-[0.24em] text-cream-200/55">{stat.label}</dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      <motion.a href="#menu" aria-label={t.hero.scroll} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2.5 text-cream-200/60 transition-colors hover:text-brass-300 md:flex rtl:translate-x-1/2">
        <span className="text-[9px] font-extrabold uppercase tracking-[0.45em]">{t.hero.scroll}</span>
        <span className="relative flex h-9 w-5 justify-center rounded-full border border-cream-100/30 pt-1.5">
          <motion.span animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }} className="h-1.5 w-1 rounded-full bg-brass-300" />
        </span>
      </motion.a>
    </section>
  );
}
