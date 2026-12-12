import { useI18n } from "@/i18n";

export default function Marquee() {
  const { t } = useI18n();
  const items = t.marquee as unknown as string[];
  return (
    <div className="marquee-pause relative z-20 overflow-hidden border-y border-espresso-950/15 bg-brass-400 py-3.5 sm:py-4">
      <div className="animate-marquee flex w-max">
        {[0, 1].map((group) => (
          <div key={group} className="flex shrink-0 items-center" aria-hidden={group === 1}>
            {items.map((item, i) => (
              <span key={`${group}-${item}-${i}`} className="flex items-center">
                <span className="whitespace-nowrap px-5 font-display text-lg font-medium italic text-espresso-950 sm:px-7 sm:text-2xl">
                  {item}
                </span>
                <span className="text-base text-espresso-950/70 sm:text-lg">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
