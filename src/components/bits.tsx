import { useState, type ReactNode, type SVGProps } from "react";
import {
  Bean,
  Coffee,
  Cookie,
  CupSoda,
  Gift,
  Leaf,
  type LucideIcon,
} from "lucide-react";
import { BRAND, type Loc, type TagId } from "@/data/menu";
import { useI18n } from "@/i18n";
import { cn } from "@/utils/cn";

/* Localized text */
export function L10n({ v, className }: { v: Loc; className?: string }) {
  const { lang } = useI18n();
  return (
    <span className={className} lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      {v[lang]}
    </span>
  );
}

/* Remote Foodics photo with graceful hide (parent glyph shows through) */
export function Photo({ src, alt, className }: { src?: string; alt: string; className?: string }) {
  const [bad, setBad] = useState(false);
  if (!src || bad) return null;
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setBad(true)}
      className={className}
    />
  );
}

export function BrandMark({
  className,
  light = false,
  decorative = false,
}: {
  className?: string;
  light?: boolean;
  decorative?: boolean;
}) {
  const { lang } = useI18n();
  return (
    <span className={cn("inline-flex w-28 max-w-full shrink-0 align-middle", className)}>
      <img
        src={light ? BRAND.logoLight : BRAND.logo}
        alt={decorative ? "" : BRAND.name[lang]}
        aria-hidden={decorative ? true : undefined}
        width={640}
        height={324}
        decoding="async"
        draggable={false}
        className="block h-auto w-full select-none object-contain"
      />
    </span>
  );
}

const CATEGORY_GLYPHS: Record<string, LucideIcon> = {
  "337793": Coffee,
  "337794": CupSoda,
  "337804": Cookie,
  "338025": Coffee,
  "338027": Leaf,
  "338029": Bean,
  "338976": Gift,
};

export function CategoryGlyph({ id, className, strokeWidth = 1.7 }: { id: string; className?: string; strokeWidth?: number }) {
  const Icon = CATEGORY_GLYPHS[id] ?? Coffee;
  return <Icon className={className} strokeWidth={strokeWidth} />;
}

const TAG_STYLE: Record<TagId, string> = {
  signature: "bg-espresso-900 text-brass-300 border border-espresso-900",
  bestseller: "bg-caramel-500 text-white border border-caramel-500",
  new: "bg-sage-600 text-white border border-sage-600",
  chef: "bg-brass-400 text-espresso-950 border border-brass-400",
  sharing: "bg-sage-100 text-sage-700 border border-sage-400/60",
};

export function TagBadge({ tag, className }: { tag: TagId; className?: string }) {
  const { t } = useI18n();
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em]",
        TAG_STYLE[tag],
        className,
      )}
    >
      {t.tags[tag]}
    </span>
  );
}

export function Eyebrow({ children, light = false, className }: { children: ReactNode; light?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3 text-[11px] font-extrabold uppercase leading-none tracking-[0.42em]",
        light ? "text-brass-300" : "text-caramel-600",
        className,
      )}
    >
      <span className={cn("h-px w-9", light ? "bg-brass-400/70" : "bg-caramel-500/70")} />
      {children}
    </span>
  );
}

export function Ar({ children, display = false, className }: { children: ReactNode; display?: boolean; className?: string }) {
  return (
    <span lang="ar" dir="rtl" className={cn(display ? "font-ar-display" : "font-ar", className)}>
      {children}
    </span>
  );
}

/* ---------- Brand icons removed from newer lucide — hand-built ---------- */
export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="1.15" fill="currentColor" stroke="none" />
    </svg>
  );
}
export function XSocialIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z" />
    </svg>
  );
}
export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}
