import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { BRAND, getFoodicsProductUrl, ITEM_MAP, type MenuItem } from "@/data/menu";
import { FILM, FILM_STOPS, chapterAt, type FilmChapter } from "@/data/film";
import { useI18n } from "@/i18n";
import { useApp } from "@/store";
import { BrandMark } from "./bits";
import "./cinematic.css";

const descriptions = {
  latte: { ar: "إسبريسو وحليب طازج مع الثلج. توازن ناعم، ولحظة تستحق التذوق.", en: "Espresso, fresh milk and ice. A little balance. A moment to savor." },
  coffee: { ar: "قهوة مختصة فوق الثلج. نكهة غنية ونهاية منعشة.", en: "Specialty coffee, poured over ice. Rich character. A refreshing finish." },
  brownie: { ar: "شوكولاتة غنية وقلب طري. حلاوة تكمل لحظة القهوة.", en: "Rich chocolate. A soft, fudgy center. The sweeter side of your coffee ritual." },
};

function usePortrait() {
  const [portrait, setPortrait] = useState(() => window.matchMedia("(max-width: 700px)").matches);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 700px)");
    const change = () => setPortrait(query.matches);
    query.addEventListener("change", change);
    return () => query.removeEventListener("change", change);
  }, []);
  return portrait;
}

function openOnFoodics(item: MenuItem) {
  window.open(getFoodicsProductUrl(item), "_blank", "noopener,noreferrer");
}

function ProductCaption({ progress, range, id, chapter, active }: {
  progress: MotionValue<number>;
  range: [number, number, number, number];
  id: string;
  chapter: keyof typeof descriptions;
  active: boolean;
}) {
  const { lang, dir } = useI18n();
  const opacity = useTransform(progress, range, [0, 1, 1, 0]);
  const y = useTransform(progress, [range[0], range[1]], [12, 0]);
  const item = ITEM_MAP[id];
  const productUrl = getFoodicsProductUrl(item);
  return (
    <motion.div className="film-caption" dir={dir} style={{ opacity, y, pointerEvents: active ? "auto" : "none" }} aria-hidden={!active}>
      <a className="film-caption-title" href={productUrl} target="_blank" rel="noopener noreferrer" tabIndex={active ? 0 : -1}>{item.name[lang]}</a>
      <p>{descriptions[chapter][lang]}</p>
      <a className="film-detail-link" href={productUrl} target="_blank" rel="noopener noreferrer" tabIndex={active ? 0 : -1}>
        {lang === "ar" ? "اكتشف المزيد" : "Discover more"}<span aria-hidden="true">↗</span>
      </a>
    </motion.div>
  );
}

function Hand({ kind, width }: { kind: "coffee" | "chocolate"; width: number }) {
  const asset = FILM.hands[kind];
  const scale = width / asset.width;
  return <image href={asset.src} x={-asset.spoutX * scale} y={-asset.spoutY * scale} width={width} height={asset.height * scale} preserveAspectRatio="xMidYMid meet" />;
}

