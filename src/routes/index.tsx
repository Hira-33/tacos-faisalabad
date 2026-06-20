import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import heroTacos from "@/assets/hero-tacos.jpg";
import masalaFries from "@/assets/masala-fries.jpg";
import grilledWrap from "@/assets/grilled-wrap.jpg";
import tacoClassic from "@/assets/taco-classic.jpg";
import { Phone, MapPin, Clock, Star, Flame, Truck, ChefHat, Quote, Filter, ArrowUpDown } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tacos Faisalabad — Best Tacos, Wraps & Masala Fries in D Ground" },
      { name: "description", content: "Faisalabad's go-to taco spot. Sizzling tacos, grilled wraps and loaded masala fries in City Mall, D Ground. Rated 4.0★ by 67+ foodies." },
      { property: "og:title", content: "Tacos Faisalabad — Sizzling Tacos & Grilled Wraps" },
      { property: "og:description", content: "Bold flavors, fresh ingredients, served fast. Order tonight at City Mall, D Ground, Faisalabad." },
      { property: "og:image", content: heroTacos },
      { name: "twitter:image", content: heroTacos },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const menu = [
  { name: "Signature Tacos", price: "Rs 350", numericPrice: 350, img: tacoClassic, badge: "Most Loved", desc: "Spiced beef, melted cheddar, pico de gallo and fresh cilantro in a warm corn shell.", category: "popular" },
  { name: "Loaded Masala Fries", price: "Rs 250", numericPrice: 250, img: masalaFries, badge: "Crowd Favourite", desc: "Crispy fries smothered in masala chicken, chipotle mayo and herbs. Built to share.", category: "fries" },
  { name: "Grilled Chicken Wrap", price: "Rs 450", numericPrice: 450, img: grilledWrap, badge: "New", desc: "Charcoal-grilled chicken, smoky sauce and crunchy slaw rolled in a toasted tortilla.", category: "wraps" },
  { name: "Cheesy Fries Supreme", price: "Rs 300", numericPrice: 300, img: masalaFries, badge: "Hot Seller", desc: "Double layer of fries, molten cheese sauce, jalapeños and a drizzle of ranch.", category: "fries" },
  { name: "Beef Shawarma Wrap", price: "Rs 400", numericPrice: 400, img: grilledWrap, badge: "Chef's Pick", desc: "Slow-cooked beef strips, garlic toum, pickles and tahini in a warm pita wrap.", category: "wraps" },
  { name: "Spicy Chicken Burger", price: "Rs 380", numericPrice: 380, img: heroTacos, badge: "Trending", desc: "Crispy fried chicken, spicy mayo, coleslaw and pickles on a toasted brioche bun.", category: "popular" },
];

const reviews = [
  { name: "Hamza A.", text: "Best tacos and burgers!!! Must try. The masala fries are insane.", stars: 5 },
  { name: "Sara K.", text: "Quick service, generous portions and the wrap was packed with flavour.", stars: 4 },
  { name: "Bilal R.", text: "Hidden gem in D Ground. Coming back for those tacos every weekend.", stars: 5 },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <Marquee />
      <Menu />
      <Story />
      <Reviews />
      <Visit />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/60">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2">
          <span className="grid place-items-center w-9 h-9 rounded-full bg-gradient-hero shadow-glow">
            <Flame className="w-5 h-5 text-primary-foreground" />
          </span>
          <span className="font-display text-2xl tracking-wider">TACOS</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#menu" className="hover:text-foreground transition">Menu</a>
          <a href="#story" className="hover:text-foreground transition">Story</a>
          <a href="#reviews" className="hover:text-foreground transition">Reviews</a>
          <a href="#visit" className="hover:text-foreground transition">Visit</a>
        </nav>
        <a href="tel:+923111166621" className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold shadow-glow hover:brightness-110 transition">
          <Phone className="w-4 h-4" /> Order Now
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      <img src={heroTacos} alt="Three sizzling Mexican tacos with fresh salsa and lime" width={1600} height={1200} className="absolute inset-0 w-full h-full object-cover opacity-60" />
      <div className="absolute inset-0 bg-gradient-ember" />
      <div className="absolute inset-0 bg-background/30" />
      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center w-full">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 backdrop-blur px-4 py-1.5 text-xs uppercase tracking-widest text-muted-foreground mb-6">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" /> Now serving in D Ground, Faisalabad
          </div>
          <h1 className="text-6xl md:text-8xl leading-[0.9] mb-6">
            Tacos that <span className="text-gradient">hit different.</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-8 leading-relaxed">
            Hand-pressed shells, slow-cooked fillings, and salsa we make every morning. Faisalabad's flavour obsession lives at City Mall.
          </p>
          <div className="flex flex-wrap gap-4 mb-10">
            <a href="#menu" className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-3.5 font-semibold shadow-glow hover:brightness-110 transition">
              <Flame className="w-5 h-5" /> See the Menu
            </a>
            <a href="tel:+923111166621" className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 backdrop-blur px-7 py-3.5 font-semibold hover:bg-card transition">
              <Phone className="w-5 h-5" /> 0311 1166621
            </a>
          </div>
          <div className="flex items-center gap-8 text-sm">
            <Stat value="4.0★" label="67+ Reviews" />
            <div className="w-px h-10 bg-border" />
            <Stat value="15 min" label="Avg. Prep" />
            <div className="w-px h-10 bg-border" />
            <Stat value="Rs 1–1,500" label="Per person" />
          </div>
        </div>
        <div className="hidden lg:block relative animate-float">
          <div className="absolute -inset-10 bg-gradient-hero blur-3xl opacity-30 rounded-full" />
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-display text-3xl text-foreground">{value}</div>
      <div className="text-xs text-muted-foreground uppercase tracking-wider">{label}</div>
    </div>
  );
}

