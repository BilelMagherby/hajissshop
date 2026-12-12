import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { BRAND, getCategory, getFoodicsProductUrl } from "@/data/menu";
import { productVisual } from "@/data/cutouts";
import { useApp } from "@/store";
import { useI18n } from "@/i18n";
import { CategoryGlyph, TagBadge } from "./bits";

function MetaPill({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-cream-100 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-espresso-700/75 ring-1 ring-inset ring-brass-400/25">
      {label}
    </span>
  );
}

export default function ItemModal() {
  const { activeItem, closeItem, add, notify, setCartOpen } = useApp();
  const { lang, t } = useI18n();
  const [qty, setQty] = useState(1);
  const [imgBad, setImgBad] = useState(false);

  useEffect(() => { setQty(1); setImgBad(false); }, [activeItem?.id]);

  const item = activeItem;
  const category = item ? getCategory(item.category) : null;
  const name = item?.name[lang] ?? "";

  const addToTray = () => {
    if (!item || item.inquiry) { window.open(item ? getFoodicsProductUrl(item) : BRAND.orderingUrl, "_blank", "noopener,noreferrer"); return; }
    add(item.id, qty);
    notify(t.row.added(name));
    closeItem();
  };
  const addAndView = () => {
    if (!item || item.inquiry) { window.open(item ? getFoodicsProductUrl(item) : BRAND.orderingUrl, "_blank", "noopener,noreferrer"); return; }
    add(item.id, qty);
    closeItem();
    setCartOpen(true);
  };

  return (
    <AnimatePresence>
      {item && category && (
        <motion.div key="item-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.32 }}
          className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={name}>
          <div className="absolute inset-0 bg-espresso-950/70 backdrop-blur-md" onClick={closeItem} />
          <motion.div
            initial={{ opacity: 0, y: 70, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 46, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="relative grid max-h-[93svh] w-full max-w-3xl grid-rows-[auto_minmax(0,1fr)] overflow-hidden rounded-t-[2rem] bg-paper shadow-[0_50px_120px_-30px_rgba(0,0,0,0.8)] sm:grid-cols-[0.92fr_1.08fr] sm:grid-rows-1 sm:rounded-[2rem]">
            <button type="button" onClick={closeItem} aria-label={t.modal.close}
              className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full bg-espresso-950/45 text-cream-50 backdrop-blur-md transition-all duration-300 hover:rotate-90 hover:bg-espresso-950/80 rtl:right-auto rtl:left-4">
              <X size={18} strokeWidth={2.4} />
            </button>

            {/* Visual — floating product cutout */}
            <div className="relative h-44 shrink-0 overflow-hidden bg-[radial-gradient(120%_100%_at_50%_20%,#f7f2e8_0%,#e9e1d0_60%,#dfd4bd_100%)] sm:h-full sm:min-h-[560px]">
              {productVisual(item.id, item.image) && !imgBad ? (
                <div className="absolute inset-0 grid place-items-center p-6">
                  <img
                    src={productVisual(item.id, item.image)}
                    alt={name}
                    onError={() => setImgBad(true)}
                    style={{ filter: "drop-shadow(0 40px 34px rgba(58,36,24,0.32))" }}
                    className="max-h-[80%] w-auto max-w-[85%] object-contain"
                  />
                </div>
              ) : (
                <div className="absolute inset-0 grid place-items-center">
                  <CategoryGlyph id={item.category} className="h-24 w-24 text-caramel-600/40" strokeWidth={1.2} />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/72 via-transparent to-espresso-950/10" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                <div className="mb-2.5 flex flex-wrap gap-1.5">{item.tags?.map((tag) => <TagBadge key={tag} tag={tag} />)}</div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.38em] text-brass-300">{category.index} · {category.name[lang]}</p>
                <p lang={lang === "ar" ? "en" : "ar"} dir={lang === "ar" ? "ltr" : "rtl"} className="mt-1 block text-sm font-bold text-cream-100/75">
                  {category.name[lang === "ar" ? "en" : "ar"]}
                </p>
              </div>
            </div>

            {/* Body */}
            <div className="min-h-0 overflow-y-auto p-6 sm:p-9">
              <h2 className="font-display text-[1.85rem] font-semibold leading-[1.08] tracking-[-0.01em] text-espresso-950 sm:text-[2.55rem]">{item.name[lang]}</h2>
              <p lang={lang === "ar" ? "en" : "ar"} dir={lang === "ar" ? "ltr" : "rtl"} className="mt-1.5 text-base font-semibold text-caramel-600">{item.name[lang === "ar" ? "en" : "ar"]}</p>
              <p className="mt-4 text-[14.5px] leading-[1.75] text-espresso-700/75">{item.description[lang]}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {typeof item.kcal === "number" && <MetaPill label={`${item.kcal} kcal`} />}
                <MetaPill label={t.modal.fresh} />
                {item.inquiry && <MetaPill label={t.menu.priceOnRequest} />}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-dashed border-espresso-900/15 py-5">
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-espresso-600/55">{t.modal.priceInclVat}</p>
                  {item.inquiry ? (
                    <p className="mt-1 font-display text-2xl font-bold text-sage-700">{t.menu.priceOnRequest}</p>
                  ) : (
                    <p className="mt-1 font-display text-4xl font-bold text-espresso-950">
                      <span className="mr-1 align-middle font-body text-xs font-extrabold tracking-[0.2em] text-caramel-600">SAR</span>{item.price}
                    </p>
                  )}
                </div>
                {!item.inquiry && (
                  <div className="flex items-center gap-1 rounded-full border border-espresso-900/15 bg-white p-1 shadow-sm">
                    <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label={t.cart.dec}
                      className="grid h-10 w-10 place-items-center rounded-full text-espresso-900 transition hover:bg-cream-100 active:scale-90"><Minus size={16} strokeWidth={2.7} /></button>
                    <span className="w-8 text-center font-display text-xl font-bold text-espresso-950">{qty}</span>
                    <button type="button" onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label={t.cart.inc}
                      className="grid h-10 w-10 place-items-center rounded-full text-espresso-900 transition hover:bg-cream-100 active:scale-90"><Plus size={16} strokeWidth={2.7} /></button>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <button type="button" onClick={addToTray}
                  className="group inline-flex h-14 flex-1 items-center justify-center gap-2.5 rounded-full bg-espresso-900 text-[15px] font-extrabold text-cream-50 shadow-luxe transition-all duration-300 hover:bg-espresso-700 active:scale-[0.98]">
                  {item.inquiry ? (<><ArrowUpRight size={18} strokeWidth={2.4} className="text-brass-300" />{t.menu.orderOnFoodics}</>)
                    : (<><ShoppingBag size={18} strokeWidth={2.3} className="text-brass-300 transition-transform duration-300 group-hover:-rotate-12" />{t.modal.add(qty, item.price * qty)}</>)}
                </button>
                {!item.inquiry && (
                  <button type="button" onClick={addAndView}
                    className="inline-flex h-14 items-center justify-center rounded-full border border-espresso-900/18 px-6 text-[14px] font-extrabold text-espresso-900 transition-all duration-300 hover:border-espresso-900/50 hover:bg-white active:scale-[0.98]">
                    {t.modal.viewTray}
                  </button>
                )}
              </div>
              <p className="mt-4 text-center text-[11px] font-semibold leading-relaxed text-espresso-600/45">{t.modal.allergy}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
