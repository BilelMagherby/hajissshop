// REAL Hajiss Café menu — auto-generated from https://hajiss.foodics.online/menu/-337793
// Official bilingual (ar-sa / en-us) content, SAR prices, calories and Foodics product images.

import hajissLogo from "@/assets/brand/hajiss-logo.svg";
import hajissLogoLight from "@/assets/brand/hajiss-logo-light.svg";
import hajissWordmark from "@/assets/brand/hajiss-wordmark.svg";
import hajissWordmarkLight from "@/assets/brand/hajiss-wordmark-light.svg";

export type Lang = "en" | "ar";
export interface Loc { en: string; ar: string }
export type TagId = "signature" | "bestseller" | "new" | "chef" | "sharing";

export interface Category { id: string; index: string; name: Loc; tagline: Loc }
export interface MenuItem {
  id: string; name: Loc; description: Loc; price: number; category: string;
  tags?: TagId[]; kcal?: number; image?: string; inquiry?: boolean;
}

export const BRAND = {
  name: { en: "Hajiss Café", ar: "هاجس كافيه" } as Loc,
  handle: "@hajiss.cafe",
  logo: hajissLogo,
  logoLight: hajissLogoLight,
  wordmark: hajissWordmark,
  wordmarkLight: hajissWordmarkLight,
  orderingUrl: "https://hajiss.foodics.online/menu/-337793",
  theme: { primary: "#302e12", secondary: "#dbddcf" },
};

