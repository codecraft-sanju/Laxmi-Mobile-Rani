import React, { useEffect, useMemo, useRef, useState } from "react";

/**
 * Laxmi Mobile — Single-file Premium Demo (Offers++ Edition)
 * - Everything in ONE file
 * - Dark mode persisted
 * - Closeable Coupon Drawer (Backdrop + Close + Esc)
 * - Toasts + Dismissible Bottom Ribbon
 * - Clean Tailwind classes (no dynamic utility strings)
 */

const App = () => {
  /* ---------------- THEME ---------------- */
  const [dark, setDark] = useState(
    () => localStorage.getItem("lm_theme") === "dark" || !localStorage.getItem("lm_theme")
  );
  useEffect(() => {
    const root = document.documentElement;
    dark ? root.classList.add("dark") : root.classList.remove("dark");
    localStorage.setItem("lm_theme", dark ? "dark" : "light");
  }, [dark]);

  /* ---------------- OWNER ---------------- */
  const OWNER = useMemo(
    () => ({
      name: "Nag Ji",
      insta: "https://www.instagram.com/laxmi_mobile_/",
      avatar: "./nagji.jpg",
    }),
    []
  );

  /* ---------------- DATA ---------------- */
  const products = useMemo(
    () => [
      {
        id: 1,
        name: "Apple iPhone 15 Pro",
        brand: "Apple",
        price: 134900,
        mrp: 139900,
        rating: 4.8,
        category: "Smartphones",
        img: "https://tse3.mm.bing.net/th/id/OIP.aCRI9CLu5HjIeGr4YEodPAHaHa?pid=Api&P=0&h=220",
        tags: ["Bestseller", "New"],
      },
      {
        id: 2,
        name: "Samsung S24 Ultra",
        brand: "Samsung",
        price: 129999,
        mrp: 134999,
        rating: 4.7,
        category: "Smartphones",
        img: "https://image-us.samsung.com/us/smartphones/galaxy-s24/all-gallery/01_E3_TitaniumBlack_Lockup_1600x1200.jpg?$product-details-jpg$?$product-details-thumbnail-jpg$",
        tags: ["Flagship"],
      },
      {
        id: 3,
        name: "OnePlus 12R",
        brand: "OnePlus",
        price: 45999,
        mrp: 49999,
        rating: 4.5,
        category: "Smartphones",
        img: "https://tse1.mm.bing.net/th/id/OIP.LOt7NOa1I47v38YKqyBvFwHaFj?pid=Api&P=0&h=220",
        tags: ["Value"],
      },
      {
        id: 4,
        name: "Redmi Note 13 Pro",
        brand: "Xiaomi",
        price: 22999,
        mrp: 24999,
        rating: 4.4,
        category: "Smartphones",
        img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200&auto=format&fit=crop",
        tags: ["Hot"],
      },
      {
        id: 5,
        name: "Boat Airdopes 441",
        brand: "boAt",
        price: 1999,
        mrp: 2999,
        rating: 4.2,
        category: "Accessories",
        img: "https://static1.pocketlintimages.com/wordpress/wp-content/uploads/wm/2023/04/img_9663.JPG",
        tags: ["Budget"],
      },
      {
        id: 6,
        name: "Sony WH-1000XM5",
        brand: "Sony",
        price: 29990,
        mrp: 34990,
        rating: 4.9,
        category: "Accessories",
        img: "https://sm.mashable.com/mashable_in/photo/default/design_8d7n.jpg",
        tags: ["Premium"],
      },
      {
        id: 7,
        name: "20W Fast Charger",
        brand: "Laxmi",
        price: 899,
        mrp: 1299,
        rating: 4.1,
        category: "Chargers",
        img: "https://tse2.mm.bing.net/th/id/OIP.to7AbFPhVh37hXNGt_VvqwHaHa?pid=Api&P=0&h=220",
        tags: ["Fast Charge"],
      },
      {
        id: 8,
        name: "MagSafe Silicone Case",
        brand: "Laxmi",
        price: 1499,
        mrp: 1999,
        rating: 4.3,
        category: "Covers & Cases",
        img: "https://tse4.mm.bing.net/th/id/OIP.-yIK13zeFVETIe-e6p_G4wHaHa?pid=Api&P=0&h=220",
        tags: ["New Colors"],
      },
      {
        id: 9,
        name: "Realme Narzo 70",
        brand: "Realme",
        price: 14999,
        mrp: 16999,
        rating: 4.2,
        category: "Smartphones",
        img: "https://images.unsplash.com/photo-1519222970733-f546218fa6d7?q=80&w=1200&auto=format&fit=crop",
        tags: ["Budget King"],
      },
      {
        id: 10,
        name: "Power Bank 20000mAh",
        brand: "Mi",
        price: 1999,
        mrp: 2499,
        rating: 4.4,
        category: "Accessories",
        img: "https://m.media-amazon.com/images/I/61jpNXVv3vL._AC_SL1500_.jpg",
        tags: ["Essential"],
      },
    ],
    []
  );

  /* ---------------- SEARCH / FILTERS ---------------- */
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState("All");
  const [sortKey, setSortKey] = useState("featured");
  const minP = Math.min(...products.map((p) => p.price));
  const maxP = Math.max(...products.map((p) => p.price));
  const [price, setPrice] = useState(maxP);
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(products.map((p) => p.category)))],
    [products]
  );

  const filtered = useMemo(() => {
    let list = [...products];
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    if (activeCat !== "All") list = list.filter((p) => p.category === activeCat);
    list = list.filter((p) => p.price <= price);
    switch (sortKey) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        list.sort((a, b) => {
          const score = (p) =>
            (p.tags.includes("Bestseller") ? 3 : 0) +
            (p.tags.includes("New") ? 2 : 0) +
            p.rating / 5 +
            (1 - p.price / maxP);
          return score(b) - score(a);
        });
    }
    return list;
  }, [products, query, activeCat, price, sortKey, maxP]);

  /* ---------------- OFFER TICKER ---------------- */
  const offers = ["⚡ ₹5k Off — HDFC/ICICI", "♻️ Exchange Bonus ₹8k", "🚚 Same-Day Delivery (Rani)"];
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => (t + 1) % offers.length), 2600);
    return () => clearInterval(id);
  }, [offers.length]);

  /* ---------------- COUNTDOWN ---------------- */
  const [deadline] = useState(() => Date.now() + 1000 * 60 * 60 * 48);
  const [left, setLeft] = useState(deadline - Date.now());
  useEffect(() => {
    const id = setInterval(() => setLeft(deadline - Date.now()), 1000);
    return () => clearInterval(id);
  }, [deadline]);
  const fmt = (ms) => {
    if (ms <= 0) return "00:00:00";
    const s = Math.floor(ms / 1000);
    const h = String(Math.floor(s / 3600)).padStart(2, "0");
    const m = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
    const sec = String(s % 60).padStart(2, "0");
    return `${h}:${m}:${sec}`;
  };

  /* ---------------- COUPON DRAWER ---------------- */
  const [showCoupon, setShowCoupon] = useState(false);
  const coupon = { code: "WELCOME300", text: "Flat ₹300 OFF on billing above ₹9,999 (in-store)" };

  // Close on Esc
  useEffect(() => {
    const onEsc = (e) => e.key === "Escape" && setShowCoupon(false);
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  /* ---------------- BOTTOM SAVINGS RIBBON ---------------- */
  const [showRibbon, setShowRibbon] = useState(true);

  /* ---------------- TOAST ---------------- */
  const [toast, setToast] = useState(null);
  const pushToast = (msg = "Added to shortlist") => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  };

  /* ---------------- BACK TO TOP ---------------- */
  const upRef = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      if (!upRef.current) return;
      if (window.scrollY > 400)
        upRef.current.classList.remove("opacity-0", "pointer-events-none");
      else upRef.current.classList.add("opacity-0", "pointer-events-none");
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ---------------- HELPERS ---------------- */
  const toINR = (n) =>
    n.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

  // ✅ WhatsApp helpers (reusable)
  const waNumber = "917568045830";
  const openWA = (msg) =>
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`, "_blank");

  /* ---------------- UI ---------------- */
  return (
    <div className="min-h-screen scroll-smooth bg-gray-50 text-gray-800 dark:bg-[#0b1220] dark:text-gray-100 selection:bg-blue-200 dark:selection:bg-blue-600/40">
      {/* ANNOUNCEMENT BAR + OFFER TICKER */}
      <div className="sticky top-0 z-[60]">
        <div className="w-full bg-gradient-to-r from-emerald-500 via-blue-600 to-fuchsia-600 text-white text-center text-sm py-2">
          <span className="font-semibold">Festival Mega Sale</span> • Limited Time Offers Running!
        </div>
        <div className="w-full bg-white/80 dark:bg-white/5 backdrop-blur border-y border-black/5 dark:border-white/10">
          <div className="max-w-7xl mx-auto px-4 py-2 text-sm flex items-center gap-2 overflow-hidden">
            <span className="shrink-0">🔥 Offers:</span>
            <div className="relative h-6 overflow-hidden flex-1" aria-live="polite">
              {offers.map((o, i) => (
                <div
                  key={i}
                  className={`absolute inset-0 flex items-center transition-all duration-500 ${
                    i === tick ? "translate-y-0 opacity-100" : "-translate-y-8 opacity-0"
                  }`}
                >
                  {o}
                </div>
              ))}
            </div>
            <button
              onClick={() => setShowCoupon(true)}
              className="ml-auto text-xs px-3 py-1 rounded-full bg-blue-600 text-white hover:bg-blue-700"
              aria-haspopup="dialog"
            >
              Get Coupon
            </button>
          </div>
        </div>
      </div>

      {/* NAVBAR */}
      <header className="z-50 backdrop-blur bg-white/70 dark:bg-[#0b1220]/70 border-b border-black/5 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3">
          <Logo />
          <div>
            <h1 className="text-xl font-bold tracking-tight">Laxmi Mobile</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">📍 Pratap Bazar, Rani — 306115</p>
          </div>

          <div className="ml-auto hidden md:flex items-center gap-2 flex-1 max-w-xl">
            <div className="relative flex-1">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search phones, cases, chargers…"
                className="w-full rounded-xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 px-11 py-2.5 text-sm outline-none focus:ring-2 ring-blue-500"
                aria-label="Search products"
              />
              <span className="absolute left-3 top-2.5 text-gray-400">🔎</span>
            </div>
            <select
              value={sortKey}
              onChange={(e) => setSortKey(e.target.value)}
              className="rounded-xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 px-3 py-2 text-sm"
              aria-label="Sort products"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="rating">Top Rated</option>
            </select>
            <button
              onClick={() => setDark((d) => !d)}
              className="rounded-xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 px-3 py-2 text-sm"
              title="Toggle theme"
              aria-label="Toggle dark mode"
            >
              {dark ? "🌙" : "☀️"}
            </button>
          </div>

          {/* Mobile theme toggle */}
          <div className="md:hidden ml-auto">
            <button
              onClick={() => setDark((d) => !d)}
              className="rounded-xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 px-3 py-2 text-sm"
              aria-label="Toggle dark mode"
            >
              {dark ? "🌙" : "☀️"}
            </button>
          </div>
        </div>

        {/* Mobile search/sort */}
        <div className="md:hidden border-t border-black/5 dark:border-white/10 px-4 py-3 flex gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products…"
            className="flex-1 rounded-xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 px-3 py-2 text-sm outline-none"
            aria-label="Search products"
          />
          <select
            value={sortKey}
            onChange={(e) => setSortKey(e.target.value)}
            className="rounded-xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 px-3 py-2 text-sm"
            aria-label="Sort products"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Low → High</option>
            <option value="price-desc">High → Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </header>

      {/* HERO + TRUST BADGES */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700 dark:from-blue-700 dark:via-indigo-700 dark:to-fuchsia-700" />
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 items-center gap-8">
          <div className="text-center md:text-left">
            <p className="inline-flex items-center gap-2 text-xs tracking-wide uppercase bg-white/10 dark:bg-white/15 backdrop-blur px-3 py-1 rounded-full mb-3">
              💥 Festive Offers Live • Limited Time
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-white">
              Best mobile deals in <span className="underline decoration-yellow-300">Rani</span>
            </h2>
            <p className="text-white/90 mt-3">
              Exchange, EMI, instant bank discounts, and genuine accessories — sab kuch ek hi jagah.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:items-center">
              <a
                href="#offers"
                className="inline-flex justify-center items-center rounded-xl bg-yellow-300 text-black font-semibold px-5 py-3 hover:bg-yellow-200 transition"
              >
                See Offers
              </a>
              <a
                href="#shop"
                className="inline-flex justify-center items-center rounded-xl bg-white/20 text-white px-5 py-3 hover:bg-white/30 transition"
              >
                Shop Trending
              </a>
            </div>
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm text-white/90">
              <Badge>✓ No-Cost EMI</Badge>
              <Badge>✓ Exchange Bonus</Badge>
              <Badge>✓ Same-Day Delivery*</Badge>
              <Badge>✓ 1-Year Accessory Warranty</Badge>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden ring-1 ring-white/20 shadow-2xl">
              <img
                alt="mobiles"
                className="w-full h-full object-cover"
                src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1600&auto=format&fit=crop"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur rounded-2xl px-4 py-3 shadow-lg border border-black/5 dark:border-white/10">
              <p className="text-xs text-gray-600 dark:text-gray-300">Open Today</p>
              <p className="text-sm font-semibold">10:00 AM – 9:00 PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* BIG OFFER BANNERS */}
      <section id="offers" className="max-w-7xl mx-auto px-4 -mt-6 space-y-4">
        <div className="grid md:grid-cols-3 gap-4">
          <OfferCard title="Bank Offers" subtitle="Instant up to ₹5,000 OFF" pill="HDFC • ICICI • SBI">
            <span>Applicable on select models • T&C</span>
          </OfferCard>
          <OfferCard title="Exchange Bonus" subtitle="Get up to ₹8,000 Extra" pill="Bring old phone">
            <span>On-spot valuation • Best price</span>
          </OfferCard>
          <OfferCard title="No-Cost EMI" subtitle="Start from ₹1,999/mo" pill="All major banks">
            <span>Flexible tenure • 0% interest</span>
          </OfferCard>
        </div>
      </section>

      {/* DEAL OF THE DAY */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-gradient-to-r from-amber-200 via-yellow-200 to-amber-300 dark:from-amber-400/20 dark:via-yellow-400/20 dark:to-amber-300/20 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="text-xl md:text-2xl font-extrabold">Deal of the Day</h4>
            <p className="text-sm md:text-base text-gray-700 dark:text-gray-300">
              Extra ₹2,000 OFF on select smartphones • Limited stock
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs uppercase tracking-wide">Ends in</p>
            <p className="text-3xl md:text-4xl font-black tabular-nums">{fmt(left)}</p>
          </div>
          <a
            href="#shop"
            className="inline-flex items-center justify-center rounded-xl bg-black text-white dark:bg-white dark:text-black px-5 py-3 font-semibold"
          >
            Grab Now
          </a>
        </div>
      </section>

      {/* CATEGORY CHIPS */}
      <section className="max-w-7xl mx-auto px-4 pt-2">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCat(c)}
              className={`px-4 py-2 rounded-full text-sm border transition ${
                activeCat === c
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white/70 dark:bg-white/5 border-black/10 dark:border-white/10 hover:border-blue-400"
              }`}
            >
              {c}
            </button>
          ))}
          <div className="ml-auto hidden md:flex items-center gap-3 text-sm">
            <span>Max Price</span>
            <input
              type="range"
              min={minP}
              max={maxP}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-56 accent-blue-600"
            />
            <span className="font-semibold">{toINR(price)}</span>
          </div>
        </div>
      </section>

      {/* MOBILE FILTER ROW */}
      <section className="md:hidden max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center gap-3 text-sm">
          <span>Max Price</span>
          <input
            type="range"
            min={minP}
            max={maxP}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="flex-1 accent-blue-600"
          />
          <span className="font-semibold">{toINR(price)}</span>
        </div>
      </section>

      {/* SHOP GRID */}
      <section id="shop" className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-end gap-3 mb-6">
          <h3 className="text-2xl md:text-3xl font-bold">🔥 Trending Mobiles & Accessories</h3>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Showing <b>{filtered.length}</b> of {products.length}
          </span>
          <div className="ml-auto">
            <select
              value={sortKey}
              onChange={(e) => setSortKey(e.target.value)}
              className="rounded-xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 px-3 py-2 text-sm"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Low → High</option>
              <option value="price-desc">High → Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-black/10 dark:border-white/10 rounded-3xl">
            <p className="text-lg">No matches — try different filters/search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filtered.map((p) => (
              <article
                key={p.id}
                className="group relative rounded-2xl overflow-hidden bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 hover:border-blue-400 transition"
              >
                <div className="absolute left-3 top-3 z-10 flex gap-2">
                  {p.tags.slice(0, 2).map((t) => (
                    <span
                      key={t}
                      className="text-[11px] px-2 py-1 rounded-full bg-black/80 text-white dark:bg-white/20 border border-white/30"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-semibold leading-tight">{p.name}</h4>
                    <span className="text-xs px-2 py-1 rounded-full bg-blue-600 text-white">
                      {p.rating}★
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {p.brand} • {p.category}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-lg font-bold text-blue-700 dark:text-blue-300">
                      {toINR(p.price)}
                    </span>
                    <span className="text-sm line-through text-gray-400">{toINR(p.mrp)}</span>
                    <span className="text-xs font-medium text-green-600">
                      {Math.round(((p.mrp - p.price) / p.mrp) * 100)}% off
                    </span>
                  </div>

                  {/* ✅ WhatsApp Inquiry CTA */}
                  <div className="mt-4 flex gap-2">
                    <button
                      className="flex-1 rounded-xl bg-green-600 text-white py-2 text-sm font-semibold hover:bg-green-700"
                      onClick={() =>
                        openWA(
                          `Hi! I'm interested in ${p.name} at ${toINR(
                            p.price
                          )}. Is it in stock?`
                        )
                      }
                    >
                      WhatsApp Inquiry
                    </button>
                    <button
                      className="rounded-xl border border-black/10 dark:border-white/10 px-3 text-sm hover:border-blue-400"
                      aria-label="Add to wishlist"
                      onClick={() => pushToast("Saved to wishlist")}
                    >
                      ❤️
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* SERVICE HIGHLIGHTS STRIP */}
      <section className="max-w-7xl mx-auto px-4 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <ServiceCard emoji="🚚" title="Same-Day Delivery">
            Rani town coverage • T&C
          </ServiceCard>
          <ServiceCard emoji="🛠️" title="Quick Repairs">
            Screen • Battery • Camera
          </ServiceCard>
          <ServiceCard emoji="💳" title="EMI & PayLater">
            All major banks & wallets
          </ServiceCard>
          <ServiceCard emoji="🧾" title="GST Billing">
            Business invoices available
          </ServiceCard>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <Testimonials />

      {/* OWNER / ABOUT */}
      <section className="max-w-7xl mx-auto px-4 py-10" id="owner">
        <div className="rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 grid md:grid-cols-[260px_1fr]">
          <div className="p-6 md:p-8 flex flex-col items-center justify-center gap-3">
            <img
              src={OWNER.avatar}
              alt={`${OWNER.name} — Owner`}
              className="w-28 h-28 rounded-2xl object-cover ring-1 ring-black/10 dark:ring-white/10"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.src =
                  "https://ui-avatars.com/api/?name=Nag+Ji&background=0D8ABC&color=fff&size=256";
              }}
            />
            <div className="text-center">
              <p className="text-xs text-gray-500 dark:text-gray-400">Owner</p>
              <h5 className="text-lg font-extrabold">{OWNER.name}</h5>
            </div>
            <a
              href={OWNER.insta}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-violet-600 text-white px-4 py-2 text-sm font-semibold hover:opacity-90"
              aria-label="Open Instagram profile"
            >
              <span>Instagram</span> ↗
            </a>
          </div>
          <div className="p-6 md:p-10">
            <h4 className="text-2xl font-extrabold">Meet the Owner</h4>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Namaste! {OWNER.name} yahan — Laxmi Mobile ko 100% genuine stock, fair exchange value
              aur fast service ke liye jaana jaata hai. Offers, stock updates aur behind-the-store
              vibes ke liye Insta pe follow karo.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              <span className="px-3 py-1 rounded-full bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/10">
                Genuine Billing
              </span>
              <span className="px-3 py-1 rounded-full bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/10">
                Best Exchange
              </span>
              <span className="px-3 py-1 rounded-full bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/10">
                Same-Day Delivery
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* STORE CTA / MAP — EMBEDDED */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 grid md:grid-cols-2">
          <div className="p-6 md:p-10 bg-white/70 dark:bg-white/5">
            <h4 className="text-2xl font-extrabold">Visit Our Store</h4>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              📍 Pratap Bazar, Rani — Rajasthan 306115
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>• Mon–Sat: 10 AM – 9 PM • Sun: 11 AM – 7 PM</li>
              <li>• Free consultation: choose the right phone for your budget</li>
              <li>• Exchange old phone in minutes</li>
            </ul>
            <div className="mt-6 flex gap-3">
              <a
                href="https://wa.me/917568045830"
                className="rounded-xl bg-green-600 text-white px-5 py-3 font-semibold"
              >
                WhatsApp Us
              </a>
              <a
                href="#offers"
                className="rounded-xl border border-black/10 dark:border-white/10 px-5 py-3 font-semibold"
              >
                See Live Offers
              </a>
            </div>
          </div>

          {/* 🔁 Map iframe */}
          <div className="relative min-h-[260px] md:min-h-[320px]">
            <iframe
              title="Laxmi mobile Centre Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3605.6627757914825!2d73.30764907484239!3d25.349094625532445!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x394285a98e9fe709%3A0x6c1b662501fa91b!2sLaxmi%20mobile%20Centre!5e0!3m2!1sen!2sin!4v1762766476032!5m2!1sen!2sin"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
            />
            <div className="absolute bottom-4 right-4 bg-white/90 dark:bg-gray-900/90 px-4 py-2 rounded-lg text-sm shadow">
              Tap to navigate
            </div>
          </div>
          {/* 🔁 /Map iframe */}
        </div>
      </section>

      {/* FOOTER */}
      <footer
        id="contact"
        className="mt-4 border-t border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur"
      >
        <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
          {/* Left column replaced with Owner strip */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Logo small />
              <span className="font-bold text-lg">Laxmi Mobile</span>
            </div>
            <div className="flex items-center gap-3">
              <img
                src={OWNER.avatar}
                alt="Owner avatar"
                className="w-9 h-9 rounded-lg object-cover ring-1 ring-black/10 dark:ring-white/10"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://ui-avatars.com/api/?name=Nag+Ji&background=0D8ABC&color=fff&size=256";
                }}
              />
              <div className="text-sm">
                <p className="font-semibold leading-tight">{OWNER.name}</p>
                <a
                  href={OWNER.insta}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 dark:text-blue-300 hover:underline"
                >
                  @laxmi_mobile_
                </a>
              </div>
            </div>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
              📍 Pratap Bazar, Rani — Rajasthan 306115
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">📞 +91 98XX-XXX-045</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">✉️ support@laxmimobile.in</p>
          </div>

          <div>
            <h5 className="font-semibold mb-2">Store Hours</h5>
            <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-400">
              <li>Mon–Sat: 10:00 AM – 9:00 PM</li>
              <li>Sun: 11:00 AM – 7:00 PM</li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold mb-2">Why choose us?</h5>
            <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-400">
              <li>✓ Genuine products with warranty</li>
              <li>✓ Best exchange & EMI options</li>
              <li>✓ Quick repairs & same-day delivery</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-black/10 dark:border-white/10 py-4 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Laxmi Mobile • Demo UI
        </div>
      </footer>

      {/* FLOATING WHATSAPP + BACK TO TOP */}
      <a
        href="https://wa.me/917568045830"
        className="fixed bottom-5 left-5 z-50 w-12 h-12 rounded-full bg-green-600 text-white grid place-items-center shadow-lg hover:bg-green-700"
        title="Chat on WhatsApp"
        aria-label="Chat on WhatsApp"
      >
        ✆
      </a>
      <button
        ref={upRef}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-5 right-5 z-50 rounded-full bg-blue-600 text-white w-11 h-11 shadow-lg hover:bg-blue-700 transition opacity-0 pointer-events-none"
        title="Back to top"
        aria-label="Back to top"
      >
        ↑
      </button>

      {/* COUPON DRAWER (fixed) */}
      <div className={`fixed inset-0 z-[70] ${showCoupon ? "" : "pointer-events-none"}`} aria-hidden={!showCoupon}>
        {/* Backdrop */}
        <div
          onClick={() => setShowCoupon(false)}
          className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${
            showCoupon ? "opacity-100" : "opacity-0"
          }`}
        />
        {/* Bottom Sheet */}
        <div
          role="dialog"
          aria-modal="true"
          className={`
            absolute left-0 right-0 bottom-0 mx-auto max-w-2xl
            rounded-t-3xl border border-black/10 dark:border-white/10
            bg-white dark:bg-[#0f172a] p-6
            transform transition-transform duration-300
            ${showCoupon ? "translate-y-0" : "translate-y-full"}
          `}
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl grid place-items-center bg-blue-600 text-white">%</div>
            <div className="flex-1">
              <h5 className="text-xl font-bold">Grab Your Welcome Coupon</h5>
              <p className="text-sm text-gray-600 dark:text-gray-400">{coupon.text}</p>
              <div className="mt-3 flex items-center gap-2">
                <code className="px-3 py-2 rounded-lg bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/10 font-semibold">
                  {coupon.code}
                </code>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(coupon.code);
                    pushToast("Coupon copied");
                  }}
                  className="text-xs px-3 py-2 rounded-lg border border-black/10 dark:border-white/10 hover:border-blue-400"
                >
                  Copy
                </button>
              </div>
              <div className="mt-4 flex gap-2">
                <a
                  href="https://wa.me/917568045830"
                  className="rounded-xl bg-green-600 text-white px-4 py-2 text-sm"
                >
                  Redeem on WhatsApp
                </a>
                <button
                  onClick={() => setShowCoupon(false)}
                  className="rounded-xl border border-black/10 dark:border-white/10 px-4 py-2 text-sm"
                >
                  Close
                </button>
              </div>
              <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">*Apply at billing. T&C.</p>
            </div>
          </div>
        </div>
      </div>

      {/* STICKY SAVINGS RIBBON (dismissible) */}
      {showRibbon && (
        <div className="fixed bottom-0 inset-x-0 z-[55]">
          <div className="mx-auto max-w-7xl px-4 pb-3">
            <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-white/90 dark:bg-white/10 backdrop-blur p-3 flex items-center gap-3">
              <span className="text-lg">🎉</span>
              <p className="text-sm">
                Limited time: <b>Instant bank discounts</b> + <b>extra exchange bonus</b> on select
                models. Ping us on WhatsApp to lock the offer.
              </p>
              {/* ✅ fixed: prefilled WA Claim */}
              <a
                href={`https://wa.me/${waNumber}?text=${encodeURIComponent(
                  "I want to claim the bank + exchange offer."
                )}`}
                className="ml-auto px-3 py-2 rounded-lg bg-green-600 text-white text-sm font-semibold"
              >
                Claim
              </a>
              <button
                onClick={() => setShowRibbon(false)}
                className="px-3 py-2 rounded-lg border border-black/10 dark:border-white/10 text-sm"
                aria-label="Dismiss savings ribbon"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOAST */}
      {toast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[80]" aria-live="polite">
          <div className="px-4 py-2 rounded-xl bg-black text-white dark:bg-white dark:text-black shadow">
            {toast}
          </div>
        </div>
      )}
    </div>
  );
};

