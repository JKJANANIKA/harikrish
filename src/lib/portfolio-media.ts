import gBirthday from "@/assets/graphics/birthday_sale_banner.jpg";
import gBfDesktop from "@/assets/graphics/black_friday_sale_desktop.jpg";
import gBfSale from "@/assets/graphics/black_friday_sale.jpg";
import gDiwali from "@/assets/graphics/diwali_sale_banner.jpg";

import logoLabelPvr from "@/assets/logos/label_pvr_brand_board.png";
import logoLuxeLooks from "@/assets/logos/luxe_looks_brand_board.png";
import logoMadhavas from "@/assets/logos/madhavas_brand_board.png";

import thumbA1 from "@/assets/thumbnails/w48_a1.jpg";
import thumbA4 from "@/assets/thumbnails/w48_a4.jpg";
import thumbA5 from "@/assets/thumbnails/w48_a5.jpg";
import thumbA7 from "@/assets/thumbnails/w48_a7.jpg";
import thumbA9 from "@/assets/thumbnails/w48_a9.jpg";
import thumbA13 from "@/assets/thumbnails/w48_a13.jpg";
import thumb14 from "@/assets/thumbnails/w48_14.jpg";

import yBanner1 from "@/assets/yazhili/banner_1.jpg";
import yBanner2 from "@/assets/yazhili/banner_2.jpg";
import yMaxi from "@/assets/yazhili/maxi_banner.jpg";
import yCol1 from "@/assets/yazhili/col_1.jpg";
import yCol2 from "@/assets/yazhili/col_2.jpg";
import yCol3 from "@/assets/yazhili/col_3.jpg";
import yCol4 from "@/assets/yazhili/col_4.jpg";
import yCol5 from "@/assets/yazhili/col_5.jpg";
import yCol6 from "@/assets/yazhili/col_6.jpg";

import dEid from "@/assets/deepoo/eid_sale_banner.jpg";
import dJune from "@/assets/deepoo/june_3rd_week_banner.jpg";
import dMay from "@/assets/deepoo/may_3rd_banner.jpg";
import dApril from "@/assets/deepoo/april_offer_banner.jpg";

import pJuly from "@/assets/pearloze/july_banner.jpg";
import pYearEnd from "@/assets/pearloze/year_end_sale_banner.jpg";

import psSharara from "@/assets/pinkstories/sharara_suit.jpg";
import psSale from "@/assets/pinkstories/pink_big_sale.jpg";

import rAug from "@/assets/reviash/aug_new_arrival.jpg";
import rNew from "@/assets/reviash/new_collection_banner.jpg";

import lSummer from "@/assets/lifa/summer_collection_banner.jpg";
import lUnisex from "@/assets/lifa/unisex_banner.jpg";
import lBoys from "@/assets/lifa/kids_boy_banner.jpg";

import wepixLogo from "@/assets/wepix/logo.jpg";
import wbFit1 from "@/assets/weblanks/every_fit_1.jpg";
import wbFit2 from "@/assets/weblanks/every_fit_2.jpg";
import wbFit3 from "@/assets/weblanks/every_fit_3.jpg";
import wbFit4 from "@/assets/weblanks/every_fit_4.jpg";
import wbBeige from "@/assets/weblanks/crew_neck_beige.jpg";
import wbLavender from "@/assets/weblanks/crew_neck_lavender.jpg";
import wbWhiteBlue from "@/assets/weblanks/crew_neck_white_blue.jpg";
import wbRed from "@/assets/weblanks/crew_neck_red.jpg";
import wbMaroonBlack from "@/assets/weblanks/crew_neck_maroon_black.jpg";

export type MediaImage = {
  src: string;
  label: string;
  brand: string;
  href?: string;
  group?: "featured-banners" | "brand-banners" | "social-carousels" | "collections";
};

export type MediaVideo = {
  id: string;
  provider: "gdrive" | "wistia";
  label: string;
  brand: string;
  href?: string;
};

export const DRIVE_GRAPHICS_BANNERS: MediaImage[] = [
  {
    src: gDiwali,
    label: "Diwali Sale / Vacation Wear",
    brand: "Campaign Banner",
    group: "featured-banners",
  },
  {
    src: gBfSale,
    label: "Black Friday Sale / Hero Banner",
    brand: "Campaign Banner",
    group: "featured-banners",
  },
  {
    src: gBfDesktop,
    label: "Black Friday Sale Is Live / Desktop",
    brand: "Campaign Banner",
    group: "featured-banners",
  },
  {
    src: gBirthday,
    label: "Turns One! / Birthday Sale",
    brand: "Vihaag",
    group: "featured-banners",
  },
];

