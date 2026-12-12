import { motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { getFoodicsProductUrl, type MenuItem } from "@/data/menu";
import { useApp } from "@/store";
import { useI18n } from "@/i18n";
import { productVisual } from "@/data/cutouts";
import { CategoryGlyph, TagBadge } from "./bits";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function MenuRow({ item, index = 0 }: { item: MenuItem; index?: number }) {
  const { add, notify } = useApp();
  const { lang, t } = useI18n();
  const name = item.name[lang];
  const secondary = item.name[lang === "ar" ? "en" : "ar"];
  const visual = productVisual(item.id, item.image);
  const productUrl = getFoodicsProductUrl(item);

  const openOnFoodics = () => {
    window.open(productUrl, "_blank", "noopener,noreferrer");
  };

  const quickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (item.inquiry) {
      openOnFoodics();
      return;
    }
    add(item.id, 1);
    notify(t.row.added(name));
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.6, delay: Math.min((index % 8) * 0.05, 0.28), ease: EASE }}
      className="group relative flex cursor-pointer gap-3.5 rounded-[1.35rem] border border-transparent p-3 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-brass-400/35 hover:bg-white hover:shadow-card focus-within:-translate-y-0.5 sm:gap-4 sm:p-4"
    >
      <a
        href={productUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${name}, ${item.inquiry ? t.menu.priceOnRequest : `${item.price} SAR`}`}
        className="absolute inset-0 z-10 rounded-[1.35rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass-500/70"
      />
      {/* Floating product cutout on a soft cream tile */}
      <div className="relative h-[76px] w-[76px] shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-cream-50 via-cream-100 to-cream-200/80 ring-1 ring-inset ring-brass-400/25 sm:h-[92px] sm:w-[92px]">
        {visual ? (
          <img
            src={visual}
            alt={name}
            loading="lazy"
            decoding="async"
            style={{ filter: "drop-shadow(0 14px 12px rgba(58,36,24,0.26))" }}
            className="absolute inset-0 h-full w-full object-contain p-1.5 transition-transform duration-[900ms] ease-out group-hover:scale-108"
          />
        ) : (
          <CategoryGlyph id={item.category} className="absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 text-caramel-600/25 sm:h-10 sm:w-10" />
        )}
      </div>

      {/* Body */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-baseline gap-2.5">
          <h3 className="min-w-0 font-display text-[1.12rem] font-semibold leading-snug text-espresso-900 transition-colors duration-300 group-hover:text-espresso-950 sm:text-[1.28rem]">
            {name}
          </h3>
          <span aria-hidden="true" className="mb-[5px] hidden min-w-6 flex-1 border-b-[2px] border-dotted border-espresso-700/25 sm:block" />
          {item.inquiry ? (
            <span className="shrink-0 whitespace-nowrap rounded-full bg-sage-100 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-sage-700 ring-1 ring-sage-400/50">
              {t.menu.priceOnRequest}
            </span>
          ) : (
            <p className="shrink-0 whitespace-nowrap font-display text-[1.18rem] font-bold leading-none text-caramel-600 sm:text-[1.32rem]">
              <span className="mr-1 align-middle font-body text-[9px] font-extrabold uppercase tracking-[0.14em] text-espresso-600/55">SAR</span>
              {item.price}
            </p>
          )}
        </div>

        <p
          lang={lang === "ar" ? "en" : "ar"}
          dir={lang === "ar" ? "ltr" : "rtl"}
          className="mt-0.5 self-start text-[12.5px] font-semibold leading-tight text-caramel-600/80"
        >
          {secondary}
        </p>

        <p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-espresso-700/65 sm:text-[13.5px]">
          {item.description[lang]}
        </p>

        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <div className="flex min-w-0 flex-wrap items-center gap-1.5">
            {item.tags?.map((tag) => <TagBadge key={tag} tag={tag} />)}
            {typeof item.kcal === "number" && (
              <span className="text-[10px] font-bold uppercase tracking-wider text-espresso-600/45">{item.kcal} kcal</span>
            )}
          </div>

          <button
            type="button"
            onClick={quickAdd}
            aria-label={item.inquiry ? t.menu.orderOnFoodics : t.row.add(name)}
            className="relative z-20 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-espresso-900/15 bg-cream-50 text-espresso-900 transition-all duration-300 hover:border-espresso-900 hover:bg-espresso-900 hover:text-brass-300 hover:shadow-[0_10px_22px_-8px_rgba(20,18,7,0.8)] active:scale-90"
          >
            {item.inquiry ? <ArrowUpRight size={16} strokeWidth={2.6} /> : <Plus size={16} strokeWidth={2.6} />}
          </button>
        </div>
      </div>

      <span className="pointer-events-none absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-brass-500/60 to-transparent transition-transform duration-500 group-hover:scale-x-100 rtl:origin-right" />
    </motion.article>
  );
}