/* ----------- tiny inline “components” (still single-file) ----------- */
const Badge = ({ children }) => (
  <div className="rounded-xl bg-white/15 border border-white/30 text-white px-3 py-2 text-xs">
    {children}
  </div>
);

const OfferCard = ({ title, subtitle, pill, children }) => (
  <div className="rounded-2xl p-5 border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5">
    <div className="flex items-center justify-between gap-2">
      <h4 className="text-lg font-bold">{title}</h4>
      <span className="text-[11px] px-2 py-1 rounded-full bg-blue-600 text-white">{pill}</span>
    </div>
    <p className="text-2xl font-extrabold mt-1">{subtitle}</p>
    <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">{children}</div>
  </div>
);

const ServiceCard = ({ emoji, title, children }) => (
  <div className="rounded-2xl p-5 border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5">
    <div className="text-2xl">{emoji}</div>
    <h5 className="mt-1 font-semibold">{title}</h5>
    <p className="text-sm text-gray-600 dark:text-gray-400">{children}</p>
  </div>
);

const Testimonials = () => {
  const items = [
    { name: "Aman S.", text: "Best prices in Rani, exchange value bhi top. Same-day delivery mil gaya!", rating: 5 },
    { name: "Ritu M.", text: "Staff ne honest advice diya, EMI setup bina tension ke ho gaya.", rating: 5 },
    { name: "Karan P.", text: "Original accessories & quick repairs. Highly recommend.", rating: 4.5 },
  ];
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % items.length), 3500);
    return () => clearInterval(id);
  }, [items.length]);
  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <div className="rounded-2xl p-6 md:p-8 border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-xl md:text-2xl font-extrabold">What customers say</h4>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {idx + 1}/{items.length}
          </div>
        </div>
        <div className="relative min-h-[100px]">
          {items.map((t, i) => (
            <div
              key={i}
              className={`absolute inset-0 transition-all duration-500 ${
                i === idx ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <p className="text-lg">“{t.text}”</p>
              <div className="mt-3 text-sm text-gray-600 dark:text-gray-400">
                <span className="font-semibold">{t.name}</span> • {t.rating}★
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={`w-2.5 h-2.5 rounded-full ${
                i === idx ? "bg-blue-600" : "bg-black/20 dark:bg-white/20"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const Logo = ({ small = false }) => (
  <div
    className={`grid place-items-center rounded-xl bg-blue-600 text-white ${
      small ? "w-8 h-8" : "w-10 h-10"
    } shadow`}
    aria-hidden
  >
    <svg viewBox="0 0 24 24" className={small ? "w-4 h-4" : "w-5 h-5"} fill="currentColor">
      <path d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1 2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm0 2v16h10V4H7zm5 15.25a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5z" />
    </svg>
  </div>
);

export default App;