function DrinkScene({ progress, kind, portrait, active, reduced }: {
  progress: MotionValue<number>;
  kind: "latte" | "coffee";
  portrait: boolean;
  active: boolean;
  reduced: boolean;
}) {
  const { lang } = useI18n();
  const latte = kind === "latte";
  const local = useTransform(progress, latte ? [0, 0.255] : [0.255, 0.54], [0, 1]);
  const opacity = useTransform(local, latte ? [0, 0.89, 1] : [0, 0.09, 0.89, 1], latte ? [1, 1, 0] : [0, 1, 1, 0]);
  const fill = useTransform(local, latte ? [0.065, 0.44] : [0.28, 0.62], [0, 1]);
  const h = portrait ? 348 : 365;
  const w = h * (latte ? 216 / 376 : 319 / 476);
  const cx = portrait ? 300 : 665;
  const floor = portrait ? 663 : 751;
  const scale = useTransform(local, [0, 0.59, 0.74, 1], [1, 1, 1.13, 1.13]);
  const y = useTransform(local, [0, 0.11, 0.88, 1], latte ? [0, 0, 0, -24] : [70, 0, 0, -24]);
  const haloOpacity = useTransform(local, [0.59, 0.74], [0, 0.75]);
  const pourOpacity = useTransform(local, latte ? [0.04, 0.07, 0.4, 0.45] : [0.255, 0.3, 0.58, 0.63], [0, 1, 1, 0]);
  const handOpacity = useTransform(local, [0.16, 0.24, 0.61, 0.71], [0, 1, 1, 0]);
  const handX = useTransform(local, [0.16, 0.24, 0.61, 0.71], [130, 0, 0, 160]);
  const handRotate = useTransform(local, [0.16, 0.28, 0.6, 0.7], [13, 0, 0, 17]);
  const maskHeight = useTransform(fill, value => reduced ? h + 40 : (h + 40) * value);
  const maskY = useTransform(fill, value => latte ? -h - 12 : -h * (reduced ? 1 : value) - 12);
  const rimY = -h + 24;
  const pourStart = latte ? -floor - 20 : rimY - 112;
  const item = ITEM_MAP[latte ? "3198148" : "3198147"];
  const select = () => openOnFoodics(item);

  return (
    <motion.g style={{ opacity, pointerEvents: active ? "auto" : "none" }} aria-hidden={!active}>
      <defs>
        <mask id={`${kind}-fill`} maskUnits="userSpaceOnUse" x={-w} y={-h - 40} width={w * 2} height={h + 80}>
          <motion.rect x={-w} y={maskY} width={w * 2} height={maskHeight} fill="white" filter="url(#film-mix)" />
        </mask>
      </defs>
      <g transform={`translate(${cx} ${floor})`}>
        <motion.g style={{ scale: reduced ? 1 : scale, y: reduced ? 0 : y, transformOrigin: "0px 0px" }}>
          <motion.ellipse cx={0} cy={-h * 0.46} rx={w * 0.82} ry={h * 0.59} fill="#e8e1d4" style={{ opacity: haloOpacity }} />
          <ellipse cx={80} cy={4} rx={w * 0.65} ry={23} fill="#b4a38b" opacity={0.24} filter="url(#film-shadow)" />
          <g className="film-product-target" role="button" tabIndex={active ? 0 : -1} aria-label={item.name[lang]} onClick={select} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); select(); } }}>
            <image href={latte ? FILM.milk : FILM.coffeeBefore} x={-w / 2} y={-h} width={w} height={h} />
            <image href={latte ? FILM.latte : FILM.coffee} x={-w / 2} y={-h} width={w} height={h} mask={`url(#${kind}-fill)`} />
            <image
              className="film-product-wordmark"
              href={latte ? BRAND.wordmark : BRAND.wordmarkLight}
              x={-w * 0.2}
              y={-h * 0.3 - w * 0.4 * 116 / 640}
              width={w * 0.4}
              height={w * 0.4 * 116 / 640}
              preserveAspectRatio="xMidYMid meet"
              opacity={0.85}
              aria-hidden="true"
            />
          </g>
          {!reduced && (
            <>
              <motion.g style={{ opacity: pourOpacity }} pointerEvents="none">
                <path d={`M 0 ${pourStart} C -5 ${pourStart + 60}, 5 ${rimY - 35}, 0 ${rimY}`} fill="none" stroke="url(#film-coffee-stream)" strokeWidth={latte ? 7 : 8} strokeLinecap="round" />
                <path d={`M -1 ${pourStart} C -3 ${pourStart + 60}, 1 ${rimY - 30}, -1 ${rimY}`} fill="none" stroke="#d78e3a" strokeWidth={1.4} opacity={0.65} />
                <ellipse cx={0} cy={rimY + 5} rx={14} ry={4} fill="#b86d28" opacity={0.7} />
              </motion.g>
              {!latte && (
                <g transform={`translate(0 ${pourStart})`} pointerEvents="none">
                  <motion.g style={{ opacity: handOpacity, x: handX, rotate: handRotate, transformOrigin: "0px 0px" }}>
                    <Hand kind="coffee" width={portrait ? 420 : 535} />
                  </motion.g>
                </g>
              )}
            </>
          )}
        </motion.g>
      </g>
    </motion.g>
  );
}

