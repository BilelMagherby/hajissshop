import { motion } from "framer-motion";
import { ArrowUpRight, Check, Star } from "lucide-react";
import craftImg from "@/assets/images/hot-coffee.jpg";
import { BRAND } from "@/data/menu";
import { useI18n } from "@/i18n";
import { Eyebrow } from "./bits";
import { Reveal } from "./Reveal";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Spotlight() {
  const { t } = useI18n();
  return (
    <section id="spotlight" className="relative scroll-mt-24 overflow-hidden bg-espresso-950 py-20 text-cream-100 sm:py-28">
      <div className="grain-layer pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-8 top-1/2 hidden -translate-y-1/2 select-none font-ar-display text-[23rem] font-bold leading-none text-cream-50/[0.04] lg:block rtl:-left-8 rtl:right-auto">
        هاجس
      </span>
      <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-brass-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 right-1/4 h-96 w-96 rounded-full bg-sage-500/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative" y={42}>
          <div className="relative">
            <div className="absolute -left-5 -top-5 h-28 w-28 rounded-[2rem] border border-brass-400/30 sm:h-36 sm:w-36 rtl:-right-5 rtl:left-auto" />
            <div className="relative overflow-hidden rounded-[2.2rem] shadow-[0_50px_120px_-40px_rgba(0,0,0,0.9)]">
              <img src={craftImg} alt="Hajiss specialty coffee bar pouring latte art" loading="lazy" className="aspect-[4/5] w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/45 via-transparent to-transparent" />
            </div>
            <motion.div initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4, duration: 0.85, ease: EASE }}
              className="absolute -bottom-6 right-4 flex items-center gap-3.5 rounded-2xl border border-brass-400/25 bg-paper p-4 pr-6 text-espresso-950 shadow-luxe sm:-right-8">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-espresso-900">
                <Star size={22} className="fill-brass-400 text-brass-400" />
              </span>
              <span>
                <span className="block font-display text-2xl font-bold leading-none">{t.spotlight.rating}</span>
                <span className="mt-1 block text-[10px] font-extrabold uppercase tracking-[0.22em] text-espresso-600/70">{t.spotlight.ratingSub}</span>
              </span>
            </motion.div>
            <div className="absolute -left-3 bottom-12 hidden animate-float-y items-center gap-2.5 rounded-full bg-brass-400 py-2.5 pl-4 pr-5 text-espresso-950 shadow-brass sm:flex rtl:-right-3 rtl:left-auto">
              <span className="font-display text-lg font-bold leading-none">{t.spotlight.chip}</span>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <Eyebrow light>{t.spotlight.eyebrow}</Eyebrow>
            <h2 className="mt-5 font-display text-[2.7rem] font-medium leading-[1.02] tracking-[-0.025em] text-cream-50 sm:text-[4.3rem]">
              {t.spotlight.titleA}
              <br />
              <em className="gold-text font-semibold">{t.spotlight.titleEm}</em>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-xl text-[15px] leading-[1.9] text-cream-200/75">{t.spotlight.body}</p>
          </Reveal>
          <ul className="mt-8 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
            {t.spotlight.points.map((point, i) => (
              <Reveal key={point} delay={0.16 + i * 0.08}>
                <li className="flex items-start gap-3 text-[13.5px] font-semibold leading-snug text-cream-100/85">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brass-400/15 text-brass-300 ring-1 ring-brass-400/40">
                    <Check size={13} strokeWidth={3.2} />
                  </span>
                  {point}
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.32}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href={BRAND.orderingUrl} target="_blank" rel="noopener noreferrer"
                className="group inline-flex h-14 items-center gap-3 rounded-full bg-brass-400 px-8 text-[15px] font-extrabold text-espresso-950 shadow-brass transition-all duration-300 hover:bg-brass-300 active:scale-[0.97]">
                {t.spotlight.cta}
                <ArrowUpRight size={18} strokeWidth={2.6} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
              </a>
              <a href="#menu" className="inline-flex h-14 items-center rounded-full border border-cream-100/25 px-8 text-[15px] font-bold text-cream-50 transition-all duration-300 hover:border-cream-100/60 hover:bg-cream-50/10">
                {t.spotlight.fullMenu}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
