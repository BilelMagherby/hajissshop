import latte from "@/assets/experience/latte.webp";
import milk from "@/assets/experience/latte-before.webp";
import coffee from "@/assets/experience/coffee.webp";
import coffeeBefore from "@/assets/experience/coffee-before.webp";
import brownie from "@/assets/experience/brownie-box-after.webp";
import brownieBefore from "@/assets/experience/brownie-box-before.webp";
import coffeeHand from "@/assets/experience/coffee-hand.webp";
import chocolateHand from "@/assets/experience/chocolate-hand.webp";
import oro from "@/assets/experience/beans-oro.webp";
import volume from "@/assets/experience/beans-volume.webp";
import soil from "@/assets/experience/beans-soil.webp";

export const FILM = {
  latte, milk, coffee, coffeeBefore, brownie, brownieBefore,
  hands: {
    coffee: { src: coffeeHand, width: 842, height: 485, spoutX: 3.8, spoutY: 234.427 },
    chocolate: { src: chocolateHand, width: 765, height: 440, spoutX: 748, spoutY: 368.76 },
  },
  beans: [
    { id: "3200053", src: oro, ratio: 189 / 346 },
    { id: "3200071", src: soil, ratio: 393 / 477 },
    { id: "3200055", src: volume, ratio: 141 / 267 },
  ],
};

export type FilmChapter = "latte" | "coffee" | "brownie" | "roasting";
export const FILM_STOPS = { latte: 0, coffee: 0.27, brownie: 0.56, roasting: 1 } as const;

export function chapterAt(progress: number): FilmChapter {
  if (progress < 0.255) return "latte";
  if (progress < 0.54) return "coffee";
  if (progress < 0.865) return "brownie";
  return "roasting";
}