export const EXISTING_BRAND_BANNERS: MediaImage[] = [
  { src: yBanner1, label: "Hero Banner / 01", brand: "Yazhili", href: "/works/yazhili", group: "brand-banners" },
  { src: yBanner2, label: "Hero Banner / 02", brand: "Yazhili", href: "/works/yazhili", group: "brand-banners" },
  { src: yMaxi, label: "Maxi Collection", brand: "Yazhili", href: "/works/yazhili", group: "brand-banners" },
  { src: dEid, label: "Eid Special Sale", brand: "Deepoo Designer", href: "/works/deepoo", group: "brand-banners" },
  { src: dJune, label: "Grace in Every Drape", brand: "Deepoo Designer", href: "/works/deepoo", group: "brand-banners" },
  { src: dMay, label: "Akila Premium Designer", brand: "Deepoo Designer", href: "/works/deepoo", group: "brand-banners" },
  { src: dApril, label: "Bigger Purchases, Bigger Savings", brand: "Deepoo Designer", href: "/works/deepoo", group: "brand-banners" },
  { src: pJuly, label: "Gingham Fever / July", brand: "Pearloze", href: "/works/pearloze", group: "brand-banners" },
  { src: pYearEnd, label: "End of Season Sale", brand: "Pearloze", href: "/works/pearloze", group: "brand-banners" },
  { src: psSharara, label: "Sharara Suit / Crepe Silk", brand: "Pinkstories", href: "/works/pinkstories", group: "brand-banners" },
  { src: psSale, label: "Pink Big Sale / Upto 50%", brand: "Pinkstories", href: "/works/pinkstories", group: "brand-banners" },
  { src: rAug, label: "Fresh Drops / August", brand: "Reviash", href: "/works/reviash", group: "brand-banners" },
  { src: rNew, label: "These Sell Out Fast", brand: "Reviash", href: "/works/reviash", group: "brand-banners" },
  { src: lSummer, label: "Summer Collections", brand: "Lifa", href: "/works/lifa", group: "brand-banners" },
  { src: lUnisex, label: "Made for Every Adventure", brand: "Lifa", href: "/works/lifa", group: "brand-banners" },
  { src: lBoys, label: "Tiny Trendsetters / Boys", brand: "Lifa", href: "/works/lifa", group: "brand-banners" },
];

export const EXISTING_SOCIAL_CAROUSELS: MediaImage[] = [
  { src: wbFit2, label: "Every Fit. Your Way. / 01", brand: "WeBlanks", href: "/works/weblanks", group: "social-carousels" },
  { src: wbFit1, label: "Every Fit. Your Way. / 02", brand: "WeBlanks", href: "/works/weblanks", group: "social-carousels" },
  { src: wbFit3, label: "Every Fit. Your Way. / 03", brand: "WeBlanks", href: "/works/weblanks", group: "social-carousels" },
  { src: wbFit4, label: "Every Fit. Your Way. / 04", brand: "WeBlanks", href: "/works/weblanks", group: "social-carousels" },
  { src: wbBeige, label: "Crew Neck / Beige", brand: "WeBlanks", href: "/works/weblanks", group: "social-carousels" },
  { src: wbLavender, label: "Crew Neck / Lavender", brand: "WeBlanks", href: "/works/weblanks", group: "social-carousels" },
  { src: wbWhiteBlue, label: "Crew Neck / White, Royal Blue", brand: "WeBlanks", href: "/works/weblanks", group: "social-carousels" },
  { src: wbRed, label: "Crew Neck / Red", brand: "WeBlanks", href: "/works/weblanks", group: "social-carousels" },
  { src: wbMaroonBlack, label: "Crew Neck / Maroon, Black", brand: "WeBlanks", href: "/works/weblanks", group: "social-carousels" },
];

export const EXISTING_COLLECTIONS: MediaImage[] = [
  { src: yCol1, label: "Kalyani / Collection", brand: "Yazhili", href: "/works/yazhili", group: "collections" },
  { src: yCol2, label: "Malar / Collection", brand: "Yazhili", href: "/works/yazhili", group: "collections" },
  { src: yCol3, label: "Neha / Collection", brand: "Yazhili", href: "/works/yazhili", group: "collections" },
  { src: yCol4, label: "Saindhavi / Collection", brand: "Yazhili", href: "/works/yazhili", group: "collections" },
  { src: yCol5, label: "Kayal / Collection", brand: "Yazhili", href: "/works/yazhili", group: "collections" },
  { src: yCol6, label: "Ilakiya / Collection", brand: "Yazhili", href: "/works/yazhili", group: "collections" },
];