function BrownieScene({ progress, portrait, active, reduced }: { progress: MotionValue<number>; portrait: boolean; active: boolean; reduced: boolean }) {
  const { lang } = useI18n();
  const local = useTransform(progress, [0.54, 0.865], [0, 1]);
  const opacity = useTransform(local, [0, 0.08, 0.91, 1], [0, 1, 1, 0]);
  const scale = useTransform(local, [0, 0.63, 0.78, 1], [1, 1, 1.12, 1.12]);
  const y = useTransform(local, [0, 0.12, 0.91, 1], [70, 0, 0, -25]);
  const pourOpacity = useTransform(local, [0.22, 0.27, 0.56, 0.65], [0, 1, 1, 0]);
  const handOpacity = useTransform(local, [0.13, 0.21, 0.59, 0.7], [0, 1, 1, 0]);
  const handX = useTransform(local, [0.13, 0.21, 0.59, 0.7], [-150, 0, 0, -170]);
  const handRotate = useTransform(local, [0.13, 0.26, 0.55, 0.69], [-12, 0, 0, -17]);
  const sauceRadiusX = useTransform(local, [0.24, 0.64], [0, 360]);
  const sauceRadiusY = useTransform(local, [0.24, 0.64], [0, 300]);
  const haloOpacity = useTransform(local, [0.65, 0.79], [0, 0.7]);
  const item = ITEM_MAP["3198518"];
  const cx = portrait ? 300 : 655;
  const floor = portrait ? 650 : 718;
  const select = () => openOnFoodics(item);
  return (
    <motion.g style={{ opacity, pointerEvents: active ? "auto" : "none" }} aria-hidden={!active}>
      <defs>
        <mask id="film-sauce-reveal" maskUnits="userSpaceOnUse" x={-240} y={-380} width={480} height={400}>
          <motion.ellipse cx={0} cy={-185} rx={reduced ? 360 : sauceRadiusX} ry={reduced ? 300 : sauceRadiusY} fill="white" filter="url(#film-mix)" />
        </mask>
      </defs>
      <g transform={`translate(${cx} ${floor})`}>
        <motion.g style={{ scale: reduced ? 1 : scale, y: reduced ? 0 : y, transformOrigin: "0px 0px" }}>
          <motion.ellipse cx={0} cy={-135} rx={240} ry={218} fill="#e8e1d4" style={{ opacity: haloOpacity }} />
          <ellipse cx={65} cy={15} rx={195} ry={28} fill="#a99479" opacity={0.23} filter="url(#film-shadow)" />
          <g className="film-product-target" role="button" tabIndex={active ? 0 : -1} aria-label={item.name[lang]} onClick={select} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); select(); } }}>
            <image href={FILM.brownieBefore} x={-214} y={-350} width={428} height={350} />
            <image href={FILM.brownie} x={-214} y={-350} width={428} height={350} mask="url(#film-sauce-reveal)" />
            <image
              className="film-product-wordmark"
              href={BRAND.wordmark}
              x={-116}
              y={-110}
              width={96}
              height={17.4}
              transform="rotate(30 -95 -90)"
              preserveAspectRatio="xMidYMid meet"
              opacity={0.78}
              aria-hidden="true"
            />
          </g>
          {!reduced && (
            <>
              <motion.g style={{ opacity: pourOpacity }} pointerEvents="none">
                <path d="M0-405C-5-330 7-237 0-185" stroke="url(#film-chocolate-glaze)" strokeWidth={10} fill="none" strokeLinecap="round" />
                <path d="M-2-405C-4-330 2-237-2-188" stroke="#b86c45" strokeWidth={2} opacity={0.7} fill="none" />
              </motion.g>
              <g transform="translate(0 -405)" pointerEvents="none">
                <motion.g style={{ opacity: handOpacity, x: handX, rotate: handRotate, transformOrigin: "0px 0px" }}>
                  <Hand kind="chocolate" width={portrait ? 420 : 555} />
                </motion.g>
              </g>
            </>
          )}
        </motion.g>
      </g>
    </motion.g>
  );
}

