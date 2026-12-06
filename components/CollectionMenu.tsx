"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function CollectionMenu({ categories }: { categories: { name: string; permalink: string }[] }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const path = usePathname();
  useEffect(() => { if (ref.current) ref.current.open = false; }, [path]);
  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !ref.current?.contains(event.target) && ref.current) ref.current.open = false;
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);
  return <details className="shop-details" ref={ref} onKeyDown={event => {
    if (event.key === "Escape" && ref.current) { ref.current.open = false; ref.current.querySelector("summary")?.focus(); }
  }}><summary>Collections</summary><div className="shop-panel"><p className="menu-label">FEATURED COLLECTIONS</p><Link href="/collections/life-is-tough">Life Is Tough</Link><Link href="/collections/brand-logos">TTG Logo Gear</Link><Link href="/collections/salute-the-truth">Salute the Truth</Link><p className="menu-label">SHOP BY GARMENT</p>{categories.map(c => <Link href={`/category/${c.permalink}`} key={c.permalink} onClick={() => { if (ref.current) ref.current.open = false; }}>{c.name.trim()}</Link>)}</div></details>;
}
