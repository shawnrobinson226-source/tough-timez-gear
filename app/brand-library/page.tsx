import Image from "next/image";
import Link from "next/link";
import Picture from "@/components/Picture";
import { productImages } from "@/lib/data";
import { pictureData } from "@/lib/images";

export const metadata = { title: "The TTG Brand Library | Tough Timez Gear", description: "Explore the designs, logos, real-world presence and storytelling that make up Tough Timez Gear." };
const entries = [
  { title: "Life Is Tough", slug: "life-is-tough-hoodie", href: "/collections/life-is-tough", text: "The lead campaign design: a visible expression of TTG’s mental-toughness message." },
  { title: "The TTG name", slug: "brand-logo-jump-suits", href: "/collections/brand-logos", text: "The name stays recognizable across garments. Logo pieces bring Tough Timez Gear to the front." },
  { title: "Stay Fresh", slug: "campaign-tee", href: "/product/campaign-tee", text: "A familiar TTG phrase, expressed through its own graphic on the Campaign Tee." },
  { title: "Salute the Truth", slug: "salute-rugby", href: "/collections/salute-the-truth", text: "A dedicated collection identity within the wider Tough Timez Gear brand." },
];
export default function BrandLibrary() {
  return <article className="brand-library"><header className="story-heading"><p className="eyebrow">THE NAME. THE DESIGNS. THE PEOPLE.</p><h1>A home for<br />the TTG story.</h1><p className="story-deck">Explore the design language and the real-world presence behind the gear.</p></header><section className="library-grid" aria-label="TTG design families">{entries.map(e=><article key={e.title}><Link href={e.href}><Picture data={pictureData(productImages(e.slug)[0],{alt:e.title,sizes:"(max-width: 700px) 90vw, 45vw"})} /></Link><h2>{e.title}</h2><p>{e.text}</p><Link className="text-link" href={e.href}>Explore {e.title}</Link></article>)}</section><section className="library-presence"><Image src="/img/editorial/ttg-booth.webp" width={1080} height={810} alt="TTG’s actual vendor booth, displaying garments and a Larry standee" /><div><p className="eyebrow">TTG IN PERSON</p><h2>The gear has a place in the world.</h2><p>Garments, full outfits, brand visuals and Larry come together at the booth. This is part of the TTG experience alongside the online store.</p><a className="text-link" href="https://www.instagram.com/toughtimezgear/p/DfdIapAB-wU/" target="_blank" rel="noopener noreferrer">See the original TTG booth post</a></div></section><section className="library-records"><h2>Stories in the brand’s own world.</h2><div><Link href="/mission-statement"><h3>The mission</h3><p>Read the purpose and preserved original mission behind TTG.</p></Link><Link href="/tough-timez-gear-media"><h3>Newsflash TV &amp; Larry</h3><p>Watch the completed commercial and explore the existing video archive.</p></Link><a href="https://shoutoutatlanta.com/meet-shay-palmer-streetwear-brand-owner/" target="_blank" rel="noopener noreferrer"><h3>Shay’s founder interview</h3><p>Read the interview hosted by Shoutout Atlanta.</p></a></div></section></article>;
}