function RoastingScene({ progress, portrait, active, reduced }: { progress: MotionValue<number>; portrait: boolean; active: boolean; reduced: boolean }) {
  const { lang } = useI18n();
  const opacity = useTransform(progress, [0.865, 0.89], [0, 1]);
  const spread = useTransform(progress, [0.89, 0.96], [0, 1]);
  const leftX = useTransform(spread, value => -(portrait ? 137 : 205) * (reduced ? 1 : value));
  const rightX = useTransform(spread, value => (portrait ? 137 : 205) * (reduced ? 1 : value));
  const leftRotate = useTransform(spread, value => -6 * value);
  const rightRotate = useTransform(spread, value => 6 * value);
  const sideOpacity = useTransform(spread, [0, 0.1], [0, 1]);
  const cx = portrait ? 300 : 720;
  const floor = portrait ? 663 : 693;
  return (
    <motion.g style={{ opacity, pointerEvents: active ? "auto" : "none" }} aria-hidden={!active}>
      <g transform={`translate(${cx} ${floor})`}>
        <ellipse cx={45} cy={0} rx={portrait ? 200 : 300} ry={26} fill="#b3a48e" opacity={0.23} filter="url(#film-shadow)" />
        {[0, 2, 1].map(index => {
          const bean = FILM.beans[index];
          const center = index === 1;
          const h = center ? (portrait ? 324 : 367) : (portrait ? 278 : 315);
          const w = h * bean.ratio;
          const item = ITEM_MAP[bean.id];
          const select = () => openOnFoodics(item);
          return (
            <motion.g key={bean.id} style={{ x: center ? 0 : index === 0 ? leftX : rightX, rotate: center ? 0 : index === 0 ? leftRotate : rightRotate, opacity: center || reduced ? 1 : sideOpacity, transformOrigin: "0px 0px" }}>
              <g className="film-product-target" role="button" tabIndex={active ? 0 : -1} aria-label={item.name[lang]} onClick={select} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); select(); } }}>
                <image href={bean.src} x={-w / 2} y={-h} width={w} height={h} />
              </g>
            </motion.g>
          );
        })}
      </g>
    </motion.g>
  );
}

