import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, X } from "lucide-react";
import { BRAND } from "@/data/menu";
import { useI18n } from "@/i18n";
import { useApp } from "@/store";
import { BrandMark } from "./bits";
import MenuExplorer from "./MenuExplorer";

export default function CatalogDrawer({ onClose }: { onClose: () => void }) {
  const { lang, toggle } = useI18n();
  const { count, setCartOpen, cartOpen, activeItem } = useApp();
  const dialog = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    close.current?.focus();
    return () => previous?.focus({ preventScroll: true });
  }, []);

  return (
    <motion.div ref={dialog} className="catalog-shell" role="dialog" aria-modal="true" aria-labelledby="catalog-title"
      initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      onKeyDown={event => {
        if (event.key !== "Tab" || cartOpen || activeItem) return;
        const controls = [...dialog.current!.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input, [tabindex="0"]')].filter(element => element.getClientRects().length > 0);
        const first = controls[0], last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }}>
      <header className="catalog-header">
        <BrandMark className="catalog-brand w-[100px]" />
        <h2 className="catalog-title" id="catalog-title">{lang === "ar" ? "المنيو" : "The menu"}</h2>
        <div className="catalog-actions">
          <button className="catalog-language" onClick={toggle} aria-label="Switch language">{lang === "ar" ? "EN" : "العربية"}</button>
          <button className="catalog-bag" onClick={() => setCartOpen(true)} aria-label={lang === "ar" ? `افتح السلة، ${count} أصناف` : `Open bag, ${count} items`}>
            <ShoppingBag size={17} strokeWidth={1.5} /><span>{count}</span>
          </button>
          <button ref={close} onClick={onClose} className="catalog-close" aria-label={lang === "ar" ? "إغلاق المنيو" : "Close menu"}><X size={17} strokeWidth={1.5} /></button>
        </div>
      </header>
      <div className="catalog-content">
        <MenuExplorer compact />
        <a className="catalog-source-link" href={BRAND.orderingUrl} target="_blank" rel="noopener noreferrer">{lang === "ar" ? "اطلب من متجر هاجس الرسمي" : "Order from the official HAJISS store"}</a>
      </div>
    </motion.div>
  );
}