import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import { BRAND, CATEGORIES } from "@/data/menu";
import { useI18n } from "@/i18n";
import { BrandMark } from "./bits";

export default function Footer() {
  const { t, lang } = useI18n();
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const subscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { setError(t.footer.invalid); return; }
    setError("");
    setDone(true);
  };

  const gotoCategory = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    window.dispatchEvent(new CustomEvent("jadeel:goto-category", { detail: id }));
  };

  return (
    <footer className="relative overflow-hidden bg-espresso-950 text-cream-200/70">
      <div className="h-px bg-gradient-to-r from-transparent via-brass-500/50 to-transparent" />
      <div className="grain-layer pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" />
      <div className="pointer-events-none absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-brass-600/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#top" className="inline-flex items-center transition-opacity hover:opacity-75" aria-label={BRAND.name[lang]}>
              <BrandMark light className="w-40" />
            </a>
            <p className="mt-6 max-w-sm text-[13.5px] leading-[1.9]">{t.footer.tagline}</p>
            <a href={BRAND.orderingUrl} target="_blank" rel="noopener noreferrer"
              className="group mt-7 inline-flex h-12 items-center gap-2.5 rounded-full bg-brass-400 px-6 text-[13.5px] font-extrabold text-espresso-950 shadow-brass transition-all duration-300 hover:bg-brass-300 active:scale-95">
              {t.footer.orderFoodics}
              <ArrowRight size={17} strokeWidth={2.6} className="transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </a>
          </div>

          <nav className="lg:col-span-2" aria-label="Menu collections">
            <h3 className="text-[11px] font-extrabold uppercase tracking-[0.34em] text-brass-400">{t.footer.menuTitle}</h3>
            <ul className="mt-5 space-y-3">
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <a href={`#cat-${c.id}`} onClick={(e) => gotoCategory(e, c.id)}
                    className="group inline-flex items-center gap-2 text-[13.5px] font-semibold text-cream-200/70 transition-colors hover:text-brass-300">
                    <span className="h-px w-0 bg-brass-400 transition-all duration-300 group-hover:w-4" />
                    {c.name[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-2" aria-label="Explore Hajiss">
            <h3 className="text-[11px] font-extrabold uppercase tracking-[0.34em] text-brass-400">{t.footer.exploreTitle}</h3>
            <ul className="mt-5 space-y-3 text-[13.5px] font-semibold">
              <li><a href="#spotlight" className="transition-colors hover:text-brass-300">{t.nav.legend}</a></li>
              <li><a href="#story" className="transition-colors hover:text-brass-300">{t.nav.story}</a></li>
              <li><a href="#visit" className="transition-colors hover:text-brass-300">{t.nav.visit}</a></li>
              <li><a href="#menu" className="transition-colors hover:text-brass-300">{t.nav.menu}</a></li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-extrabold uppercase tracking-[0.34em] text-brass-400">{t.footer.newsTitle}</h3>
            <p className="mt-5 text-[13.5px] leading-relaxed">{t.footer.newsBody}</p>
            {done ? (
              <div className="mt-5 flex items-center gap-3 rounded-2xl border border-sage-500/40 bg-sage-600/15 p-4 text-[13px] font-bold leading-snug text-cream-50">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sage-600 text-white"><Check size={17} strokeWidth={3} /></span>
                {t.footer.subscribed}
              </div>
            ) : (
              <form onSubmit={subscribe} className="mt-5" noValidate>
                <div className="flex items-center gap-1.5 rounded-full border border-cream-100/15 bg-cream-50/[0.06] p-1.5 transition focus-within:border-brass-400/60">
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.footer.emailPh} aria-label="Email address"
                    className="h-11 min-w-0 flex-1 bg-transparent px-4 text-sm font-semibold text-cream-50 outline-none placeholder:text-cream-200/35" />
                  <button type="submit" aria-label={t.footer.subscribe}
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brass-400 text-espresso-950 transition-all duration-300 hover:bg-brass-300 active:scale-90">
                    <ArrowRight size={18} strokeWidth={2.6} className="rtl:rotate-180" />
                  </button>
                </div>
                {error && <p className="mt-2 pl-4 text-[11.5px] font-bold text-red-400">{error}</p>}
              </form>
            )}
            <p lang="ar" dir="rtl" className="mt-4 font-ar text-[14px] font-medium text-cream-200/45">هاجس كافيه — قهوة مختصة وحلويات في الرياض</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-cream-100/10 pt-7 text-[11.5px] font-semibold text-cream-200/45 sm:flex-row">
          <p className="text-center sm:text-start">{t.footer.rights(new Date().getFullYear())}</p>
          <div className="flex shrink-0 items-center gap-6">
            <a href="#top" className="transition-colors hover:text-brass-300">{t.footer.backTop}</a>
            <span>{t.footer.made}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
