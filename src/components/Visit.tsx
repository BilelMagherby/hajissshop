import { ArrowUpRight, Bean, Clock, Gift, Truck } from "lucide-react";
import bandImg from "@/assets/images/cold-coffee.jpg";
import { BRAND } from "@/data/menu";
import { useI18n } from "@/i18n";
import { Eyebrow } from "./bits";
import { Reveal } from "./Reveal";

const FEATURE_ICONS = [Truck, Clock, Bean, Gift];

export default function Visit() {
  const { t } = useI18n();
  return (
    <section id="visit" className="relative scroll-mt-24 overflow-hidden bg-cream-100 py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass-500/40 to-transparent" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-sage-300/25 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow>{t.visit.eyebrow}</Eyebrow>
            <h2 className="mt-5 font-display text-[2.7rem] font-medium leading-[1.03] tracking-[-0.025em] text-espresso-950 sm:text-[4rem]">
              {t.visit.titleA} <em className="gold-text font-semibold">{t.visit.titleEm}</em>
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-espresso-700/65">{t.visit.body}</p>
          </div>
          <a href="#menu" className="inline-flex h-13 items-center gap-2 rounded-full bg-espresso-900 px-7 py-4 text-sm font-extrabold text-brass-300 shadow-luxe transition-all duration-300 hover:bg-espresso-700 active:scale-95">
            {t.visit.browse}
            <ArrowUpRight size={17} strokeWidth={2.5} />
          </a>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.visit.features.map((feature, i) => {
            const Icon = FEATURE_ICONS[i] ?? Truck;
            return (
              <Reveal key={feature.title} delay={i * 0.08} className="h-full">
                <article className="group flex h-full flex-col rounded-[1.9rem] border border-espresso-900/[0.08] bg-paper p-7 transition-all duration-300 hover:-translate-y-2 hover:border-brass-400/45 hover:shadow-luxe">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-espresso-900 text-brass-300 shadow-[0_14px_30px_-14px_rgba(20,18,7,0.9)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon size={21} strokeWidth={1.9} />
                  </span>
                  <h3 className="mt-5 font-display text-[1.45rem] font-semibold leading-tight text-espresso-950">{feature.title}</h3>
                  <p className="mt-2 flex-1 text-[13px] leading-relaxed text-espresso-700/65">{feature.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Official Foodics order band */}
        <Reveal delay={0.1}>
          <div className="relative mt-12 overflow-hidden rounded-[2.4rem] bg-espresso-950 px-7 py-12 shadow-luxe sm:px-12 sm:py-14">
            <img src={bandImg} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-25" />
            <div className="absolute inset-0 bg-gradient-to-r from-espresso-950 via-espresso-950/92 to-espresso-950/45" />
            <div className="grain-layer pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay" />
            <div className="relative flex flex-col items-start justify-between gap-9 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <Eyebrow light>Foodics · Official Menu</Eyebrow>
                <h3 className="mt-4 font-display text-[2rem] font-medium leading-[1.1] text-cream-50 sm:text-[2.9rem]">{t.visit.orderFoodics}</h3>
                <p className="mt-3.5 max-w-md text-[14px] leading-relaxed text-cream-200/70" dir="ltr">{BRAND.orderingUrl.replace("https://", "")}</p>
                <p className="mt-3 max-w-md text-[13px] leading-relaxed text-cream-200/60">{t.visit.note}</p>
              </div>
              <div className="flex w-full max-w-sm flex-col gap-3">
                <a href={BRAND.orderingUrl} target="_blank" rel="noopener noreferrer"
                  className="group inline-flex items-center justify-between gap-3 rounded-full bg-brass-400 px-7 py-4 text-[14.5px] font-extrabold text-espresso-950 shadow-brass transition-all duration-300 hover:bg-brass-300 active:scale-[0.98]">
                  {t.visit.orderFoodics}
                  <ArrowUpRight size={18} strokeWidth={2.5} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                </a>
                <a href="#menu"
                  className="inline-flex items-center justify-between gap-3 rounded-full border border-cream-100/25 px-7 py-4 text-[14.5px] font-extrabold text-cream-50 transition-all duration-300 hover:border-cream-100/60 hover:bg-cream-50/10 active:scale-[0.98]">
                  {t.visit.browse}
                  <ArrowUpRight size={18} strokeWidth={2.5} className="rtl:rotate-180" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
