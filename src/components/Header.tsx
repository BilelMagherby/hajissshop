import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Clock, MapPin, Menu as MenuIcon, Phone, Search, ShoppingBag, X } from "lucide-react";
import { BRAND } from "@/data/menu";
import { useApp } from "@/store";
import { useI18n } from "@/i18n";
import { cn } from "@/utils/cn";
import { BrandMark } from "./bits";

function GlobeMini({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.6 2.7 2.6 15.3 0 18M12 3c-2.6 2.7-2.6 15.3 0 18" />
    </svg>
  );
}

function focusMenuSearch() {
  document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth", block: "start" });
  window.setTimeout(() => window.dispatchEvent(new CustomEvent("jadeel:focus-search")), 550);
}

export default function Header() {
  const { count, setCartOpen } = useApp();
  const { lang, t, toggle } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: "#menu", label: t.nav.menu, index: "01" },
    { href: "#spotlight", label: t.nav.legend, index: "02" },
    { href: "#story", label: t.nav.story, index: "03" },
    { href: "#visit", label: t.nav.visit, index: "04" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    if (mobileOpen) window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const dark = !scrolled;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Live strip */}
      <div className={cn("overflow-hidden bg-espresso-950 transition-[max-height,opacity] duration-500 ease-out", scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100")}>
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-center gap-2 px-4 text-center">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brass-400 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brass-400" />
          </span>
          <p className="truncate text-[10px] font-bold uppercase tracking-[0.2em] text-cream-200/85 sm:text-[11px]">
            {lang === "ar" ? "هاجس كافيه · قائمة فودكس الرسمية · توصيل في الرياض" : "Hajiss Café · Official Foodics menu · Delivery in Riyadh"}
          </p>
        </div>
      </div>

      {/* Bar */}
      <div className={cn("transition-all duration-500", scrolled ? "border-b border-espresso-900/10 bg-paper/85 shadow-[0_12px_44px_-26px_rgba(20,18,7,0.6)] backdrop-blur-xl" : "border-b border-transparent bg-gradient-to-b from-espresso-950/55 via-espresso-950/25 to-transparent")}>
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-2 px-4 sm:gap-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <button type="button" onClick={() => setMobileOpen(true)} aria-label="Open menu"
              className={cn("grid h-11 w-11 place-items-center rounded-full border transition-all duration-300 active:scale-90 lg:hidden",
                dark ? "border-cream-100/25 text-cream-50 hover:border-cream-100/60 hover:bg-cream-50/10" : "border-espresso-900/15 text-espresso-900 hover:border-espresso-900/40 hover:bg-espresso-900/5")}>
              <MenuIcon size={19} strokeWidth={2.2} />
            </button>

            <a href="#top" className="group inline-flex shrink-0 items-center" aria-label={BRAND.name[lang]}>
              <BrandMark light={dark} className="w-16 transition-opacity duration-300 group-hover:opacity-75 min-[380px]:w-24 sm:w-28" />
            </a>
          </div>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {links.map((l) => (
              <a key={l.href} href={l.href}
                className={cn("group relative rounded-full px-4 py-2 text-[13.5px] font-bold transition-colors duration-300", dark ? "text-cream-100/85 hover:text-white" : "text-espresso-800/75 hover:text-espresso-950")}>
                {l.label}
                <span className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-brass-500 transition-transform duration-300 ease-out group-hover:scale-x-100 rtl:origin-right" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button type="button" onClick={toggle} aria-label="Switch language"
              className={cn("inline-flex h-11 items-center gap-2 rounded-full border px-3.5 text-[12px] font-extrabold transition-all duration-300 active:scale-95",
                dark ? "border-cream-100/25 text-cream-50 hover:border-brass-300/70 hover:text-brass-300" : "border-espresso-900/15 text-espresso-900 hover:border-espresso-900/40")}>
              <GlobeMini className="h-[17px] w-[17px]" />
              {t.langToggle}
            </button>

            <button type="button" onClick={focusMenuSearch} aria-label="Search the menu"
              className={cn("hidden h-11 w-11 place-items-center rounded-full border transition-all duration-300 active:scale-90 sm:grid",
                dark ? "border-cream-100/25 text-cream-50 hover:border-cream-100/60 hover:bg-cream-50/10" : "border-espresso-900/15 text-espresso-900 hover:border-espresso-900/40 hover:bg-espresso-900/5")}>
              <Search size={18} strokeWidth={2.2} />
            </button>

            <button type="button" onClick={() => setCartOpen(true)} aria-label={t.cart.open(count)}
              className="group inline-flex h-11 items-center gap-2.5 rounded-full bg-espresso-900 py-0 pl-4 pr-2.5 text-sm font-extrabold text-cream-100 shadow-[0_16px_38px_-14px_rgba(20,18,7,0.85)] transition-all duration-300 hover:bg-espresso-700 hover:shadow-[0_18px_44px_-12px_rgba(184,145,79,0.6)] active:scale-95">
              <ShoppingBag size={17} strokeWidth={2.2} className="text-brass-300" />
              <span className="hidden sm:inline">{lang === "ar" ? "السلة" : "Your Tray"}</span>
              <motion.span key={count} initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 520, damping: 17 }}
                className="grid h-6 min-w-6 place-items-center rounded-full bg-brass-400 px-1.5 text-[11px] font-extrabold text-espresso-950">
                {count}
              </motion.span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div key="mobile-menu" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[80] flex flex-col overflow-hidden bg-espresso-950 text-cream-100" role="dialog" aria-modal="true" aria-label="Navigation menu">
            <div className="grain-layer pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay" />
            <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brass-500/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-sage-500/15 blur-3xl" />

            <div className="relative flex h-[72px] items-center justify-between px-5 sm:px-8">
              <span className="flex items-center gap-3">
                <BrandMark light className="w-28" />
              </span>
              <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close menu"
                className="grid h-11 w-11 place-items-center rounded-full border border-cream-100/20 text-cream-50 transition hover:rotate-90 hover:border-brass-400/60 hover:text-brass-300">
                <X size={20} />
              </button>
            </div>

            <nav className="relative flex-1 overflow-y-auto px-6 pb-8 pt-4 sm:px-10">
              <p className="mb-4 text-[10px] font-extrabold uppercase tracking-[0.45em] text-brass-400">Navigate · تنقل</p>
              <ul>
                {links.map((l, i) => (
                  <motion.li key={l.href} initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 + i * 0.08, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>
                    <a href={l.href} onClick={() => setMobileOpen(false)} className="group flex items-baseline gap-4 border-b border-cream-100/10 py-4 sm:py-5">
                      <span className="font-display text-sm italic text-brass-400">{l.index}</span>
                      <span className="font-display text-[2.35rem] font-medium leading-none text-cream-50 transition-all duration-300 group-hover:translate-x-2 group-hover:italic group-hover:text-brass-300 min-[380px]:text-[2.7rem] sm:text-6xl rtl:group-hover:-translate-x-2">
                        {l.label}
                      </span>
                      <ArrowUpRight size={26} className="ms-auto shrink-0 self-center text-brass-400 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100 rtl:group-hover:-translate-x-1" />
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.6 }} className="mt-8 space-y-3">
                <button type="button" onClick={toggle}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-cream-100/20 text-sm font-extrabold text-cream-50 transition hover:border-brass-400/60 hover:text-brass-300">
                  <GlobeMini className="h-[18px] w-[18px]" />
                  {t.langToggle}
                </button>
                <a href={BRAND.orderingUrl} target="_blank" rel="noopener noreferrer"
                  className="inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-brass-400 text-base font-extrabold text-espresso-950 shadow-brass transition hover:bg-brass-300 active:scale-[0.98]">
                  <ShoppingBag size={19} strokeWidth={2.3} />
                  {t.menu.orderOnFoodics}
                  <ArrowUpRight size={18} strokeWidth={2.6} />
                </a>
                <button type="button" onClick={() => { setMobileOpen(false); window.setTimeout(() => setCartOpen(true), 420); }}
                  className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-extrabold text-cream-100/80 transition hover:text-brass-300">
                  <Phone size={15} className="text-brass-400" />
                  {lang === "ar" ? "افتح سلتك" : "Open your tray"}
                  <span className="grid h-6 min-w-6 place-items-center rounded-full bg-cream-50/10 px-1.5 text-xs font-extrabold">{count}</span>
                </button>
                <p className="flex items-center justify-center gap-2 pt-1 text-[12px] font-semibold text-cream-200/55">
                  <MapPin size={14} className="text-brass-400" /> Riyadh · Saudi Arabia
                  <Clock size={14} className="ms-2 text-brass-400" /> {lang === "ar" ? "يومياً" : "Daily"}
                </p>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