function Marquee() {
  const items = ["FRESH SALSA DAILY", "HAND-PRESSED SHELLS", "GRILLED OVER CHARCOAL", "OPEN 5 PM – LATE", "CITY MALL · D GROUND"];
  return (
    <div className="border-y border-border bg-card/40 overflow-hidden">
      <div className="flex gap-12 py-5 whitespace-nowrap animate-[marquee_30s_linear_infinite]">
        {[...items, ...items, ...items].map((t, i) => (
          <span key={i} className="font-display text-xl text-muted-foreground flex items-center gap-12">
            {t}
            <Flame className="w-4 h-4 text-primary" />
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-33.333%); } }`}</style>
    </div>
  );
}

function Menu() {
  const [activeFilter, setActiveFilter] = useState<"all" | "popular" | "fries" | "wraps">("all");
  const [priceSort, setPriceSort] = useState<"none" | "asc" | "desc">("none");

  const filteredMenu = useMemo(() => {
    let items = activeFilter === "all" ? menu : menu.filter((m) => m.category === activeFilter);
    if (priceSort === "asc") {
      items = [...items].sort((a, b) => a.numericPrice - b.numericPrice);
    } else if (priceSort === "desc") {
      items = [...items].sort((a, b) => b.numericPrice - a.numericPrice);
    }
    return items;
  }, [activeFilter, priceSort]);

  const filters = [
    { key: "all" as const, label: "All" },
    { key: "popular" as const, label: "Popular" },
    { key: "fries" as const, label: "Fries" },
    { key: "wraps" as const, label: "Wraps" },
  ];

  return (
    <section id="menu" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <p className="text-primary text-sm uppercase tracking-[0.3em] mb-3">The Menu</p>
            <h2 className="text-5xl md:text-7xl">Built for <span className="text-gradient">cravings.</span></h2>
          </div>
          <p className="text-muted-foreground max-w-md">Six icons. Zero shortcuts. Each plate is built to order with ingredients prepped fresh every single morning.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 mb-12">
          <div className="flex items-center gap-2 mr-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground uppercase tracking-wider">Filter</span>
          </div>
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              className={`rounded-full px-5 py-2 text-sm font-semibold border transition-all ${
                activeFilter === f.key
                  ? "bg-primary text-primary-foreground border-primary shadow-glow"
                  : "bg-card text-muted-foreground border-border hover:text-foreground hover:border-primary/40"
              }`}
            >
              {f.label}
            </button>
          ))}
          <button
            onClick={() =>
              setPriceSort((prev) => (prev === "none" ? "asc" : prev === "asc" ? "desc" : "none"))
            }
            className={`ml-auto inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold border transition-all ${
              priceSort !== "none"
                ? "bg-primary text-primary-foreground border-primary shadow-glow"
                : "bg-card text-muted-foreground border-border hover:text-foreground hover:border-primary/40"
            }`}
            aria-label="Sort by price"
          >
            <ArrowUpDown className="w-4 h-4" />
            Price {priceSort === "asc" ? "↑" : priceSort === "desc" ? "↓" : ""}
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {filteredMenu.map((item) => (
            <article key={item.name} className="group relative rounded-3xl bg-card border border-border overflow-hidden shadow-card hover:shadow-glow transition-all duration-500 hover:-translate-y-2">
              <div className="relative aspect-square overflow-hidden">
                <img src={item.img} alt={item.name} loading="lazy" width={800} height={800} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <span className="absolute top-4 left-4 rounded-full bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider px-3 py-1.5">{item.badge}</span>
                <span className="absolute top-4 right-4 rounded-full bg-accent text-accent-foreground text-xs font-bold uppercase tracking-wider px-3 py-1.5">{item.category}</span>
              </div>
              <div className="p-7">
                <div className="flex items-baseline justify-between mb-3">
                  <h3 className="text-2xl">{item.name}</h3>
                  <span className="font-display text-2xl text-primary">{item.price}</span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">{item.desc}</p>
                <a href="tel:+923111166621" className="inline-flex items-center gap-2 text-sm font-semibold text-foreground border-b border-primary pb-1 hover:gap-3 transition-all">
                  Order this <Flame className="w-4 h-4 text-primary" />
                </a>
              </div>
            </article>
          ))}
        </div>
        {filteredMenu.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">No items match this filter.</div>
        )}
      </div>
    </section>
  );
}

function Story() {
  const features = [
    { icon: ChefHat, title: "Made fresh", desc: "Salsas, marinades and sauces prepped in-house every morning." },
    { icon: Flame, title: "Charcoal grilled", desc: "Real flame, real char. The flavor you can't fake." },
    { icon: Truck, title: "Fast pickup", desc: "Order on the way. Ready in 15 minutes, packed hot." },
  ];
  return (
    <section id="story" className="py-28 px-6 bg-card/30 border-y border-border">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-primary text-sm uppercase tracking-[0.3em] mb-3">Our Story</p>
          <h2 className="text-5xl md:text-6xl mb-6">Born in Faisalabad. <span className="text-gradient">Obsessed with flavor.</span></h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-8">
            We started with one taco and one promise: never serve anything we wouldn't feed our family. Today our kitchen at City Mall, D Ground turns out the bold, smoky, hand-built tacos that locals queue for.
          </p>
          <div className="space-y-5">
            {features.map((f) => (
              <div key={f.title} className="flex gap-4">
                <div className="grid place-items-center w-12 h-12 rounded-2xl bg-primary/15 border border-primary/30 shrink-0">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">{f.title}</h4>
                  <p className="text-muted-foreground text-sm">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-card">
            <img src={tacoClassic} alt="Close up of a freshly built taco" loading="lazy" width={800} height={1000} className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-8 -left-8 rounded-2xl bg-background border border-border p-6 shadow-glow max-w-xs hidden md:block">
            <div className="flex items-center gap-1 mb-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-primary text-primary" />
              ))}
            </div>
            <p className="text-sm font-medium mb-1">"Best tacos in Faisalabad."</p>
            <p className="text-xs text-muted-foreground">— 67+ Google reviews</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary text-sm uppercase tracking-[0.3em] mb-3">The Word on the Street</p>
          <h2 className="text-5xl md:text-6xl">Faisalabad's <span className="text-gradient">favourite bite.</span></h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="rounded-3xl bg-card border border-border p-8 shadow-card hover:border-primary/40 transition">
              <Quote className="w-8 h-8 text-primary mb-5" />
              <p className="text-lg leading-relaxed mb-6">{r.text}</p>
              <div className="flex items-center justify-between">
                <span className="font-semibold">{r.name}</span>
                <div className="flex">
                  {Array.from({ length: r.stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section id="visit" className="py-28 px-6">
      <div className="max-w-6xl mx-auto rounded-3xl bg-gradient-hero p-1 shadow-glow">
        <div className="rounded-[calc(1.5rem-4px)] bg-background p-10 md:p-16 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl md:text-6xl mb-6">Come hungry.<br/><span className="text-gradient">Leave happy.</span></h2>
            <p className="text-muted-foreground text-lg mb-8">Walk in, take away or call ahead. We're cash only — and worth every rupee.</p>
            <a href="tel:+923111166621" className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-8 py-4 font-semibold shadow-glow hover:brightness-110 transition text-lg">
              <Phone className="w-5 h-5" /> Call to Order
            </a>
          </div>
          <div className="space-y-5">
            <InfoRow icon={MapPin} title="Find us" lines={["City Mall (pmart.pk)", "267, D Ground, Block B", "People's Colony No 1, Faisalabad 38000"]} />
            <InfoRow icon={Clock} title="Hours" lines={["Open daily · 5 PM – Late", "Closed now · Opens 5 PM"]} />
            <InfoRow icon={Phone} title="Call" lines={["0311 1166621"]} />
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({ icon: Icon, title, lines }: { icon: typeof MapPin; title: string; lines: string[] }) {
  return (
    <div className="flex gap-4 rounded-2xl border border-border p-5 bg-card/40">
      <div className="grid place-items-center w-11 h-11 rounded-xl bg-primary/15 border border-primary/30 shrink-0">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <div>
        <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1">{title}</div>
        {lines.map((l) => <div key={l} className="text-sm leading-snug">{l}</div>)}
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border py-10 px-6 text-sm text-muted-foreground">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="grid place-items-center w-7 h-7 rounded-full bg-gradient-hero">
            <Flame className="w-3.5 h-3.5 text-primary-foreground" />
          </span>
          <span className="font-display tracking-wider text-foreground">TACOS · FAISALABAD</span>
        </div>
        <div>© {new Date().getFullYear()} Tacos. Made with chilli & love.</div>
      </div>
    </footer>
  );
}