export default function CinematicShowcase({ onExplore }: { onExplore: () => void }) {
  const { lang, toggle } = useI18n();
  const { count, setCartOpen } = useApp();
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const portrait = usePortrait();
  const reduced = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll({ target: root, offset: ["start start", "end end"] });
  const [chapter, setChapter] = useState<FilmChapter>("latte");
  const [detailVisible, setDetailVisible] = useState(false);
  const [introVisible, setIntroVisible] = useState(true);
  const [endVisible, setEndVisible] = useState(false);
  const wordmarkOpacity = useTransform(scrollYProgress, [0, 0.01, 0.04, 0.115, 0.17], [1, 1, 0.18, 0.18, 0]);
  const introOpacity = useTransform(scrollYProgress, [0, 0.13, 0.175], [1, 1, 0]);
  const roastCaptionOpacity = useTransform(scrollYProgress, [0.955, 0.985], [0, 1]);
  const endCtaOpacity = useTransform(scrollYProgress, [0.965, 0.995], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", value => {
    setChapter(chapterAt(value));
    setDetailVisible((value > 0.175 && value < 0.244) || (value > 0.44 && value < 0.525) || (value > 0.77 && value < 0.85));
    setIntroVisible(value < 0.175);
    setEndVisible(value > 0.965);
    if (stage.current) stage.current.dataset.progress = value.toFixed(3);
  });

  function jumpTo(target: number) {
    const node = root.current;
    if (!node) return;
    const top = node.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + target * (node.offsetHeight - window.innerHeight), behavior: reduced ? "instant" : "smooth" });
  }

  return (
    <main className="film-page">
      <header className="film-nav" dir="ltr">
        <nav className="film-nav-links" aria-label={lang === "ar" ? "التنقل الرئيسي" : "Main navigation"}>
          <button onClick={toggle} className="film-language" aria-label="Switch language">{lang === "ar" ? "EN" : "عربي"}</button>
          <button className="film-menu-pill" onClick={onExplore}>{lang === "ar" ? "المنيو" : "Menu"}</button>
          <a href={BRAND.orderingUrl} target="_blank" rel="noopener noreferrer">{lang === "ar" ? "الفروع" : "Visit us"}</a>
          {count > 0 && <button className="film-tray-link" onClick={() => setCartOpen(true)}>{lang === "ar" ? `السلة (${count})` : `Bag (${count})`}</button>}
        </nav>
        <button className="film-nav-logo" onClick={() => jumpTo(0)} aria-label={lang === "ar" ? "هاجس، البداية" : "HAJISS, back to the beginning"}><BrandMark className="w-[76px] sm:w-[86px]" /></button>
      </header>

      <section ref={root} className="film-scroll-track" aria-label={lang === "ar" ? "تجربة هاجس التفاعلية" : "The HAJISS scroll experience"}>
        <div ref={stage} className="film-stage" data-chapter={chapter} data-progress="0">
          <motion.h1 className="film-wordmark" dir="ltr" style={{ opacity: wordmarkOpacity }} aria-label="HAJISS">
            <img
              src={BRAND.wordmark}
              alt=""
              aria-hidden="true"
              width={640}
              height={116}
              decoding="async"
              fetchPriority="high"
              draggable={false}
            />
          </motion.h1>
          <svg className="film-canvas" viewBox={portrait ? "0 0 600 960" : "0 0 1440 900"} preserveAspectRatio={portrait ? "xMidYMid slice" : "xMidYMid meet"} aria-label={lang === "ar" ? "قهوة وحلوى وحبوب هاجس" : "HAJISS coffee, chocolate and roasted beans"}>
            <defs>
              <filter id="film-shadow" x="-50%" y="-150%" width="220%" height="400%"><feGaussianBlur stdDeviation="13" /></filter>
              <filter id="film-mix" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="13" /></filter>
              <linearGradient id="film-coffee-stream" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#733714" /><stop offset="0.46" stopColor="#c4813d" /><stop offset="1" stopColor="#754019" /></linearGradient>
              <linearGradient id="film-chocolate-glaze" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8d492a" /><stop offset="0.35" stopColor="#9b5635" /><stop offset="0.8" stopColor="#68301b" /><stop offset="1" stopColor="#793b23" /></linearGradient>
            </defs>
            <DrinkScene progress={scrollYProgress} kind="latte" portrait={portrait} active={chapter === "latte"} reduced={reduced} />
            <DrinkScene progress={scrollYProgress} kind="coffee" portrait={portrait} active={chapter === "coffee"} reduced={reduced} />
            <BrownieScene progress={scrollYProgress} portrait={portrait} active={chapter === "brownie"} reduced={reduced} />
            <RoastingScene progress={scrollYProgress} portrait={portrait} active={chapter === "roasting"} reduced={reduced} />
          </svg>

          <motion.div className="film-intro-copy" dir={lang === "ar" ? "rtl" : "ltr"} style={{ opacity: introOpacity }}>
            <p>{lang === "ar" ? "قهوة مختصة" : "Specialty coffee"}</p>
            <h2>{lang === "ar" ? "لحظات تستحق التذوق" : "Moments worth savoring"}</h2>
          </motion.div>
          <motion.div className="film-intro-actions" dir={lang === "ar" ? "rtl" : "ltr"} aria-hidden={!introVisible} style={{ opacity: introOpacity, pointerEvents: introVisible ? "auto" : "none" }}>
            <button className="film-menu-pill" onClick={onExplore} tabIndex={introVisible ? 0 : -1}>{lang === "ar" ? "استكشف المنيو" : "Explore the menu"}</button>
            <button className="film-quiet-link" onClick={() => jumpTo(FILM_STOPS.roasting)} tabIndex={introVisible ? 0 : -1}>{lang === "ar" ? "خلف التحميص" : "Behind the roast"}</button>
          </motion.div>

          <ProductCaption progress={scrollYProgress} range={[0.175, 0.197, 0.233, 0.254]} id="3198148" chapter="latte" active={chapter === "latte" && detailVisible} />
          <ProductCaption progress={scrollYProgress} range={[0.435, 0.463, 0.516, 0.54]} id="3198147" chapter="coffee" active={chapter === "coffee" && detailVisible} />
          <ProductCaption progress={scrollYProgress} range={[0.765, 0.79, 0.842, 0.865]} id="3198518" chapter="brownie" active={chapter === "brownie" && detailVisible} />

          <motion.div className="film-roast-caption" dir={lang === "ar" ? "rtl" : "ltr"} style={{ opacity: roastCaptionOpacity }} aria-hidden={chapter !== "roasting"}>
            <h2>{lang === "ar" ? "فن التحميص" : "The art of roasting"}</h2>
            <p>{lang === "ar" ? "لكل مصدر حكاية. ولكل حبة قهوة مذاق يستحق الاكتشاف." : "Every origin has a story. Every bean, a character worth discovering."}</p>
          </motion.div>
          <motion.button className="film-end-cta film-menu-pill" aria-hidden={!endVisible} style={{ opacity: endCtaOpacity, pointerEvents: endVisible ? "auto" : "none" }} onClick={onExplore} tabIndex={endVisible ? 0 : -1}>{lang === "ar" ? "استكشف المنيو" : "Explore the menu"}</motion.button>
          <span className="sr-only">{lang === "ar" ? "مرّر للأسفل لاستكشاف القهوة والحلوى والحبوب. جميع المنتجات متاحة من زر المنيو." : "Scroll to explore coffee, chocolate and roasted beans. All products are also available from the Menu button."}</span>
        </div>
      </section>
    </main>
  );
}