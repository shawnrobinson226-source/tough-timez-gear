import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/data";
import CollectionMenu from "@/components/CollectionMenu";
export default function Header() {
 return <header className="store-header"><div className="wrapper store-header__inner"><Link className="store-logo" href="/" aria-label="Tough Timez Gear home"><Image src="/img/site/ttg-monogram.png" width={884} height={1181} alt="TTG monogram" priority /><span>TOUGH TIMEZ<br />GEAR</span></Link><nav className="store-nav" aria-label="Main navigation"><Link href="/products">Shop all</Link><CollectionMenu categories={site.categories} /><Link href="/mission-statement">Our story</Link></nav><Link className="store-search-link" href="/products#catalog-search">Search gear</Link></div></header>;
}