export const CATEGORIES: Category[] = [
  {
    "id": "337793",
    "index": "01",
    "name": {
      "en": "Hot Coffee",
      "ar": "قهوة ساخنة"
    },
    "tagline": {
      "en": "Espresso, cortado, flat white, V60 and ceremonial matcha — pulled fresh at our specialty bar.",
      "ar": "إسبريسو وكورتادو وفلات وايت وV60 وماتشا — محضّرة طازجة في ركن القهوة المختصة."
    }
  },
  {
    "id": "337794",
    "index": "02",
    "name": {
      "en": "Cold Coffee",
      "ar": "قهوة باردة"
    },
    "tagline": {
      "en": "Iced lattes, iced V60, matcha and refreshing karkadeh for Riyadh days.",
      "ar": "لاتيه مثلج وV60 مثلّج وماتشا وكركديه منعش لأيام الرياض."
    }
  },
  {
    "id": "337804",
    "index": "03",
    "name": {
      "en": "Sweets & Bakes",
      "ar": "حلويات ومخبوزات"
    },
    "tagline": {
      "en": "Magic bars, chocolate-chip cookies, fudge brownies and lemon cake — boxed to share.",
      "ar": "ماجيك بار وكوكيز برقائق الشوكولاتة وفادج براونيز وكيك ليمون — بوكسات للمشاركة."
    }
  },
  {
    "id": "338025",
    "index": "04",
    "name": {
      "en": "Drip Coffee Bags",
      "ar": "أظرف القهوة المقطرة"
    },
    "tagline": {
      "en": "Single-origin drip bags from Saudi roasters — Uganda, Colombia, Brazil, Ethiopia and more.",
      "ar": "أظرف تقطير من محامص سعودية مختصة — أوغندا وكولومبيا والبرازيل وإثيوبيا والمزيد."
    }
  },
  {
    "id": "338027",
    "index": "05",
    "name": {
      "en": "Matcha & Tea",
      "ar": "ماتشا وشاي"
    },
    "tagline": {
      "en": "Kagura organic ceremonial matcha — 50 g, plus fine tea selections.",
      "ar": "ماتشا كاجورا أورجانيك بدرجة الاحتفال — 50 غرام، وتشكيلة شاي مختارة."
    }
  },
  {
    "id": "338029",
    "index": "06",
    "name": {
      "en": "Coffee Beans",
      "ar": "حبوب القهوة"
    },
    "tagline": {
      "en": "Whole beans — Oro Colombia Choco 1 kg, Yirgacheffe 250 g, Soil Ethiopia Chelchele 1 kg.",
      "ar": "حبوب كاملة — أورو كولومبيا تشوكو 1كجم، يرقاتشيف 250غ، سويل إثيوبيا تشيلتشلي 1كجم."
    }
  },
  {
    "id": "338976",
    "index": "07",
    "name": {
      "en": "Coffee Collections",
      "ar": "تشكيلات القهوة"
    },
    "tagline": {
      "en": "Specialty lots, commercial blends, decaf, ground coffee, capsules, instant and cold-brew concentrates — pricing on request.",
      "ar": "قهوة مختصة وبلندات تجارية ومنزوعة كافيين ومطحونة وكبسولات وسريعة التحضير ومركزات كولد برو — السعر عند الطلب."
    }
  }
];
export const MENU_ITEMS: MenuItem[] = [
  {
    "id": "3305116",
    "name": {
      "en": "Espresso Double Shot",
      "ar": "إسبریسو دبل شوت"
    },
    "description": {
      "en": "Two concentrated doses of carefully prepared espresso from the finest specialty coffee crops, with a rich texture, dense golden cream and a bold, balanced coffee taste.",
      "ar": "جرعتان مركزتان من الإسبريسو المحضّر بعناية من أجود محاصيل البن المختصة، بقوام غني وكريما ذهبية كثيفة ومذاق قهوة جريء ومتوازن."
    },
    "price": 10,
    "category": "337793",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1795112818_a343ba2f-f3d0-4fc0-87a5-696e5ebf4928.png",
    "tags": [
      "bestseller",
      "signature"
    ]
  },
  {
    "id": "3305117",
    "name": {
      "en": "macchiato",
      "ar": "ماكياتو"
    },
    "description": {
      "en": "Macchiato prepared with espresso with a touch of milk and foam",
      "ar": "ماكياتو محضّر بالإسبريسو مع لمسة من الحليب ورغوته"
    },
    "price": 13,
    "category": "337793",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1795113370_a343bd79-c358-45eb-95fc-a2ecb750b1a8.png",
    "kcal": 10
  },
  {
    "id": "3305118",
    "name": {
      "en": "Cortado",
      "ar": "كورتادو"
    },
    "description": {
      "en": "Balanced cortado that combines espresso and steamed milk with a smooth texture",
      "ar": "كورتادو متوازن يجمع بين الإسبريسو والحليب المبخّر بقوام ناعم"
    },
    "price": 15,
    "category": "337793",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1795113444_a343bdeb-204d-4a56-948e-00c39a67016c.png",
    "kcal": 40,
    "tags": [
      "bestseller"
    ]
  },
  {
    "id": "3305119",
    "name": {
      "en": "Flat white",
      "ar": "فلات وايت"
    },
    "description": {
      "en": "Flat White combines espresso and steamed milk with a creamy texture and a rich balance of flavour",
      "ar": "فلات وايت يجمع بين الإسبريسو والحليب المبخّر بقوام كريمي وتوازن غني في النكهة"
    },
    "price": 16,
    "category": "337793",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1795113521_a343be60-abdd-46df-abfb-221eafcf99dc.png",
    "kcal": 100,
    "tags": [
      "bestseller"
    ]
  },
  {
    "id": "3305120",
    "name": {
      "en": "cappuccino",
      "ar": "كابتشينو"
    },
    "description": {
      "en": "Cappuccino prepared with espresso and evaporated milk with a soft, balanced foam",
      "ar": "كابتشينو محضّر بالإسبريسو والحليب المبخّر مع رغوة ناعمة ومتوازنة"
    },
    "price": 16,
    "category": "337793",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1795113606_a343bee2-1c55-46ba-a822-fc9c3d2e78ce.png",
    "kcal": 100
  },
  {
    "id": "3305121",
    "name": {
      "en": "Latte",
      "ar": "لاتيه"
    },
    "description": {
      "en": "A latte that combines espresso and steamed milk with a creamy texture and balanced flavour",
      "ar": "لاتيه يجمع بين الإسبريسو والحليب المبخّر بقوام كريمي ونكهة متوازنة"
    },
    "price": 17,
    "category": "337793",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1795113779_a343bfea-88b2-44e2-9dae-f4818884b4c7.png",
    "kcal": 150,
    "tags": [
      "bestseller"
    ]
  },
  {
    "id": "3305122",
    "name": {
      "en": "Coffee of the Day (Drip)",
      "ar": "قهوة اليوم (مقطرة)"
    },
    "description": {
      "en": "Today's coffee is prepared by distillation, highlighting the natural flavors of the crop with a balanced texture and a clean finish Today's coffee is prepared by distillation, highlighting the natural flavors of the crop with a balanced texture and a clean finish.",
      "ar": "قهوة اليوم محضّرة بالتقطير، تبرز النكهات الطبيعية للمحصول بقوام متوازن ونهاية نظيفة"
    },
    "price": 12,
    "category": "337793",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1795113886_a343c08e-5869-4020-aef5-648d0f134cf1.jpg",
    "kcal": 6
  },
  {
    "id": "3305123",
    "name": {
      "en": "Americano",
      "ar": "أمريكانو"
    },
    "description": {
      "en": "Americano prepared with espresso and hot water, with a clear coffee flavor and light texture",
      "ar": "أمريكانو محضّر بالإسبريسو والماء الساخن، بنكهة قهوة واضحة وقوام خفيف"
    },
    "price": 12,
    "category": "337793",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1795114005_a343c143-eddb-4af5-b6f8-a0c3f8a2dbbc.jpg",
    "kcal": 5
  },
  {
    "id": "3305124",
    "name": {
      "en": "Hot matcha",
      "ar": "ماتشا ساخن"
    },
    "description": {
      "en": "Hot matcha with a smooth texture and balanced flavour, carefully prepared",
      "ar": "ماتشا ساخن بقوام ناعم ونكهة متوازنة، محضّر بعناية"
    },
    "price": 18,
    "category": "337793",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1795114059_a343c195-d72b-40f1-a833-c7258370e492.png",
    "kcal": 120
  },
  {
    "id": "3305125",
    "name": {
      "en": "V60 hot",
      "ar": "في 60 ساخن"
    },
    "description": {
      "en": "Hand-prepared specialty coffee with V60 technology to highlight the natural flavors of the crop",
      "ar": "قهوة مختصة محضّرة يدويًا بتقنية V60 لإبراز النكهات الطبيعية للمحصول"
    },
    "price": 18,
    "category": "337793",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1795114182_a343c251-f69d-4917-ac67-2c5e0eb1635d.png",
    "kcal": 5,
    "tags": [
      "bestseller"
    ]
  },
  {
    "id": "3198146",
    "name": {
      "en": "Alfredo",
      "ar": "ألفريدو"
    },
    "description": {
      "en": "Rich specialty espresso shaken over ice to create a smooth, velvety texture and a thick, refreshing cold foam.",
      "ar": "Rich specialty espresso shaken over ice to create a smooth, velvety texture and a thick, refreshing cold foam."
    },
    "price": 13,
    "category": "337794",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1794694558_a339fd2a-3227-4f76-93fa-0ca8bb087b4a.png",
    "tags": [
      "bestseller",
      "signature"
    ]
  },
  {
    "id": "3198147",
    "name": {
      "en": "Iced Americano",
      "ar": "أمريكانو مثلج"
    },
    "description": {
      "en": "Rich double shots of specialty espresso topped with cold filtered water and ice for a bold, crisp, and refreshing black coffee.",
      "ar": "أمريكانو مثلج يجمع بين الإسبريسو والماء البارد والثلج، بنكهة قهوة واضحة ومنعشة."
    },
    "price": 16,
    "category": "337794",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1794694304_a339fba6-20d5-460e-ab36-9cf11354b7e9.jpg",
    "kcal": 5
  },
  {
    "id": "3198148",
    "name": {
      "en": "Iced Latte",
      "ar": "لاتيه مثلج"
    },
    "description": {
      "en": "A rich shot of specialty espresso poured over cold fresh milk and ice for a smooth, creamy, and refreshing coffee experience.",
      "ar": "لاتيه مثلج يجمع بين الإسبريسو والحليب البارد والثلج، بقوام كريمي ونكهة قهوة متوازنة."
    },
    "price": 18,
    "category": "337794",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1794693332_a339f5db-ac53-4af1-be3e-778b6ecb931a.png",
    "kcal": 150,
    "tags": [
      "bestseller"
    ]
  },
  {
    "id": "3198149",
    "name": {
      "en": "Iced V60",
      "ar": "V60 مثلّج"
    },
    "description": {
      "en": "Hand-poured specialty filter coffee brewed using the V60 method directly over ice to lock in its crisp notes, clarity, and refreshing aroma.",
      "ar": "قهوة مختصة محضّرة بتقنية V60، تُقدّم باردة مع الثلج لإبراز النكهات الطبيعية للمحصول."
    },
    "price": 19,
    "category": "337794",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1794692842_a339f2ef-a235-43d0-8d86-40e661758a50.png",
    "kcal": 5
  },
  {
    "id": "3198150",
    "name": {
      "en": "Iced Matcha Latte",
      "ar": "ماتشا مثلج"
    },
    "description": {
      "en": "Premium Japanese matcha green tea whisked to perfection and blended with cold fresh milk over ice for a smooth, creamy, and refreshing taste.",
      "ar": "ماتشا مثلج بمذاق الشاي الأخضر الياباني، يُحضّر بعناية ويُقدّم باردًا مع الثلج."
    },
    "price": 21,
    "category": "337794",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1794689416_a339de84-3ecc-46f5-973d-954beb562abf.png",
    "kcal": 120,
    "tags": [
      "bestseller"
    ]
  },
  {
    "id": "3198151",
    "name": {
      "en": "كركديه بارد",
      "ar": "كركديه بارد"
    },
    "description": {
      "en": "مشروب كركديه بارد ومنعش، بنكهة زهرية وحموضة طبيعية خفيفة.",
      "ar": "مشروب كركديه بارد ومنعش، بنكهة زهرية وحموضة طبيعية خفيفة."
    },
    "price": 15,
    "category": "337794",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1794688329_a339d808-9478-4e86-8808-60c38f5bb13d.png",
    "kcal": 50
  },
  {
    "id": "3290666",
    "name": {
      "en": "Iced Coffee of the Day",
      "ar": "قهوة اليوم (باردة)"
    },
    "description": {
      "en": "Freshly brewed specialty black drip coffee prepared daily from select coffee beans, served chilled over ice.",
      "ar": "قهوة مقطرة طازجة تُحضّر يومياً من أجود محاصيل البن المختصة، وتُقدّم باردة ومنعشة مع الثلج."
    },
    "price": 0,
    "category": "337794",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1794688660_a339da01-a959-4903-8e2b-2ecaf75bdf6e.png",
    "inquiry": true
  },
  {
    "id": "3198228",
    "name": {
      "en": "Magic Bars (20 Pieces)",
      "ar": "ماجيك بار 16 قطعة"
    },
    "description": {
      "en": "20 rich magic bar squares layered with a buttery biscuit crust, chocolate chips, shredded coconut, and roasted nuts.",
      "ar": "ماجيك بار غني بالشوكولاتة ومزيج من المكونات اللذيذة، بقوام متوازن ونكهة مميزة في كل قضمة."
    },
    "price": 20,
    "category": "337804",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1791878840_a2f86e2d-3eb1-4932-b79b-b61c291a10a7.jpg",
    "tags": [
      "sharing",
      "signature"
    ]
  },
  {
    "id": "3198229",
    "name": {
      "en": "Magic Bars (20 Pieces)",
      "ar": "ماجيك بار 20 قطعة"
    },
    "description": {
      "en": "20 rich magic bar squares layered with a buttery biscuit crust, chocolate chips, shredded coconut, and roasted nuts",
      "ar": "ماجيك بار غني بالشوكولاتة ومزيج من المكونات اللذيذة، بقوام متوازن ونكهة مميزة في كل قضمة."
    },
    "price": 18,
    "category": "337804",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1791879489_a2f8720b-f4b4-4b85-8855-80a91aaec295.jpg",
    "tags": [
      "sharing"
    ]
  },
  {
    "id": "3198230",
    "name": {
      "en": "Magic Bars (25 Pieces)",
      "ar": "ماجيك بار 25 قطعة"
    },
    "description": {
      "en": "25 rich magic bar squares layered with a buttery biscuit crust, chocolate chips, shredded coconut, and roasted nuts baked.",
      "ar": "ماجيك بار غني بالشوكولاتة ومزيج من المكونات اللذيذة، بقوام متوازن ونكهة مميزة في كل قضمة."
    },
    "price": 16,
    "category": "337804",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1791880496_a2f8780b-fb51-4429-bcf2-d6a85911f892.jpg",
    "tags": [
      "sharing"
    ]
  },
  {
    "id": "3198517",
    "name": {
      "en": "Chocolate Chip Cookies",
      "ar": "تشوكلت تشيب كوكيز"
    },
    "description": {
      "en": "Freshly baked cookies made with delicious chocolate chunks, featuring a crisp exterior and a soft, chewy center.",
      "ar": "كوكيز طازجة محضّرة بقطع الشوكولاتة اللذيذة، بقوام هش من الخارج وطري من الداخل."
    },
    "price": 15,
    "category": "337804",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1791880715_a2f8795a-69c9-4306-a346-4194c32e9f86.jpg",
    "tags": [
      "bestseller",
      "sharing"
    ]
  },
  {
    "id": "3198518",
    "name": {
      "en": "Fudge Brownies (9 Pieces)",
      "ar": "فادج براونيز 9 قطع"
    },
    "description": {
      "en": "Freshly baked fudge brownie squares crafted with premium cocoa and rich chocolate for a soft bite and indulgent, shareable sweetness.",
      "ar": "فادج براونيز غني بالشوكولاتة، بقوام كثيف وطري من الداخل ونكهة شوكولاتة لذيذة."
    },
    "price": 20,
    "category": "337804",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1791880994_a2f87b03-9e9a-416b-9563-f85d3f704b05.jpg",
    "tags": [
      "bestseller",
      "sharing"
    ]
  },
  {
    "id": "3198519",
    "name": {
      "en": "Fudge Brownies (12 Pieces)",
      "ar": "فادج براونيز 12 قطعة"
    },
    "description": {
      "en": "Rich dark chocolate fudge brownies featuring a dense, gooey, melt-in-your-mouth center and a delicate crackly top.",
      "ar": "فادج براونيز غني بالشوكولاتة، بقوام كثيف وطري من الداخل ونكهة شوكولاتة لذيذة."
    },
    "price": 18,
    "category": "337804",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1791882234_a2f88267-a4be-4c76-a5e2-6aef18572944.jpg",
    "tags": [
      "sharing"
    ]
  },
  {
    "id": "3198520",
    "name": {
      "en": "Fudge Brownies (16 Pieces)",
      "ar": "فادج براونيز 16 قطعة"
    },
    "description": {
      "en": "Rich dark chocolate fudge brownies featuring a dense, gooey, melt-in-your-mouth center and a delicate crackly top.",
      "ar": "فادج براونيز غني بالشوكولاتة، بقوام كثيف وطري من الداخل ونكهة شوكولاتة لذيذة."
    },
    "price": 16,
    "category": "337804",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1791882391_a2f88357-ca47-40be-804a-a096302246df.jpg",
    "tags": [
      "sharing"
    ]
  },
  {
    "id": "3198521",
    "name": {
      "en": "Lemon Cake (9 Pieces)",
      "ar": "كيك الليمون 9 قطع"
    },
    "description": {
      "en": "9 soft, freshly baked lemon cake slices infused with real lemon juice and zest for a bright, refreshing flavor, finished with a light citrus glaze.",
      "ar": "كيك الليمون الطازج، محضّر بنكهة الليمون المنعشة ."
    },
    "price": 18,
    "category": "337804",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1791882509_a2f8840b-6a83-4af1-84a9-421673a2e03f.jpg",
    "kcal": 385,
    "tags": [
      "sharing"
    ]
  },
  {
    "id": "3198522",
    "name": {
      "en": "Lemon Cake (12 Pieces)",
      "ar": "كيك الليمون 12 قطعة"
    },
    "description": {
      "en": "Fresh lemon cake, crafted with a refreshing lemon flavor and pre-sliced into squares.",
      "ar": "كيك الليمون الطازج، محضّر بنكهة الليمون المنعشة ومقطّع."
    },
    "price": 16,
    "category": "337804",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1791882626_a2f884be-6bd2-499b-bbf0-67e0e6ddf830.jpg",
    "kcal": 385,
    "tags": [
      "sharing"
    ]
  },
  {
    "id": "3198523",
    "name": {
      "en": "Lemon Cake (16 Pieces)",
      "ar": "كيك الليمون 16 قطعة"
    },
    "description": {
      "en": "Fresh lemon cake, crafted with a refreshing lemon flavor and pre-sliced into 16 squares.",
      "ar": "كيك الليمون الطازج، محضّر بنكهة الليمون المنعشة ومقطّع إلى 16 قطعة."
    },
    "price": 14,
    "category": "337804",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1791882763_a2f8858e-b94c-4e0a-afe6-a69a573c792b.jpg",
    "kcal": 385,
    "tags": [
      "sharing"
    ]
  },
  {
    "id": "3290665",
    "name": {
      "en": "Cookies",
      "ar": "الكوكيز"
    },
    "description": {
      "en": "Freshly baked daily cookies with a soft center and crisp edges, loaded with rich chocolate chunks.",
      "ar": "كوكيز لذيذة ومخبوزة يومياً بقوام طري من الداخل ومقرمش من الخارج، غنية بقطع الشوكولاتة الفاخرة."
    },
    "price": 10,
    "category": "337804",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1794695285_a33a017f-5e02-4a0c-b23f-9817e93ca7fb.png",
    "kcal": 475,
    "tags": [
      "sharing"
    ]
  },
  {
    "id": "3200052",
    "name": {
      "en": "B&C | Uganda Mananasi – 8 Drip Bags",
      "ar": "C&B | اظرف اوغندا ماناناسي 8 اظرف"
    },
    "description": {
      "en": "Enjoy specialty Ugandan coffee with ready-to-use drip bags. Smooth and balanced, featuring fruity notes with hints of chocolate.",
      "ar": "استمتع بقهوة أوغندية مختصة بأظرف دريب جاهزة، تتميز بقوام متوازن ونكهات فاكهية مع لمسات من الشوكولاتة."
    },
    "price": 42,
    "category": "338025",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1791917348_a2f953b4-28c8-4f8f-a60d-cb6f8d428d7e.jpg",
    "kcal": 295,
    "tags": [
      "chef",
      "signature"
    ]
  },
  {
    "id": "3200054",
    "name": {
      "en": "Sharq Colombia Rosa – 5 Drip Bags",
      "ar": "شرق | أظرف قهوة كولومبيا روسا – 5 أظرف"
    },
    "description": {
      "en": "Specialty coffee envelopes from Colombia from the East, containing 5 individual envelopes to easily prepare your coffee at any time.",
      "ar": "أظرف قهوة مختصة من كولومبيا من شرق، تحتوي على 5 أظرف فردية لتحضير قهوتك بسهولة في أي وقت."
    },
    "price": 43,
    "category": "338025",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1794696561_a33a091a-cfec-427e-8a79-b68d2c9a8660.png",
    "kcal": 295,
    "tags": [
      "chef"
    ]
  },
  {
    "id": "3200056",
    "name": {
      "en": "Ash Al-Nawras – 5 Drip Bags",
      "ar": "أش | النورس – 5 أظرف قهوة"
    },
    "description": {
      "en": "Specialty coffee envelopes containing 5 envelopes, with hints of sugarcane, caramel and dark chocolate, with a balanced sweetness and creamy texture.",
      "ar": "أظرف قهوة مختصة تحتوي على 5 أظرف، بإيحاءات قصب السكر والكراميل والشوكولاتة الداكنة، مع حلاوة متوازنة وقوام كريمي."
    },
    "price": 27.99,
    "category": "338025",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1794696491_a33a08af-c884-4dc1-9d2a-7ab2ae3ef10f.png",
    "kcal": 295,
    "tags": [
      "chef"
    ]
  },
  {
    "id": "3200059",
    "name": {
      "en": "Riyadh | Jabal Al Fil - 5 Drip Bags",
      "ar": "الرياض | أظرف جبل الفيل 5 اظرف"
    },
    "description": {
      "en": "Enjoy specialty coffee inspired by Jabal Al Fil with ready-to-use drip bags. Smooth and balanced, featuring rich chocolate and fruity notes for a premium cup in minutes.",
      "ar": "استمتع بقهوة مختصة مستوحاة من جبل الفيل مع أظرف دريب جاهزة. تتميز بنكهة متوازنة ولمسات غنية من الشوكولاتة والفواكه، لتحضير كوب فاخر في دقائق."
    },
    "price": 35,
    "category": "338025",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1795111608_a343b2f9-71e1-4f2c-b173-92cbdafaed42.png",
    "kcal": 295,
    "tags": [
      "chef"
    ]
  },
  {
    "id": "3200066",
    "name": {
      "en": "Black Knight | Colombia Ronaldo-5 Drip Bags",
      "ar": "بلاك نايت | كولومبيا رونالدو 5 اظرف"
    },
    "description": {
      "en": "Enjoy premium Colombian specialty coffee with ready-to-use drip bags. Smooth and well-balanced.",
      "ar": "قهوة كولومبية مختصة مع أظرف دريب جاهزة، تتميز بمذاق ناعم ومتوازن مع لمسات من الكراميل."
    },
    "price": 38,
    "category": "338025",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1791918377_a2f959d6-5291-4eff-9a70-a0510bf1736c.jpeg",
    "kcal": 295,
    "tags": [
      "chef"
    ]
  },
  {
    "id": "3200067",
    "name": {
      "en": "Three Bean | Brazil Fazenda - 8 Drip Bags",
      "ar": "ثري بين | برازيل فازيندا 8 اظرف"
    },
    "description": {
      "en": "Enjoy premium Brazilian coffee from Fazenda farms with ready-to-use drip bags. Smooth and well-balanced, featuring chocolate and nutty notes.",
      "ar": "قهوة برازيلية مختصة من مزارع فازيندا، مع أظرف دريب جاهزة تمنحك كوبًا متوازنًا بنكهات الشوكولاتة والمكسرات."
    },
    "price": 48,
    "category": "338025",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1791918424_a2f95a1d-8fec-4d51-ad4e-7b9d99fe1775.jpg",
    "kcal": 295,
    "tags": [
      "chef"
    ]
  },
  {
    "id": "3200080",
    "name": {
      "en": "Japanese Drip Coffee (Brazil) 10 Drip Bags",
      "ar": "قهوة دريبو اليابانية (برازيل) 10أظرف"
    },
    "description": {
      "en": "Enjoy a smooth Brazilian coffee with ready-to-use Japanese drip sachets.",
      "ar": "استمتع بقهوة برازيلية ناعمة وسهلة التحضير مع أظرف الدريب اليابانية الجاهزة."
    },
    "price": 25.24,
    "category": "338025",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1791919086_a2f95e10-247d-480e-9a71-aea4f8edca62.jpg",
    "kcal": 295,
    "tags": [
      "chef"
    ]
  },
  {
    "id": "3200081",
    "name": {
      "en": "Japanese Drip Coffee (Mocha) 10 Drip Bags",
      "ar": "قهوة دريبو اليابانية (موكا) 10أظرف"
    },
    "description": {
      "en": "Enjoy a rich, smooth Mocha coffee with ready-to-use Japanese drip bags. Balanced chocolate and cocoa notes.",
      "ar": "قهوة موكا غنية وسهلة التحضير مع أظرف الدريب اليابانية الجاهزة. نكهة متوازنة بلمسات من الشوكولاتة والكاكاو."
    },
    "price": 25.24,
    "category": "338025",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1791919131_a2f95e53-cdd6-4216-924d-c0a5bd31934d.jpg",
    "kcal": 295,
    "tags": [
      "chef"
    ]
  },
  {
    "id": "3200083",
    "name": {
      "en": "Woods Ethiopia Auraga – 5 Drip Bags",
      "ar": "وودز | أظرف قهوة إثيوبيا أوراقا – 5 أظرف"
    },
    "description": {
      "en": "Specialty coffee envelopes from Ethiopia from Woods, containing 5 easy-to-prepare envelopes so you can enjoy your coffee at any time.",
      "ar": "أظرف قهوة مختصة من إثيوبيا من وودز، تحتوي على 5 أظرف سهلة التحضير لتستمتع بقهوتك في أي وقت."
    },
    "price": 42,
    "category": "338025",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1791919238_a2f95ef7-23ba-4f84-ab96-175abb7db4c1.png",
    "kcal": 295,
    "tags": [
      "chef"
    ]
  },
  {
    "id": "3200076",
    "name": {
      "en": "Kagura Organic Matcha Tea",
      "ar": "شاي ماتشا كاجورا اورجانيك 50ج"
    },
    "description": {
      "en": "Enjoy an authentic Japanese matcha experience with Kagura. This premium ceremonial-grade matcha features a vibrant green color, silky texture, and a smooth, well-balanced flavors.",
      "ar": "استمتع بتجربة ماتشا يابانية أصيلة مع كاجورا. يتميز هذا المسحوق الفاخر بلونه الأخضر الزاهي، وقوامه الناعم، ونكهته المتوازنة."
    },
    "price": 59.5,
    "category": "338027",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1795100141_a3436e9f-f4eb-47ef-b444-a058f2e79a80.png",
    "kcal": 320,
    "tags": [
      "bestseller",
      "chef",
      "signature"
    ]
  },
  {
    "id": "3200053",
    "name": {
      "en": "Oro Colombia Choco 1 kg",
      "ar": "اورو | تشوكو كولومبيا 1كيلو"
    },
    "description": {
      "en": "A specialty coffee from Colombia, featuring notes of caramel, chocolate, brown sugar and nuts with a balanced sweetness.",
      "ar": "قهوة مختصة من كولومبيا، تتميّز بإيحاءات الكراميل والشوكولاتة والسكر البني والمكسرات مع حلاوة متوازنة."
    },
    "price": 165,
    "category": "338029",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1794697531_a33a0ee1-ccd7-4fb0-afca-d2cd773a0b94.png",
    "kcal": 305,
    "tags": [
      "chef",
      "signature"
    ]
  },
  {
    "id": "3200055",
    "name": {
      "en": "Ethiopia Yirgacheffe Banko 250 g",
      "ar": "اثيوبيا يارقيتشف بانكو"
    },
    "description": {
      "en": "A specialty coffee from Ethiopia, characterized by hints of tropical fruits, pineapple, and distinctive floral touches.",
      "ar": "قهوة مختصة من إثيوبيا، تتميّز بإيحاءات الفواكه الاستوائية والأناناس ولمسات زهرية مميزة."
    },
    "price": 75,
    "category": "338029",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1794697602_a33a0f4e-c68c-4bae-b2ef-572afef5dc75.png",
    "kcal": 290,
    "tags": [
      "bestseller",
      "chef"
    ]
  },
  {
    "id": "3200071",
    "name": {
      "en": "Soil Ethiopia Chelchele 1 kg",
      "ar": "سويل | اثيوبيا تشيلتشلي 1 كجم"
    },
    "description": {
      "en": "Specialty coffee from Ethiopia from Sowell, weighing 1 kg, for coffee lovers looking for distinctive quality and a rich preparation experience.",
      "ar": "قهوة مختصة من إثيوبيا من سويل، بوزن 1 كجم، لعشّاق القهوة الباحثين عن جودة مميزة وتجربة تحضير غنية."
    },
    "price": 240.01,
    "category": "338029",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1795089262_a3432dc9-32ed-4e90-a3fb-c6cb351e7494.png",
    "kcal": 290,
    "tags": [
      "chef"
    ]
  },
  {
    "id": "3213284",
    "name": {
      "en": "Specialty Coffe",
      "ar": "قهوة مختصة"
    },
    "description": {
      "en": "A carefully selected specialty coffee from the finest crops, characterized by its high quality and rich, balanced flavours. Suitable for various coffee preparation methods, to give you a unique coffee experience in every cup.",
      "ar": "قهوة مختصة مختارة بعناية من أجود المحاصيل، تتميز بجودتها العالية ونكهاتها الغنية والمتوازنة. مناسبة لمختلف طرق تحضير القهوة، لتمنحك تجربة قهوة مميزة في كل فنجان."
    },
    "price": 0,
    "category": "338976",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1795089073_a3432ca7-554d-4341-9943-25d7fa92903e.png",
    "kcal": 290,
    "inquiry": true,
    "tags": [
      "signature"
    ]
  },
  {
    "id": "3213285",
    "name": {
      "en": "Commercial Espresso Blends",
      "ar": "بلندات الإسبريسو التجارية"
    },
    "description": {
      "en": "Customized espresso coffee blends, with a balanced blend suitable for cafes, restaurants and the hospitality sector, help provide consistent quality coffee in every cup.",
      "ar": "خلطات قهوة مخصصة لتحضير الإسبريسو، بمزيج متوازن يناسب المقاهي والمطاعم وقطاع الضيافة، وتساعد على تقديم قهوة بجودة متناسقة في كل فنجان."
    },
    "price": 0,
    "category": "338976",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1795088405_a34328ac-95c1-4038-9a2b-2f230b958051.png",
    "kcal": 310,
    "inquiry": true
  },
  {
    "id": "3213286",
    "name": {
      "en": "Decaf Coffee",
      "ar": "قهوة منزوعة الكافيين"
    },
    "description": {
      "en": "Decaffeinated coffee, suitable for coffee lovers who prefer to enjoy its distinctive taste and aroma with a very low caffeine content compared to regular coffee.",
      "ar": "قهوة منزوعة الكافيين، مناسبة لعشاق القهوة الذين يفضلون الاستمتاع بمذاقها ورائحتها المميزة مع محتوى منخفض جدًا من الكافيين مقارنة بالقهوة العادية."
    },
    "price": 0,
    "category": "338976",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1795088125_a3432700-da49-4fb1-bf09-fa3b17c913ba.png",
    "kcal": 280,
    "inquiry": true
  },
  {
    "id": "3213287",
    "name": {
      "en": "Ground Coffee",
      "ar": "قهوة مطحونة"
    },
    "description": {
      "en": "Ground coffee is suitable for coffee lovers. It has a rich aroma and distinctive flavor, and can be prepared in different ways depending on the degree of grinding and the type of preparation equipment.",
      "ar": "قهوة مطحونة مناسبة لعشاق القهوة، تتميز برائحتها الغنية ونكهتها المميزة، ويمكن تحضيرها بطرق مختلفة حسب درجة الطحن ونوع معدات التحضير."
    },
    "price": 0,
    "category": "338976",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1795087684_a3432460-8330-46f2-b5fa-1034ca5f154a.png",
    "kcal": 280,
    "inquiry": true
  },
  {
    "id": "3213288",
    "name": {
      "en": "Coffee Capsules",
      "ar": "كبسولات القهوة"
    },
    "description": {
      "en": "Practical coffee capsules for preparing a cup of coffee easily and quickly, with a rich flavor and distinctive aroma. Please ensure that the capsules are compatible with the coffee machine being used.",
      "ar": "كبسولات قهوة عملية لتحضير فنجان قهوة بسهولة وسرعة، بنكهة غنية ورائحة مميزة. يُرجى التأكد من توافق الكبسولات مع ماكينة القهوة المستخدمة."
    },
    "price": 0,
    "category": "338976",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1795087459_a3432308-fa44-44e2-8421-4e96eca0a4f9.png",
    "kcal": 300,
    "inquiry": true
  },
  {
    "id": "3213289",
    "name": {
      "en": "Instant Coffee",
      "ar": "قهوة سريعة التحضير"
    },
    "description": {
      "en": "Instant coffee, easy and quick to prepare, characterized by the distinctive smell and flavor of coffee, suitable for enjoying a cup of coffee at any time.",
      "ar": "قهوة سريعة التحضير، سهلة وسريعة الإعداد، تتميز برائحة القهوة ونكهتها المميزة، ومناسبة للاستمتاع بفنجان قهوة في أي وقت."
    },
    "price": 0,
    "category": "338976",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1795087446_a34322f6-0dc5-4aa2-bce4-e7c03af9f74f.png",
    "kcal": 350,
    "inquiry": true
  },
  {
    "id": "3213290",
    "name": {
      "en": "Cold Brew & Coffee Concentrates",
      "ar": "كولد برو ومركّزات القهوة"
    },
    "description": {
      "en": "Cold Pro coffee and coffee concentrates are a practical option for preparing cold coffee drinks easily, with the possibility of diluting the concentrate according to taste and presentation method.",
      "ar": "قهوة كولد برو ومركّزات القهوة، خيار عملي لتحضير مشروبات القهوة الباردة بسهولة، مع إمكانية تخفيف المركز حسب الذوق وطريقة التقديم."
    },
    "price": 0,
    "category": "338976",
    "image": "https://foodics-console-production.s3.eu-west-1.amazonaws.com/images/734465_1795086807_a3431f26-1e1f-4c0c-9122-e258d92ad630.png",
    "kcal": 2,
    "inquiry": true
  }
];
export const ITEM_MAP: Record<string, MenuItem> = Object.fromEntries(MENU_ITEMS.map((i) => [i.id, i]));
export function getCategory(id: string): Category { return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0]; }
export function getFoodicsProductUrl(item: Pick<MenuItem, "id" | "category" | "name">): string {
  const rawName = (item.name.ar || item.name.en).trim();
  const slug = rawName
    .replace(/[|&()–—/\\]+/g, " ")
    .trim()
    .replace(/\s+/g, "-");
  return `https://hajiss.foodics.online/menu/-${item.category}/${item.id}-${encodeURIComponent(slug)}`;
}
export const DELIVERY_FEE = 18;
export const FREE_DELIVERY_THRESHOLD = 150;