export const EXISTING_BRANDING_IMAGES: MediaImage[] = [
  { src: wepixLogo, label: "Wepix / Logo & Identity", brand: "Wepix", href: "/works/wepix", group: "collections" },
];

export const ALL_GRAPHICS_IMAGES: MediaImage[] = [
  ...DRIVE_GRAPHICS_BANNERS,
  ...EXISTING_BRAND_BANNERS,
  ...EXISTING_SOCIAL_CAROUSELS,
  ...EXISTING_COLLECTIONS,
  ...EXISTING_BRANDING_IMAGES,
];

export const DRIVE_LOGO_BOARDS: MediaImage[] = [
  {
    src: logoLabelPvr,
    label: "Label PVR / Brand Identity Board",
    brand: "Celebrating Femininity",
  },
  {
    src: logoLuxeLooks,
    label: "Luxe Looks / Brand Identity Board",
    brand: "The Princess Salon & Academy",
  },
  {
    src: logoMadhavas,
    label: "Madhavas / Brand Identity Board",
    brand: "The Design Studio",
  },
];

export const DRIVE_AI_VIDEOS: MediaVideo[] = [
  {
    id: "1TFjL2YQkMrV0ofNUEMCCHppEX10D0Hhj",
    provider: "gdrive",
    label: "AI Gold Earring / Ad Film",
    brand: "AI Commercial",
  },
  {
    id: "13yJ4ga6XN_zMR4y6nQxjUWDHaVWvOJa8",
    provider: "gdrive",
    label: "AI Mixed Campaign / Ad",
    brand: "AI Commercial",
  },
  {
    id: "1gTd9lKCW5u2DrYJYF89sdFR7ad8V4Gpi",
    provider: "gdrive",
    label: "Black Friday Sale / AI Ad",
    brand: "AI Commercial",
  },
  {
    id: "1cP-3op5zEe910zvIwQbQUnJeVKsrb6eT",
    provider: "gdrive",
    label: "Sarvavidhya Fest 2026 / AI Promo",
    brand: "Event Film",
  },
];

export const DRIVE_REEL_VIDEOS: MediaVideo[] = [
  { id: "1WC2ZWZySsnM6ungyqN57-c-Tym9ie2ep", provider: "gdrive", label: "Sea Meadow Tiered Dress / Ad 01", brand: "Fashion Ad" },
  { id: "1HLQZWEZx4NZ6hbotFn-zbAJcYJpHYq5N", provider: "gdrive", label: "Mixed Campaign / Ad 04", brand: "Social Ad" },
  { id: "1kM8biRc1ElVp78GGIxqPrdcPsstfYdWi", provider: "gdrive", label: "Aqua Flow Co-ords Set", brand: "Fashion Reel" },
  { id: "1STvIA11SfP1x6c1wRBwbZDVIF9B6ULyS", provider: "gdrive", label: "Black Friday / Picking Up Edit", brand: "Promo Edit" },
  { id: "1bg8koyz_uSSRDarC5CTscsL--Fj0Z-Gp", provider: "gdrive", label: "Birthday Sale / Promo Reel", brand: "Campaign Edit" },
  { id: "105eczwY2lDxZm1VBN_87ghz5aMJRbmsS", provider: "gdrive", label: "Black Friday Sale / Mixed Ad", brand: "Performance Ad" },
  { id: "13A7yE_2HDZthn6JaG3VGEljf89VPWQo7", provider: "gdrive", label: "Blue Tara Top / Ad Cut", brand: "Fashion Ad" },
  { id: "1otGMJ5nxpOAGoa11om7PR31Hm1QT7cGn", provider: "gdrive", label: "Cherry Red Gingham Dress", brand: "Fashion Reel" },
  { id: "1H7CiIggh50aZbOh7IOzfksHmJ3t1KFWx", provider: "gdrive", label: "Founder Content / Script 02", brand: "Talking Head" },
  { id: "1hYhwMrDqQO5Om4jFRFQ8Z8p6_mYLybd2", provider: "gdrive", label: "Founder Story / Captioned Reel", brand: "Story Edit" },
  { id: "1Hvm6_JkxI9-jLF9oV4rsRWAHz2gTfjQi", provider: "gdrive", label: "Green Dress / Re-Edit", brand: "Fashion Reel" },
  { id: "1uvxasN3PwT8MbzD2OEFHavxyYzaMFZIx", provider: "gdrive", label: "Hanger Transition / Reel", brand: "Motion Cut" },
  { id: "1RL5BE-FpNC3TzYhipnsmypAz8t5in92-", provider: "gdrive", label: "Luna Three-Piece Set", brand: "Fashion Reel" },
  { id: "1CPs4cJkhwA9CZ4BUXlaJ9_dayJEdoDK4", provider: "gdrive", label: "Mixed Brand / Ad Reel", brand: "Performance Ad" },
  { id: "1dzbzr_4skCB-1kcY2FM0mfbdOGjqXIYu", provider: "gdrive", label: "Summer Collection / Mixed Ad", brand: "Seasonal Ad" },
  { id: "1JAH_SYkHa7obY-UsMRRzYAfONnSJvI3y", provider: "gdrive", label: "Sunset Top / Product Reel", brand: "Fashion Reel" },
  { id: "1lWXtSJYp-_Qq9cAdwi251DAsqj11Z78D", provider: "gdrive", label: "Tara Top / Making Video", brand: "BTS Reel" },
  { id: "1h496nJEnXwSCljIktxUjhwevUuzGCGB6", provider: "gdrive", label: "Twin Styling / Reel 02", brand: "Fashion Reel" },
];

