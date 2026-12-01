import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Travel Library — Your storybooks, beautifully illustrated", description: "Transform travel photographs into illustrated storybooks.", icons: { icon: "/favicon.svg" } };
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#ffffff" };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
