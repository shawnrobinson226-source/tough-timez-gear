import { products } from "@/lib/data";

// Curated presentation only; generated product data and original names remain intact.
export const collections = {
  "life-is-tough": { title: "Life Is Tough", intro: "The design at the heart of this TTG campaign. Choose the piece that fits your expression.", slugs: ["life-is-tough-hoodie", "life-is-tough", "life-is-tough-short-set"] },
  "brand-logos": { title: "TTG Logo Gear", intro: "Put the name front and center. Explore the TTG logo pieces.", slugs: ["brand-logo-jump-suits", "brand-logo-short-set"] },
  "salute-the-truth": { title: "Salute the Truth", intro: "A dedicated part of the Tough Timez Gear collection. Explore the Salute designs.", slugs: ["salute-rugby", "salute-pullover", "salute-windbreakers", "tough-timez-gear-bunch", "salute-bucket-hat", "the-big-captain-cap", "salute-shortset", "the-big-salute", "big-salute-shorts", "salute-soldier-caps"] },
};
export type CollectionSlug = keyof typeof collections;
export const collectionProducts = (slug: CollectionSlug) => collections[slug].slugs.map(s => products.find(p => p.slug === s)).filter(p => p !== undefined);
