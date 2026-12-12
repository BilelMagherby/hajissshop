import { Bean, Coffee, Cookie, Croissant, Quote } from "lucide-react";
import interiorImg from "@/assets/images/cafe-interior.jpg";
import { useI18n } from "@/i18n";
import { Eyebrow } from "./bits";
import { Reveal } from "./Reveal";

const VALUE_ICONS = [Coffee, CupSodaIcon, Cookie, Bean];
function CupSodaIcon(props: React.ComponentProps<typeof Coffee>) {
  return <Croissant {...props} />;
}

export default function Story() {
  const { t } = useI18n();
  return (
    <section id="story" className="relative scroll-mt-24 overflow-hidden bg-paper py-20 sm:py-28">
      <div className="pointer-events-none absolute -right-40 top-24 h-96 w-96 rounded-full bg-brass-300/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow className="justify-center">{t.story.eyebrow}</Eyebrow>
          <h2 className="mt-5 font-display text-[2.55rem] font-medium leading-[1.06] tracking-[-0.025em] text-espresso-950 sm:text-[3.7rem]">
            {t.story.titleA} <em className="gold-text font-semibold">{t.story.titleEm}</em>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-balance text-[15px] leading-relaxed text-espresso-700/65">{t.story.body}</p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7" y={38}>
            <div className="group relative h-[380px] overflow-hidden rounded-[2.2rem] shadow-luxe sm:h-[580px]">
              <img src={interiorImg} alt={t.story.interiorAlt} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/75 via-espresso-950/5 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.4em] text-brass-300">Hajiss Café · Riyadh</p>
                <p className="mt-2.5 max-w-md font-display text-[1.45rem] font-medium leading-snug text-cream-50 sm:text-[1.8rem]">{t.story.values[0].text}</p>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <Reveal delay={0.1}>
              <figure className="relative overflow-hidden rounded-[2rem] bg-espresso-950 p-8 text-cream-100 shadow-luxe sm:p-9">
                <div className="grain-layer pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay" />
                <Quote className="absolute right-7 top-7 h-10 w-10 text-brass-400/25 rtl:left-7 rtl:right-auto" />
                <blockquote className="relative font-display text-[1.32rem] font-light italic leading-[1.55] text-cream-50/95 sm:text-[1.55rem]">{t.story.quote}</blockquote>
                <figcaption className="relative mt-6 flex items-center gap-3.5">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-brass-400/15 font-ar-display text-xl font-bold text-brass-300 ring-1 ring-brass-400/40">ه</span>
                  <span>
                    <span className="block text-sm font-extrabold text-cream-50">{t.story.quoteAuthor}</span>
                    <span className="mt-0.5 block text-[10.5px] font-bold uppercase tracking-[0.22em] text-cream-200/50">{t.story.quoteRole}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {t.story.values.map((value, i) => {
                const Icon = VALUE_ICONS[i] ?? Coffee;
                return (
                  <Reveal key={value.title} delay={0.12 + i * 0.08}>
                    <div className="group h-full rounded-[1.6rem] border border-espresso-900/[0.08] bg-white/80 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-brass-400/40 hover:bg-white hover:shadow-card">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-cream-100 to-cream-200 text-caramel-600 ring-1 ring-brass-400/25 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                        <Icon size={22} strokeWidth={1.8} />
                      </span>
                      <h3 className="mt-4 font-display text-[1.22rem] font-semibold leading-tight text-espresso-950">{value.title}</h3>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-espresso-700/62">{value.text}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>

        <Reveal delay={0.15}>
          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] border border-espresso-900/10 bg-espresso-900/10 shadow-card lg:grid-cols-4">
            {t.story.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-2 bg-paper px-6 py-9 text-center transition-colors duration-300 hover:bg-cream-50">
                <dd className="order-1 font-display text-4xl font-semibold sm:text-5xl"><span className="gold-text">{stat.value}</span></dd>
                <dt className="order-2 text-[10.5px] font-extrabold uppercase tracking-[0.28em] text-espresso-600/55">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