export const EXISTING_WISTIA_VIDEOS: MediaVideo[] = [
  { id: "m6ad3nq7o1", provider: "wistia", label: "Reel 01", brand: "Wepix", href: "/works/wepix" },
  { id: "j759aurxiq", provider: "wistia", label: "Reel 02", brand: "Wepix", href: "/works/wepix" },
  { id: "xmexl10ofp", provider: "wistia", label: "Reel 03", brand: "Wepix", href: "/works/wepix" },
  { id: "yqlvkp1y1q", provider: "wistia", label: "Reel 01", brand: "Lifa", href: "/works/lifa" },
  { id: "h629oupf8p", provider: "wistia", label: "Reel 02", brand: "Lifa", href: "/works/lifa" },
  { id: "u7qx28atth", provider: "wistia", label: "Reel 01", brand: "Pinkstories", href: "/works/pinkstories" },
  { id: "yje6veomx0", provider: "wistia", label: "Reel 02", brand: "Pinkstories", href: "/works/pinkstories" },
  { id: "qi8037qyj2", provider: "wistia", label: "Reel 03", brand: "Pinkstories", href: "/works/pinkstories" },
  { id: "656t5h4ek9", provider: "wistia", label: "Reel 01", brand: "Reviash", href: "/works/reviash" },
  { id: "b028mozdqu", provider: "wistia", label: "Reel 02", brand: "Reviash", href: "/works/reviash" },
  { id: "5yfr2tfr4l", provider: "wistia", label: "Reel 03", brand: "Reviash", href: "/works/reviash" },
  { id: "sx84iyqri7", provider: "wistia", label: "Reel 01", brand: "Pearloze", href: "/works/pearloze" },
  { id: "4m6pki0c9r", provider: "wistia", label: "Reel 02", brand: "Pearloze", href: "/works/pearloze" },
];

export const ALL_VIDEO_EDITING_VIDEOS: MediaVideo[] = [
  ...DRIVE_REEL_VIDEOS,
  ...EXISTING_WISTIA_VIDEOS,
];

export const DRIVE_THUMBNAIL_IMAGES: MediaImage[] = [
  { src: thumbA1, label: "Edit Your Stories Now! / Reel Cover", brand: "Social Thumbnail" },
  { src: thumbA4, label: "1 Reel = 5 Chances / Trial Reels", brand: "Social Thumbnail" },
  { src: thumbA5, label: "Meta Changed Your Pixel! / Reel Cover", brand: "Social Thumbnail" },
  { src: thumbA7, label: "Which Creative Is Winning? / Meta Ads", brand: "Social Thumbnail" },
  { src: thumbA9, label: "Stop Editing Your Ads / Algorithm Hook", brand: "Social Thumbnail" },
  { src: thumbA13, label: "98% Left Without Buying / Retargeting", brand: "Social Thumbnail" },
  { src: thumb14, label: "Stop Targeting Only Metros / D2C Growth", brand: "Social Thumbnail" },
];

export function getVideoEmbedUrl(video: MediaVideo): string {
  if (video.provider === "gdrive") {
    return `https://drive.google.com/file/d/${video.id}/preview`;
  }
  return `https://fast.wistia.net/embed/iframe/${video.id}?seo=true&videoFoam=true`;
}

export function getVideoExternalUrl(video: MediaVideo): string {
  if (video.provider === "gdrive") {
    return `https://drive.google.com/file/d/${video.id}/view`;
  }
  return `https://siddarthsidhu352.wistia.com/medias/${video.id}`;
}
