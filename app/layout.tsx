import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { previewNotice } from "@/lib/storefront";
import "./globals.css";
import "./storefront.css";
export const metadata: Metadata = {
 metadataBase: new URL("http://localhost:3100"),
 title: "Tough Timez Gear | Stay Fresh",
 description: "Tough Timez Gear. Live Free, True & Unique. Discover tees, hoodies and matching sets.",
 robots: { index: false, follow: false },
};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>) {
 return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><div className="preview-notice">{previewNotice}</div><Header /><main className="content" id="main"><div className="wrapper">{children}</div></main><Footer /></body></html>;
}
