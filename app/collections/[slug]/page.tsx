import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import ProductGrid from "@/components/ProductGrid";
import { collections, collectionProducts, type CollectionSlug } from "@/lib/collections";

export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(collections).map(slug => ({ slug })); }
export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const collection = collections[slug as CollectionSlug];
  return { title: `${collection?.title ?? "Collection"} | Tough Timez Gear`, description: collection?.intro };
}
export default async function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  if (!Object.hasOwn(collections, slug)) notFound();
  const collection = collections[slug as CollectionSlug];
  return <><nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/products">All gear</Link></nav><header className="collection-intro"><p className="eyebrow">TOUGH TIMEZ GEAR COLLECTION</p><h1 className="page-title">{collection.title}</h1><p>{collection.intro}</p></header><nav className="collection-tabs" aria-label="Featured collections">{Object.entries(collections).map(([key,c])=><Link key={key} href={`/collections/${key}`} aria-current={key===slug?"page":undefined}>{c.title}</Link>)}</nav><ProductGrid products={collectionProducts(slug as CollectionSlug)} /></>;
}
