"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import en from "@/lib/content";
import { Logo } from "./Art";
export default function Nav() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-20 border-b border-white/10 bg-base/70 backdrop-blur-lg">
    <nav className="wrap flex flex-wrap items-center justify-between py-3" aria-label="Main">
      <a href="#home" className="text-sm"><Logo/></a>
      <button className="xl:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
      <div className={`${open ? "flex" : "hidden"} w-full flex-col gap-4 py-4 text-sm xl:flex xl:w-auto xl:flex-row xl:items-center xl:py-0`}>
        {en.nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="text-soft hover:text-green">{label}</a>)}
        <a href="#solutions" onClick={() => setOpen(false)} className="primary !py-2">Explore Solutions →</a>
      </div>
    </nav>
  </header>;
}
