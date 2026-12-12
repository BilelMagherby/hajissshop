import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { Check } from "lucide-react";
import { AppProvider, useApp } from "@/store";
import { LangProvider } from "@/i18n";
import CinematicShowcase from "@/components/CinematicShowcase";
import CatalogDrawer from "@/components/CatalogDrawer";
import ItemModal from "@/components/ItemModal";
import CartDrawer from "@/components/CartDrawer";

function Toast() {
  const { toast } = useApp();
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[95] flex justify-center px-4">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 30, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 380, damping: 26 }}
            className="pointer-events-none flex max-w-full items-center gap-3 rounded-full bg-espresso-950 py-3 pl-3.5 pr-6 text-sm font-bold text-cream-50 shadow-[0_26px_64px_-18px_rgba(0,0,0,0.85)] ring-1 ring-brass-400/30"
            role="status"
            aria-live="polite"
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sage-600 text-white">
              <Check size={16} strokeWidth={3.2} />
            </span>
            <span className="truncate">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Experience() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartOpen, activeItem } = useApp();

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = menuOpen || cartOpen || activeItem ? "hidden" : "";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen, cartOpen, activeItem]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !cartOpen && !activeItem) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cartOpen, activeItem]);

  return (
    <div className="relative min-h-screen bg-paper">
      <CinematicShowcase onExplore={() => setMenuOpen(true)} />
      <AnimatePresence>{menuOpen && <CatalogDrawer onClose={() => setMenuOpen(false)} />}</AnimatePresence>
      <ItemModal />
      <CartDrawer />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <LangProvider>
      <AppProvider>
        <MotionConfig reducedMotion="user">
          <Experience />
        </MotionConfig>
      </AppProvider>
    </LangProvider>
  );
}
