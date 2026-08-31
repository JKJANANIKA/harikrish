/**
 * Master archive: every piece of work across all client projects,
 * organized by type of work (Videos, Banners, Collections, Branding).
 */

import yazhiliBanner1 from "@/assets/yazhili/banner_1.jpg";
import yazhiliBanner2 from "@/assets/yazhili/banner_2.jpg";
import yazhiliMaxi from "@/assets/yazhili/maxi_banner.jpg";
import yazhiliCol1 from "@/assets/yazhili/col_1.jpg";
import yazhiliCol2 from "@/assets/yazhili/col_2.jpg";
import yazhiliCol3 from "@/assets/yazhili/col_3.jpg";
import yazhiliCol4 from "@/assets/yazhili/col_4.jpg";
import yazhiliCol5 from "@/assets/yazhili/col_5.jpg";
import yazhiliCol6 from "@/assets/yazhili/col_6.jpg";
import pearlozeJuly from "@/assets/pearloze/july_banner.jpg";
import pearlozeYearEnd from "@/assets/pearloze/year_end_sale_banner.jpg";
import deepooEid from "@/assets/deepoo/eid_sale_banner.jpg";
import deepooJune from "@/assets/deepoo/june_3rd_week_banner.jpg";
import deepooMay from "@/assets/deepoo/may_3rd_banner.jpg";
import deepooApril from "@/assets/deepoo/april_offer_banner.jpg";
import pinkSharara from "@/assets/pinkstories/sharara_suit.jpg";
import pinkSale from "@/assets/pinkstories/pink_big_sale.jpg";
import reviashAug from "@/assets/reviash/aug_new_arrival.jpg";
import reviashNew from "@/assets/reviash/new_collection_banner.jpg";
import lifaSummer from "@/assets/lifa/summer_collection_banner.jpg";
import lifaUnisex from "@/assets/lifa/unisex_banner.jpg";
import lifaBoys from "@/assets/lifa/kids_boy_banner.jpg";
import wepixLogo from "@/assets/wepix/logo.jpg";

export type CategoryId = "videos" | "banners" | "collections" | "branding";

export const CATEGORIES: { id: CategoryId; label: string; blurb: string }[] = [
  { id: "videos", label: "Videos", blurb: "Short-form reels and motion edits cut for social feeds." },
  { id: "banners", label: "Banners", blurb: "Campaign and offer banners for web, social and paid ads." },
  { id: "collections", label: "Collections", blurb: "Lookbook and collection visuals shot and composed per drop." },
  { id: "branding", label: "Branding", blurb: "Logos and identity work built for consistent brand systems." },
];

export type ImageItem = {
  kind: "image";
  src: string;
  label: string;
  client: string;
  href: string;
  category: Exclude<CategoryId, "videos">;
};

export type VideoItem = {
  kind: "video";
  id: string;
  label: string;
  client: string;
  href: string;
  category: "videos";
};

export type ArchiveItem = ImageItem | VideoItem;

const img = (
  src: string,
  label: string,
  client: string,
  href: string,
  category: ImageItem["category"],
): ImageItem => ({ kind: "image", src, label, client, href, category });

const vid = (id: string, label: string, client: string, href: string): VideoItem => ({
  kind: "video",
  id,
  label,
  client,
  href,
  category: "videos",
});

export const ARCHIVE: ArchiveItem[] = [
  // --- Videos -------------------------------------------------------------
  vid("m6ad3nq7o1", "Reel 01", "Wepix", "/works/wepix"),
  vid("j759aurxiq", "Reel 02", "Wepix", "/works/wepix"),
  vid("xmexl10ofp", "Reel 03", "Wepix", "/works/wepix"),
  vid("u7qx28atth", "Reel 01", "Pinkstories", "/works/pinkstories"),
  vid("yje6veomx0", "Reel 02", "Pinkstories", "/works/pinkstories"),
  vid("qi8037qyj2", "Reel 03", "Pinkstories", "/works/pinkstories"),
  vid("656t5h4ek9", "Reel 01", "Reviash", "/works/reviash"),
  vid("b028mozdqu", "Reel 02", "Reviash", "/works/reviash"),
  vid("5yfr2tfr4l", "Reel 03", "Reviash", "/works/reviash"),
  vid("sx84iyqri7", "Reel 01", "Pearloze", "/works/pearloze"),
  vid("4m6pki0c9r", "Reel 02", "Pearloze", "/works/pearloze"),
  vid("yqlvkp1y1q", "Reel 01", "Lifa", "/works/lifa"),
  vid("h629oupf8p", "Reel 02", "Lifa", "/works/lifa"),

  // --- Banners ------------------------------------------------------------
  img(yazhiliBanner1, "Hero Banner / 01", "Yazhili", "/works/yazhili", "banners"),
  img(yazhiliBanner2, "Hero Banner / 02", "Yazhili", "/works/yazhili", "banners"),
  img(yazhiliMaxi, "Maxi Collection / Banner", "Yazhili", "/works/yazhili", "banners"),
  img(pearlozeJuly, "Gingham Fever / July", "Pearloze", "/works/pearloze", "banners"),
  img(pearlozeYearEnd, "End of Season Sale", "Pearloze", "/works/pearloze", "banners"),
  img(deepooEid, "Eid Special Sale", "Deepoo Designer", "/works/deepoo", "banners"),
  img(deepooJune, "Grace in Every Drape / June", "Deepoo Designer", "/works/deepoo", "banners"),
  img(deepooMay, "Akila Premium Designer / May", "Deepoo Designer", "/works/deepoo", "banners"),
  img(deepooApril, "Bigger Savings / April", "Deepoo Designer", "/works/deepoo", "banners"),
  img(pinkSharara, "Sharara Suit / Crepe Silk", "Pinkstories", "/works/pinkstories", "banners"),
  img(pinkSale, "Pink Big Sale / Upto 50%", "Pinkstories", "/works/pinkstories", "banners"),
  img(reviashAug, "Fresh Drops / August", "Reviash", "/works/reviash", "banners"),
  img(reviashNew, "These Sell Out Fast", "Reviash", "/works/reviash", "banners"),
  img(lifaSummer, "Summer Collections", "Lifa", "/works/lifa", "banners"),
  img(lifaUnisex, "Made for Every Adventure", "Lifa", "/works/lifa", "banners"),
  img(lifaBoys, "Tiny Trendsetters / Boys", "Lifa", "/works/lifa", "banners"),

  // --- Collections --------------------------------------------------------
  img(yazhiliCol1, "Kalyani / Collection", "Yazhili", "/works/yazhili", "collections"),
  img(yazhiliCol2, "Malar / Collection", "Yazhili", "/works/yazhili", "collections"),
  img(yazhiliCol3, "Neha / Collection", "Yazhili", "/works/yazhili", "collections"),
  img(yazhiliCol4, "Saindhavi / Collection", "Yazhili", "/works/yazhili", "collections"),
  img(yazhiliCol5, "Kayal / Collection", "Yazhili", "/works/yazhili", "collections"),
  img(yazhiliCol6, "Urvasi / Collection", "Yazhili", "/works/yazhili", "collections"),

  // --- Branding -----------------------------------------------------------
  img(wepixLogo, "Wepix / Logo & Identity", "Wepix", "/works/wepix", "branding"),
];

export const ARCHIVE_COVER = yazhiliBanner1;

export const countBy = (id: CategoryId) => ARCHIVE.filter((i) => i.category === id).length;
