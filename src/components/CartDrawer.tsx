import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, MapPin, Minus, Phone, Plus, ShoppingBag, Trash2, Truck, User, X } from "lucide-react";
import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD, getFoodicsProductUrl, ITEM_MAP } from "@/data/menu";
import { productVisual } from "@/data/cutouts";
import { useApp } from "@/store";
import { useI18n } from "@/i18n";
import { cn } from "@/utils/cn";
import { CategoryGlyph } from "./bits";

type Step = "tray" | "details" | "done";
type OrderType = "delivery" | "pickup";
const inputBase = "h-12 w-full rounded-2xl border bg-white pl-11 pr-4 text-sm font-semibold text-espresso-950 outline-none transition placeholder:font-medium placeholder:text-espresso-600/40 focus:shadow-[0_0_0_4px_rgba(205,168,106,0.18)]";

export default function CartDrawer() {
  const { cartOpen, setCartOpen, lines, setQty, remove, clear, subtotal, count } = useApp();
  const { lang, t } = useI18n();
  const [step, setStep] = useState<Step>("tray");
  const [orderType, setOrderType] = useState<OrderType>("delivery");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [orderNo, setOrderNo] = useState("");

  useEffect(() => {
    if (!cartOpen) { const id = window.setTimeout(() => setStep("tray"), 480); return () => window.clearTimeout(id); }
  }, [cartOpen]);

  const fee = orderType === "delivery" ? (subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE) : 0;
  const total = subtotal + fee;
  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);
  const close = () => setCartOpen(false);

  const submitOrder = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = t.cart.errName;
    if (!/^[+0-9\s-]{8,15}$/.test(phone.trim())) next.phone = t.cart.errPhone;
    if (orderType === "delivery" && address.trim().length < 5) next.address = t.cart.errAddress;
    setErrors(next);
    if (Object.keys(next).length) return;
    setOrderNo(`HJ-${Math.floor(100000 + Math.random() * 900000)}`);
    setStep("done");
    clear();
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <motion.div key="cart-drawer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="fixed inset-0 z-[80]">
          <div className="absolute inset-0 bg-espresso-950/65 backdrop-blur-sm" onClick={close} aria-hidden="true" />
          <motion.aside
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 330, damping: 37 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-[27.5rem] flex-col bg-paper shadow-[-40px_0_120px_-40px_rgba(0,0,0,0.7)] rtl:right-auto rtl:left-0 rtl:shadow-[40px_0_120px_-40px_rgba(0,0,0,0.7)]"
            role="dialog" aria-modal="true" aria-label={t.cart.title}
          >
            {/* Header */}
            <div className="relative shrink-0 overflow-hidden bg-espresso-950 px-6 pb-5 pt-6 text-cream-50">
              <div className="grain-layer pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay" />
              <div className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full bg-brass-500/20 blur-3xl rtl:-left-16 rtl:right-auto" />
              <div className="relative flex items-start justify-between">
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.4em] text-brass-400">Hajiss · {lang === "ar" ? "هاجس" : "هاجس كافيه"}</p>
                  <h2 className="mt-1.5 font-display text-[1.9rem] font-semibold leading-none">
                    {step === "done" ? t.cart.shukran : t.cart.title}
                    {step === "tray" && count > 0 && <span className="ms-2 text-brass-300">({count})</span>}
                  </h2>
                </div>
                <button type="button" onClick={close} aria-label="Close tray"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-cream-100/20 text-cream-50 transition-all duration-300 hover:rotate-90 hover:border-brass-400/60 hover:text-brass-300">
                  <X size={19} strokeWidth={2.3} />
                </button>
              </div>
              {step === "tray" && lines.length > 0 && (
                <div className="relative mt-5">
                  <p className="flex items-center gap-2 text-[11.5px] font-bold text-cream-200/85">
                    <Truck size={15} className="shrink-0 text-brass-300" />
                    {remaining > 0 ? t.cart.away(remaining) : <span className="text-brass-300">{t.cart.unlocked}</span>}
                  </p>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-cream-50/15">
                    <motion.div className="h-full rounded-full bg-gradient-to-r from-brass-600 via-brass-400 to-brass-200" initial={false} animate={{ width: `${progress}%` }} transition={{ type: "spring", stiffness: 120, damping: 22 }} />
                  </div>
                </div>
              )}
            </div>

            {/* TRAY */}
            {step === "tray" && (lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <motion.span initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 16 }}
                  className="grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-cream-100 to-cream-200 text-caramel-500 ring-1 ring-brass-400/30">
                  <ShoppingBag size={38} strokeWidth={1.5} />
                </motion.span>
                <h3 className="mt-7 font-display text-3xl font-semibold text-espresso-950">{t.cart.emptyTitle}</h3>
                <p className="mt-2.5 max-w-[17rem] text-sm leading-relaxed text-espresso-700/60">{t.cart.emptyBody}</p>
                <button type="button" onClick={close} className="mt-7 inline-flex items-center gap-2 rounded-full bg-espresso-900 px-7 py-3.5 text-sm font-extrabold text-brass-300 transition-all duration-300 hover:bg-espresso-700 active:scale-95">
                  {t.cart.browse}<ArrowRight size={16} strokeWidth={2.5} className="rtl:rotate-180" />
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-5 py-5">
                  <ul className="space-y-3">
                    <AnimatePresence initial={false}>
                      {lines.map((line) => {
                        const item = ITEM_MAP[line.id];
                        if (!item) return null;
                        const name = item.name[lang];
                        const visual = productVisual(item.id, item.image);
                        return (
                          <motion.li key={line.id} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 70, height: 0, marginBottom: 0 }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="flex gap-3 overflow-hidden rounded-2xl border border-espresso-900/[0.08] bg-white p-3 shadow-[0_10px_30px_-22px_rgba(20,18,7,0.5)]">
                            <a href={getFoodicsProductUrl(item)} target="_blank" rel="noopener noreferrer" className="relative h-[74px] w-[74px] shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-cream-50 to-cream-200">
                              {visual ? (
                                <img
                                  src={visual}
                                  alt={name}
                                  loading="lazy"
                                  style={{ filter: "drop-shadow(0 12px 10px rgba(58,36,24,0.25))" }}
                                  className="absolute inset-0 h-full w-full object-contain p-1"
                                />
                              ) : (
                                <span className="grid h-full w-full place-items-center"><CategoryGlyph id={item.category} className="h-7 w-7 text-caramel-600/30" /></span>
                              )}
                            </a>
                            <div className="flex min-w-0 flex-1 flex-col">
                              <div className="flex items-start justify-between gap-2">
                                <a href={getFoodicsProductUrl(item)} target="_blank" rel="noopener noreferrer" className="line-clamp-2 text-[13.5px] font-extrabold leading-snug text-espresso-950 transition hover:text-caramel-600">{name}</a>
                                <button type="button" onClick={() => remove(line.id)} aria-label={t.cart.remove(name)} className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-espresso-600/40 transition hover:bg-red-50 hover:text-red-600">
                                  <Trash2 size={14} />
                                </button>
                              </div>
                              <p className="text-[11px] font-bold text-espresso-600/55">{t.cart.each(item.price)}</p>
                              <div className="mt-auto flex items-center justify-between pt-2">
                                <div className="flex items-center gap-0.5 rounded-full border border-espresso-900/12 bg-cream-50 p-0.5">
                                  <button type="button" onClick={() => setQty(line.id, line.qty - 1)} aria-label={t.cart.dec} className="grid h-7 w-7 place-items-center rounded-full text-espresso-900 transition hover:bg-white hover:shadow active:scale-90"><Minus size={13} strokeWidth={2.8} /></button>
                                  <span className="w-6 text-center text-[13px] font-extrabold text-espresso-950">{line.qty}</span>
                                  <button type="button" onClick={() => setQty(line.id, line.qty + 1)} aria-label={t.cart.inc} className="grid h-7 w-7 place-items-center rounded-full text-espresso-900 transition hover:bg-white hover:shadow active:scale-90"><Plus size={13} strokeWidth={2.8} /></button>
                                </div>
                                <p className="font-display text-[1.15rem] font-bold text-caramel-600">SAR {item.price * line.qty}</p>
                              </div>
                            </div>
                          </motion.li>
                        );
                      })}
                    </AnimatePresence>
                  </ul>
                  <button type="button" onClick={clear} className="mx-auto mt-4 flex items-center gap-1.5 text-[11.5px] font-bold text-espresso-600/50 transition hover:text-red-600">
                    <Trash2 size={13} /> {t.cart.clear}
                  </button>
                </div>
                <div className="shrink-0 border-t border-espresso-900/10 bg-cream-50/95 px-6 py-5 backdrop-blur">
                  <dl className="space-y-1.5 text-[13.5px] font-bold text-espresso-700/75">
                    <div className="flex justify-between"><dt>{t.cart.subtotal}</dt><dd className="text-espresso-950">SAR {subtotal}</dd></div>
                    <div className="flex justify-between"><dt>{orderType === "pickup" ? t.cart.pickup : t.cart.delivery}</dt><dd className={fee === 0 ? "font-extrabold text-sage-600" : "text-espresso-950"}>{fee === 0 ? t.cart.free : `SAR ${fee}`}</dd></div>
                    <div className="flex justify-between border-t border-dashed border-espresso-900/15 pt-2.5 font-display text-xl font-bold text-espresso-950"><dt>{t.cart.total}</dt><dd>SAR {total}</dd></div>
                  </dl>
                  <button type="button" onClick={() => setStep("details")} className="group mt-4 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-brass-400 text-[15px] font-extrabold text-espresso-950 shadow-brass transition-all duration-300 hover:bg-brass-300 active:scale-[0.98]">
                    {t.cart.checkout(total)}<ArrowRight size={18} strokeWidth={2.6} className="transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                  </button>
                  <button type="button" onClick={close} className="mt-1.5 h-10 w-full text-[13px] font-bold text-espresso-700/55 transition hover:text-espresso-950">{t.cart.continue}</button>
                </div>
              </>
            ))}

            {/* DETAILS */}
            {step === "details" && (
              <>
                <form id="checkout-form" onSubmit={submitOrder} noValidate className="flex-1 space-y-4 overflow-y-auto px-6 py-6">
                  <div className="grid grid-cols-2 gap-1 rounded-full bg-cream-200/70 p-1">
                    {(["delivery", "pickup"] as const).map((type) => (
                      <button key={type} type="button" onClick={() => setOrderType(type)} aria-pressed={orderType === type}
                        className={cn("relative h-11 rounded-full text-sm font-extrabold transition-colors", orderType === type ? "text-cream-50" : "text-espresso-700/60 hover:text-espresso-950")}>
                        {orderType === type && <motion.span layoutId="order-type-pill" className="absolute inset-0 rounded-full bg-espresso-900 shadow" transition={{ type: "spring", stiffness: 430, damping: 33 }} />}
                        <span className="relative">{type === "delivery" ? t.cart.delivery : t.cart.pickup}</span>
                      </button>
                    ))}
                  </div>
                  <div>
                    <label htmlFor="co-name" className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-[0.18em] text-espresso-700/70">{t.cart.name}</label>
                    <div className="relative">
                      <User size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-espresso-600/45 rtl:left-auto rtl:right-4" />
                      <input id="co-name" value={name} onChange={(e) => setName(e.target.value)} placeholder={t.cart.namePh} autoComplete="name"
                        className={cn(inputBase, errors.name ? "border-red-400" : "border-espresso-900/12 focus:border-brass-500/60")} />
                    </div>
                    {errors.name && <p className="mt-1.5 text-[11.5px] font-bold text-red-600">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="co-phone" className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-[0.18em] text-espresso-700/70">{t.cart.phone}</label>
                    <div className="relative">
                      <Phone size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-espresso-600/45 rtl:left-auto rtl:right-4" />
                      <input id="co-phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={t.cart.phonePh} inputMode="tel" autoComplete="tel" dir="ltr"
                        className={cn(inputBase, "text-left rtl:text-right", errors.phone ? "border-red-400" : "border-espresso-900/12 focus:border-brass-500/60")} />
                    </div>
                    {errors.phone && <p className="mt-1.5 text-[11.5px] font-bold text-red-600">{errors.phone}</p>}
                  </div>
                  {orderType === "delivery" && (
                    <div>
                      <label htmlFor="co-address" className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-[0.18em] text-espresso-700/70">{t.cart.address}</label>
                      <div className="relative">
                        <MapPin size={16} className="pointer-events-none absolute left-4 top-4 text-espresso-600/45 rtl:left-auto rtl:right-4" />
                        <textarea id="co-address" value={address} onChange={(e) => setAddress(e.target.value)} placeholder={t.cart.addrPh} rows={2} autoComplete="street-address"
                          className={cn("w-full resize-none rounded-2xl border bg-white py-3.5 pl-11 pr-4 text-sm font-semibold text-espresso-950 outline-none transition placeholder:font-medium placeholder:text-espresso-600/40 focus:shadow-[0_0_0_4px_rgba(205,168,106,0.18)] rtl:pl-4 rtl:pr-11", errors.address ? "border-red-400" : "border-espresso-900/12 focus:border-brass-500/60")} />
                      </div>
                      {errors.address && <p className="mt-1.5 text-[11.5px] font-bold text-red-600">{errors.address}</p>}
                    </div>
                  )}
                  <div>
                    <label htmlFor="co-notes" className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-[0.18em] text-espresso-700/70">{t.cart.notes}</label>
                    <textarea id="co-notes" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={t.cart.notesPh} rows={2}
                      className="w-full resize-none rounded-2xl border border-espresso-900/12 bg-white px-4 py-3.5 text-sm font-semibold text-espresso-950 outline-none transition placeholder:font-medium placeholder:text-espresso-600/40 focus:border-brass-500/60 focus:shadow-[0_0_0_4px_rgba(205,168,106,0.18)]" />
                  </div>
                  <div className="rounded-2xl border border-brass-400/30 bg-cream-100 p-4">
                    <dl className="space-y-1.5 text-[13px] font-bold text-espresso-700/75">
                      <div className="flex justify-between"><dt>{t.cart.summary(count)}</dt><dd className="text-espresso-950">SAR {subtotal}</dd></div>
                      <div className="flex justify-between"><dt>{orderType === "delivery" ? t.cart.delivery : t.cart.pickup}</dt><dd className={fee === 0 ? "font-extrabold text-sage-600" : "text-espresso-950"}>{fee === 0 ? t.cart.free : `SAR ${fee}`}</dd></div>
                      <div className="flex justify-between border-t border-dashed border-espresso-900/15 pt-2 font-display text-lg font-bold text-espresso-950"><dt>{t.cart.total}</dt><dd>SAR {total}</dd></div>
                    </dl>
                  </div>
                </form>
                <div className="flex shrink-0 gap-3 border-t border-espresso-900/10 bg-cream-50/95 px-6 py-4 backdrop-blur">
                  <button type="button" onClick={() => setStep("tray")} className="inline-flex h-14 items-center gap-2 rounded-full border border-espresso-900/15 px-5 text-sm font-extrabold text-espresso-900 transition hover:border-espresso-900/40 hover:bg-white active:scale-95">
                    <ArrowLeft size={16} strokeWidth={2.5} className="rtl:rotate-180" />{t.cart.back}
                  </button>
                  <button type="submit" form="checkout-form" className="inline-flex h-14 flex-1 items-center justify-center gap-2 rounded-full bg-espresso-900 text-[15px] font-extrabold text-brass-300 shadow-luxe transition hover:bg-espresso-700 active:scale-[0.98]">
                    <Check size={18} strokeWidth={2.8} />{t.cart.place(total)}
                  </button>
                </div>
              </>
            )}

            {/* DONE */}
            {step === "done" && (
              <div className="flex flex-1 flex-col items-center justify-center overflow-y-auto px-8 py-10 text-center">
                <motion.span initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 240, damping: 15, delay: 0.08 }}
                  className="grid h-24 w-24 place-items-center rounded-full bg-sage-600 text-white shadow-[0_26px_55px_-18px_rgba(106,116,77,0.85)]">
                  <Check size={46} strokeWidth={3} />
                </motion.span>
                <h3 className="mt-7 font-display text-4xl font-semibold text-espresso-950">{t.cart.shukran}</h3>
                <p lang="ar" dir="rtl" className="mt-1.5 font-ar-display text-xl font-bold text-caramel-600">{t.cart.shukranAr}</p>
                <p className="mt-4 max-w-[20rem] text-sm leading-relaxed text-espresso-700/65">{t.cart.received(orderNo, phone, orderType === "delivery" ? t.cart.delivery : t.cart.pickup)}</p>
                <div className="mt-6 w-full max-w-xs rounded-2xl border border-brass-400/30 bg-cream-100 p-4 text-start text-[12.5px] leading-relaxed text-espresso-700/75">
                  <p className="text-[10.5px] font-extrabold uppercase tracking-[0.24em] text-caramel-600">{t.cart.next}</p>
                  <p className="mt-2">{t.cart.nextBody}</p>
                </div>
                <button type="button" onClick={close} className="mt-8 inline-flex h-14 w-full max-w-xs items-center justify-center gap-2 rounded-full bg-espresso-900 text-sm font-extrabold text-brass-300 transition hover:bg-espresso-700 active:scale-[0.98]">
                  {t.cart.backToMenu}<ArrowRight size={16} strokeWidth={2.5} className="rtl:rotate-180" />
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
