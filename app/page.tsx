import { Cpu, ShoppingCart, Route, Store, Building2, AppWindow, Lightbulb, User } from "lucide-react";
import en, { config } from "@/lib/content";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { Logo, Roots, Roads } from "@/components/Art";

const appIcons = [Cpu, ShoppingCart, Route, Store];
const featureIcons = [Cpu, Building2, AppWindow, Lightbulb];

function AppButton({ id }: { id: string }) {
  if (id === "iot") return <a href={config.iot} className="ghost">Learn More</a>;
  if (id === "imihanda") return <a href={config.imihanda} className="primary">Launch Imihanda</a>;
  return <button disabled className="btn cursor-not-allowed border border-white/15 text-soft hover:shadow-none">Coming Soon</button>;
}

export default function Home() {
  return <><Nav/><main>
    <section id="home" className="wrap section grid items-center gap-10 lg:grid-cols-2">
      <div>
        <h1 className="text-5xl font-bold leading-tight tracking-tight md:text-6xl">Growing Innovation<br/>From the Roots.</h1>
        <p className="mt-5 text-xl text-green">Building Rwanda&apos;s Digital Future Through Smart Technologies.</p>
        <p className="mt-4 text-soft">Urwiri Technologies is a Rwanda-based technology company focused on developing innovative digital applications, intelligent IoT solutions, and smart infrastructure technologies.</p>
        <p className="mt-3 text-soft">Our mission is to transform everyday challenges into powerful digital solutions.</p>
        <div className="mt-8 flex flex-wrap gap-3"><a href="#solutions" className="primary">Explore Our Solutions</a><a href="#apps" className="ghost">Discover Quick Apps</a></div>
      </div>
      <Roots/>
    </section>

    <section id="about" className="section bg-deep"><Reveal className="wrap grid gap-10 md:grid-cols-2">
      <div><h2 className="h2">Rooted in Innovation.<br/>Driven by Technology.</h2>
        <p className="mt-5 text-soft">At Urwiri Technologies, we believe that great innovations grow from strong foundations. Based in Rwanda, we develop innovative technology solutions that simplify processes, improve connectivity, and support digital transformation.</p>
        <p className="mt-3 text-soft">Our solutions focus on connecting people, systems, and infrastructure through technology.</p></div>
      <div className="space-y-4">
        {[["Mission","To create accessible, intelligent, and practical digital solutions that empower communities and businesses."],["Vision","To become a leading African technology innovator delivering smart, connected, and sustainable solutions."]].map(([t, d]) =>
          <div key={t} className="glass p-6"><h3 className="text-xl text-green">{t}</h3><p className="mt-2 text-soft">{d}</p></div>)}
      </div>
    </Reveal></section>

    <div id="solutions">
    <section id="apps" className="wrap section"><Reveal>
      <h2 className="h2">Quick Apps</h2><p className="mt-3 text-soft">Smart Digital Solutions. Built for Real-World Challenges.</p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {en.apps.map((a, i) => { const Icon = appIcons[i], ready = a.id === "imihanda";
          return <article key={a.id} className={`glass flex flex-col p-6 transition hover:-translate-y-1 ${ready ? "!border-green shadow-[0_0_35px_rgba(0,230,118,.3)]" : "hover:!border-cyan/60"}`}>
            <div className="flex items-center justify-between"><Icon className="text-cyan" size={32} aria-hidden/>
              <span className={`rounded-full px-3 py-1 text-xs ${ready ? "bg-green font-bold text-base motion-safe:animate-pulse" : "bg-white/10 text-soft"}`}>{a.status}</span></div>
            <h3 className="mt-5 text-xl">{a.name}</h3>{a.tag && <p className="text-sm text-green">{a.tag}</p>}
            <p className="mb-6 mt-3 flex-1 text-sm text-soft">{a.text}</p><AppButton id={a.id}/>
          </article>; })}
      </div>
    </Reveal></section>
    </div>

    <section id="innovation" className="section bg-deep"><Reveal className="wrap">
      <h2 className="h2">Connecting Ideas.<br/>Powering Tomorrow.</h2>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {en.features.map(([t, d], i) => { const Icon = featureIcons[i];
          return <div key={t} className="glass p-6"><Icon className="text-green" size={30} strokeWidth={1.25} aria-hidden/><h3 className="mt-4 text-lg">{t}</h3><p className="mt-2 text-sm text-soft">{d}</p></div>; })}
      </div>
    </Reveal></section>

    <section className="wrap section" aria-labelledby="featured"><Reveal className="glass grid items-center gap-8 p-6 md:grid-cols-2 md:p-10">
      <div><h2 id="featured" className="text-lg text-cyan">Featured Innovation</h2>
        <p className="mt-4 font-bold text-green">IMIHANDA · READY</p>
        <h3 className="h2 mt-2">Smarter Roads.<br/>Connected Future.</h3>
        <p className="my-6 text-soft">Discover Imihanda, a digital solution from Urwiri Technologies exploring the possibilities of smart, technology-enabled road systems.</p>
        <a href={config.imihanda} className="primary">Explore Imihanda →</a></div>
      <Roads/>
    </Reveal></section>

    <section className="section bg-deep"><Reveal className="wrap"><h2 className="h2">Leadership</h2>
      <div className="glass mt-8 flex flex-col items-center gap-6 p-8 sm:flex-row">
        <div className="grid h-36 w-36 shrink-0 place-items-center rounded-full border-2 border-dashed border-green/60" role="img" aria-label="Portrait placeholder"><User size={56} className="text-soft"/></div>
        <div><h3 className="text-2xl">Philemon Shikamusenge</h3><p className="text-green">Founder, Owner &amp; CEO, Urwiri Technologies</p>
          <p className="mt-3 max-w-xl text-soft">Leading Urwiri Technologies with a vision of building innovative digital solutions and advancing technology-driven development in Rwanda.</p></div>
      </div>
    </Reveal></section>

    <section id="contact" className="wrap section grid gap-10 md:grid-cols-2">
      <div><h2 className="h2">Let&apos;s Build the Future Together.</h2>
        <p className="my-5 text-soft">Have a project, partnership opportunity, or innovative idea? Connect with Urwiri Technologies and let&apos;s explore what technology can make possible.</p>
        <p>Rwanda 🇷🇼</p>
        <ul className="mt-5 space-y-2 text-soft">{config.contacts.map(([label, value, prefix]) =>
          <li key={label}>{label}: {value ? <a className="text-cyan" href={`${prefix}${value}`}>{value}</a> : "to be added"}</li>)}</ul></div>
      <ContactForm/>
    </section>
  </main>

  <footer className="border-t border-white/10 bg-deep py-12 text-sm text-soft">
    <div className="wrap grid gap-8 md:grid-cols-4">
      <div className="text-white"><Logo/><p className="mt-3 text-soft">{en.slogan}</p></div>
      <nav aria-label="Quick links"><h2 className="mb-2 text-white">Quick Links</h2>{en.nav.filter(n => n[1] !== "solutions").map(([l, id]) => <a key={id} href={`#${id}`} className="block py-1">{l.replace(" Us", "")}</a>)}</nav>
      <div><h2 className="mb-2 text-white">Solutions</h2>{["I.O.T","Procurement","Imihanda","Store"].map(s => <a key={s} href="#apps" className="block py-1">{s}</a>)}</div>
      <p>Founder &amp; CEO:<br/>Philemon Shikamusenge<br/><br/>Location: Rwanda</p>
    </div>
    <p className="wrap mt-8">© Urwiri Technologies. All Rights Reserved.</p>
  </footer></>;
}
