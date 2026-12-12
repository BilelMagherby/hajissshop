import { motion } from "framer-motion";
import { useI18n } from "@/i18n";
import { BrandMark } from "./bits";

const EASE = [0.76, 0, 0.24, 1] as const;

export default function Preloader() {
  const { t } = useI18n();
  return (
    <motion.div
      className="fixed inset-0 z-[110] flex flex-col items-center justify-center overflow-hidden bg-espresso-950"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.95, ease: EASE }}
      aria-hidden="true"
    >
      <div className="grain-layer pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brass-500/10 blur-3xl" />

      <motion.span
        initial={{ scale: 0.7, opacity: 0, rotate: -10 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        <BrandMark light className="w-52 sm:w-64" />
      </motion.span>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="mt-7 text-[10.5px] font-extrabold uppercase tracking-[0.5em] text-brass-400"
      >
        {t.brandTagline}
      </motion.p>

      <div className="mt-10 h-px w-48 overflow-hidden bg-cream-100/15">
        <motion.div
          className="h-full bg-gradient-to-r from-brass-700 via-brass-300 to-brass-500"
          initial={{ x: "-100%" }}
          animate={{ x: "0%" }}
          transition={{ duration: 1.55, ease: [0.65, 0, 0.35, 1] }}
        />
      </div>
    </motion.div>
  );
}
