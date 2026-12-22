import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import "./globals.css";
const display = Sora({ subsets: ["latin"], variable: "--display" });
const body = Inter({ subsets: ["latin"], variable: "--body" });
export const metadata: Metadata = {
  title: "Urwiri Technologies | Growing Innovation From the Roots",
  description: "Rwanda-based technology company building digital applications, IoT solutions and smart infrastructure.",
  openGraph: { title: "Urwiri Technologies", description: "Building Rwanda's digital future through smart technologies.", locale: "en_RW", type: "website" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${display.variable} ${body.variable}`}><body>{children}</body></html>;
}
