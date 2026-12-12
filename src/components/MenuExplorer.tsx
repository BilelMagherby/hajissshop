import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw, Search, SearchX, X } from "lucide-react";
import { CATEGORIES, MENU_ITEMS, type Category } from "@/data/menu";
import { productVisual } from "@/data/cutouts";
import { useApp, type TagFilter } from "@/store";
import { useI18n } from "@/i18n";
import { cn } from "@/utils/cn";
import { Eyebrow } from "./bits";
import { Reveal } from "./Reveal";
import MenuRow from "./MenuRow";

function CategoryBanner({ category, count }: { category: Category; count: number }) {
  const { lang, t } = useI18n();
  const hero = MENU_ITEMS.find((i) => i.category === category.id);
  const visual = hero ? productVisual(hero.id, hero.image) : undefined;
  const other = category.name[lang === "ar" ? "en" : "ar"];
  return (
    <div className="group relative flex h-[224px] items-end overflow-hidden rounded-[1.9rem] bg-[radial-gradient(115%_110%_at_78%_18%,#f4eddd_0%,#e6dcc6_55%,#d9cdae_100%)] shadow-card sm:h-64">
      {visual && (
        <img
          src={visual}
          alt={category.name[lang]}
          loading="lazy"
          decoding="async"
          aria-hidden="true"
          style={{ filter: "drop-shadow(0 30px 26px rgba(58,36,24,0.30))" }}
          className="pointer-events-none absolute -top-2 end-4 h-[112%] w-[42%] object-contain opacity-95 transition-transform duration-[1600ms] ease-out group-hover:scale-[1.05]"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-espresso-950/90 via-espresso-950/45 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/55 via-transparent to-transparent" />
      <div className="relative w-full p-6 sm:p-9">
        <div className="flex flex-wrap items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.4em] text-brass-300 sm:text-[11px]">
          <span>{category.index} / 07</span>
          <span className="h-px w-8 bg-brass-400/60" />
          <span className="rounded-full border border-cream-100/25 bg-cream-50/10 px-3 py-1 tracking-[0.18em] text-cream-100 backdrop-blur-sm">
            {t.menu.recipes(count)}
          </span>
        </div>
        <h3 className="mt-3 font-display text-[2.15rem] font-medium leading-[1.04] text-cream-50 sm:text-[3.3rem]">
          {category.name[lang]}
          <span lang={lang === "ar" ? "en" : "ar"} dir={lang === "ar" ? "ltr" : "rtl"} className="ms-3 align-middle font-ar text-[1.25rem] font-bold text-brass-300/90 sm:text-[1.8rem]" style={lang === "en" ? { fontFamily: "var(--font-ar-display)" } : undefined}>
            {other}
          </span>
        </h3>
        <p className="mt-2.5 max-w-lg text-[12.5px] leading-relaxed text-cream-200/82 sm:text-sm">{category.tagline[lang]}</p>
      </div>
    </div>
  );
}

export default function MenuExplorer({ compact = false }: { compact?: boolean }) {
  const { query, setQuery, tagFilter, setTagFilter } = useApp();
  const { lang, t } = useI18n();
  const [activeCat, setActiveCat] = useState<string>(CATEGORIES[0].id);
  const searchRef = useRef<HTMLInputElement | null>(null);

  const filters: { id: TagFilter; label: string }[] = [
    { id: "all", label: t.menu.all },
    { id: "signature", label: t.tags.signature },
    { id: "bestseller", label: t.tags.bestseller },
    { id: "chef", label: t.tags.chef },
    { id: "sharing", label: t.tags.sharing },
  ];

  const isFiltering = query.trim().length > 0 || tagFilter !== "all";

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (tagFilter !== "all" && !item.tags?.includes(tagFilter)) return false;
      if (!q) return true;
      const cat = CATEGORIES.find((c) => c.id === item.category);
      return [
        item.name.en, item.name.ar, item.description.en, item.description.ar,
        cat?.name.en ?? "", cat?.name.ar ?? "",
      ].join(" ").toLowerCase().includes(q);
    });
  }, [query, tagFilter]);

  useEffect(() => {
    const handler = () => searchRef.current?.focus();
    window.addEventListener("jadeel:focus-search", handler);
    return () => window.removeEventListener("jadeel:focus-search", handler);
  }, []);

  // Footer deep-links into a category (clears any active filter first)
  useEffect(() => {
    const onGoto = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      if (CATEGORIES.some((c) => c.id === id)) goCategory(id);
    };
    window.addEventListener("jadeel:goto-category", onGoto);
    return () => window.removeEventListener("jadeel:goto-category", onGoto);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (isFiltering) return;
    const sections = CATEGORIES.map((c) => document.getElementById(`cat-${c.id}`)).filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = (entry.target as HTMLElement).dataset.catId;
          if (id) setActiveCat(id);
        }
      });
    }, { rootMargin: "-30% 0px -62% 0px", threshold: 0 });
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [isFiltering]);

  const goCategory = (id: string) => {
    setQuery("");
    setTagFilter("all");
    setActiveCat(id);
    window.requestAnimationFrame(() => {
      const el = document.getElementById(`cat-${id}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      else window.setTimeout(() => document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: "smooth" }), 140);
    });
  };

  const resetFilters = () => { setQuery(""); setTagFilter("all"); };

  return (
    <section id="menu" className={cn("relative bg-paper", compact ? "pb-10 pt-8 sm:pt-10" : "pb-24 pt-24 sm:pb-32 sm:pt-28")}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass-500/40 to-transparent" />
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-brass-300/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 top-[60rem] h-96 w-96 rounded-full bg-sage-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {compact ? (
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-normal text-espresso-950 sm:text-4xl">{lang === "ar" ? "قائمة هاجس" : "The HAJISS menu"}</h2>
            <p className="mt-2 text-sm text-espresso-700/65">{lang === "ar" ? "قهوة، حلوى، والمزيد. اكتشف ما تحب." : "Coffee, sweets and more. Find your favorite."}</p>
          </div>
        ) : <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow className="justify-center">{t.menu.eyebrow}</Eyebrow>
          <h2 className="mt-5 font-display text-[2.7rem] font-medium leading-[1.02] tracking-[-0.02em] text-espresso-950 sm:text-6xl">
            {t.menu.titleA} <em className="gold-text font-semibold">{t.menu.titleEm}</em>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-balance text-[14.5px] leading-relaxed text-espresso-700/65 sm:text-base">{t.menu.intro}</p>
        </Reveal>}

        {/* Command bar */}
        <div className={cn("sticky z-30", compact ? "top-0 mt-7" : "top-[72px] mt-10 sm:top-[76px] sm:mt-14")}>
          <div className="rounded-[1.5rem] border border-espresso-900/10 bg-cream-50/92 p-2.5 shadow-[0_28px_70px_-34px_rgba(20,18,7,0.55)] backdrop-blur-xl sm:rounded-[1.75rem] sm:p-3">
            <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
              <div className="relative flex-1">
                <Search size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-espresso-600/50 rtl:left-auto rtl:right-4" />
                <input
                  ref={searchRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.menu.search}
                  aria-label="Search menu items"
                  className="h-12 w-full rounded-full border border-espresso-900/10 bg-white/85 pl-11 pr-11 text-sm font-semibold text-espresso-900 outline-none transition placeholder:font-medium placeholder:text-espresso-600/40 focus:border-brass-500/60 focus:bg-white focus:shadow-[0_0_0_4px_rgba(205,168,106,0.18)] rtl:pl-11 rtl:pr-11"
                />
                {query && (
                  <button type="button" onClick={() => setQuery("")} aria-label="Clear search"
                    className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full bg-espresso-900/[0.06] text-espresso-700 transition hover:bg-espresso-900/12 rtl:right-auto rtl:left-3">
                    <X size={14} strokeWidth={2.5} />
                  </button>
                )}
              </div>
              <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 lg:flex-wrap lg:justify-end">
                {filters.map((f) => {
                  const active = tagFilter === f.id;
                  return (
                    <button key={f.id} type="button" onClick={() => setTagFilter(f.id)} aria-pressed={active}
                      className={cn("h-9 shrink-0 rounded-full border px-4 text-[12px] font-extrabold transition-all duration-300 active:scale-95",
                        active ? "border-espresso-900 bg-espresso-900 text-brass-300 shadow-[0_10px_22px_-10px_rgba(20,18,7,0.9)]" : "border-espresso-900/12 bg-transparent text-espresso-800/70 hover:border-espresso-900/35 hover:text-espresso-950")}>
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="no-scrollbar mt-2 flex gap-1 overflow-x-auto border-t border-espresso-900/[0.08] pb-0.5 pt-2.5">
              {CATEGORIES.map((category) => {
                const active = activeCat === category.id && !isFiltering;
                return (
                  <button key={category.id} type="button" onClick={() => goCategory(category.id)} aria-current={active ? "true" : undefined}
                    className={cn("relative flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-bold transition-colors duration-300", active ? "text-cream-50" : "text-espresso-800/65 hover:bg-espresso-900/[0.05] hover:text-espresso-950")}>
                    {active && <motion.span layoutId="cat-pill-bg" className="absolute inset-0 rounded-full bg-espresso-900 shadow-[0_12px_26px_-10px_rgba(20,18,7,0.9)]" transition={{ type: "spring", stiffness: 430, damping: 34 }} />}
                    <span className={cn("relative font-display text-[10px] italic", active ? "text-brass-300" : "text-caramel-600/70")}>{category.index}</span>
                    <span className="relative whitespace-nowrap">{category.name[lang]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {isFiltering ? (
          <div className="mt-12 sm:mt-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <Eyebrow>{t.menu.results}</Eyebrow>
                <h3 className="mt-3 font-display text-3xl font-medium text-espresso-950 sm:text-[2.6rem]">{t.menu.found(results.length, query.trim())}</h3>
              </div>
              <button type="button" onClick={resetFilters}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-espresso-900/15 bg-white/70 px-5 text-[13px] font-extrabold text-espresso-900 transition-all duration-300 hover:border-espresso-900/40 hover:bg-white active:scale-95">
                <RotateCcw size={15} strokeWidth={2.4} /> {t.menu.reset}
              </button>
            </div>
            {results.length > 0 ? (
              <motion.div layout className="mt-8 grid gap-x-7 gap-y-2 md:grid-cols-2">
                {results.map((item, i) => <MenuRow key={item.id} item={item} index={i} />)}
              </motion.div>
            ) : (
              <div className="mx-auto mt-10 flex max-w-md flex-col items-center rounded-[2rem] border border-dashed border-brass-500/40 bg-cream-50/70 px-8 py-16 text-center">
                <span className="grid h-20 w-20 place-items-center rounded-full bg-espresso-900/[0.05] text-caramel-600"><SearchX size={34} strokeWidth={1.6} /></span>
                <h4 className="mt-6 font-display text-2xl font-semibold text-espresso-950">{t.menu.emptyTitle}</h4>
                <p className="mt-2 text-sm leading-relaxed text-espresso-700/60">{t.menu.emptyBody}</p>
                <button type="button" onClick={resetFilters} className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-espresso-900 px-7 text-sm font-extrabold text-brass-300 transition-all duration-300 hover:bg-espresso-700 active:scale-95">
                  <RotateCcw size={15} strokeWidth={2.5} /> {t.menu.full}
                </button>
              </div>
            )}
          </div>
        ) : (
          CATEGORIES.map((category) => {
            const items = MENU_ITEMS.filter((i) => i.category === category.id);
            return (
              <div key={category.id} id={`cat-${category.id}`} data-cat-id={category.id} className="scroll-mt-[262px] sm:scroll-mt-[228px]">
                <Reveal y={26} duration={0.85}><CategoryBanner category={category} count={items.length} /></Reveal>
                <div className="mt-5 grid gap-x-7 gap-y-2 md:grid-cols-2">
                  {items.map((item, index) => <MenuRow key={item.id} item={item} index={index} />)}
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
