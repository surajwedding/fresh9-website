"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { FaInstagram } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import {
  Leaf,
  ChevronDown,
} from "lucide-react";

const products = [
  { name: "Seasonal Fruit Bowl", price: "₹129", desc: "300g fresh seasonal fruits, seeds on top", badge: "Fresh & Light", image: "/images/fresh-fruit-bowl.png" },
  { name: "Banana Peanut Overnight Oats", price: "₹129", desc: "Oats, banana, peanut butter — filling & tasty", badge: "Filling", image: "/images/overnight-oats.png" },
  { name: "Sprout Chaat Bowl", price: "₹99", desc: "Moong-chana sprouts, cucumber, chaat masala, lemon", badge: "Protein", image: "/images/fresh-start-combo.png" },
  { name: "Assam Black Rice Pudding", price: "₹129", desc: "Black rice, coconut milk, jaggery — weekend special", badge: "Signature", image: "/images/power-morning-combo.png" },
  { name: "Green Glow", price: "₹79", desc: "Cucumber + Mint + Kaji Nemu", badge: "Fresh", image: "/images/green-detox.png" },
  { name: "ABC Glow", price: "₹99", desc: "Apple + Beetroot + Carrot juice", badge: "Glow", image: "/images/morning-energy.png" },
  { name: "Masala Chaas", price: "₹59", desc: "Curd, mint, roasted jeera — cool & light", badge: "Light", image: "/images/lemon-honey-water.png" },
  { name: "Sattu Power", price: "₹69", desc: "Sattu protein drink with lemon & mint", badge: "Protein", image: "/images/green-detox.png" },
];

const PLANS = [
  { days: 7, label: "7 Day Starter", price: 749, deliveries: 6, perBreakfast: 125 },
  { days: 15, label: "15 Day Plan", price: 1559, deliveries: 13, perBreakfast: 120 },
  { days: 30, label: "30 Day Plan", price: 2990, deliveries: 26, perBreakfast: 115 },
];
const GOALS = [
  { id: "Weight", emoji: "⚖️", tip: "Light mornings for you: Seasonal Fruit Bowl + Masala Chaas (Wednesday) keeps breakfast fresh and light.", highlight: "Wednesday · Light & Fresh" },
  { id: "Energy", emoji: "⚡", tip: "Filling start for busy days: Banana Peanut Overnight Oats + Green Glow (Monday) keeps you full till lunch.", highlight: "Monday · Filling Start" },
  { id: "Protein", emoji: "💪", tip: "Protein days for you: Sprout Chaat Bowl (Tuesday) and Sattu Power (Friday) — add boiled eggs for even more.", highlight: "Tuesday · Protein Day" },
  { id: "Gut health", emoji: "🌿", tip: "Easy on the stomach: Masala Chaas, chia pudding and fresh juices through the week, no refined sugar.", highlight: "Thursday · Creamy Day" },
];
const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

export default function Home() {
  const reduceMotion = useReducedMotion();
  const [planDays, setPlanDays] = useState(30);
  const [addEggs, setAddEggs] = useState(false);
  const [addSattu, setAddSattu] = useState(false);
  const [goal, setGoal] = useState<string | null>(null);
  const [now, setNow] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t); }, []);
  const cutoff = new Date(now); cutoff.setHours(20, 0, 0, 0);
  const beforeCutoff = now < cutoff;
  const nextCutoff = beforeCutoff ? cutoff : new Date(cutoff.getTime() + 86400000);
  const secsLeft = Math.max(0, Math.floor((nextCutoff.getTime() - now.getTime()) / 1000));
  const deliveryDate = new Date(now.getTime() + (beforeCutoff ? 86400000 : 172800000));
  if (deliveryDate.getDay() === 0) deliveryDate.setDate(deliveryDate.getDate() + 1);
  const launchDate = new Date("2027-03-01T00:00:00");
  const showDate = deliveryDate < launchDate ? launchDate : deliveryDate;
  const isPreLaunch = now < launchDate;
  const plan = PLANS.find((x) => x.days === planDays) ?? PLANS[2];
  const addOnPerDay = (addEggs ? 49 : 0) + (addSattu ? 39 : 0);
  const planTotal = plan.price + addOnPerDay * plan.deliveries;
  const planSaving = 129 * plan.deliveries - plan.price;
  const chosenGoal = GOALS.find((g) => g.id === goal);
  const trialMessage = `Hi Fresh 9 🌿 I want to join the ₹99 trial list for the 1 March launch.${goal ? ` My morning goal: ${goal}.` : ""}`;
  const trialHref = `https://wa.me/916002026780?text=${encodeURIComponent(trialMessage)}`;
  const planMessage = `Hi Fresh 9 🌿 I want the ${plan.label} (${inr(plan.price)}, ${plan.deliveries} deliveries)${addEggs ? " + Boiled Eggs (2) ₹49/day" : ""}${addSattu ? " + Sattu Power ₹39/day" : ""}. Total: ${inr(planTotal)}.${goal ? ` My morning goal: ${goal}.` : ""}`;
  const dayLabel = showDate.toLocaleDateString("en-IN", { weekday: "long" });
  const dateOnly = showDate.toLocaleDateString("en-IN", { day: "numeric", month: "long" });
  const [selectedDay, setSelectedDay] = useState<any>(null);
  const [coords, setCoords] = useState("");
  const [areaStatus, setAreaStatus] = useState<"idle" | "checking" | "inside" | "outside" | "denied">("idle");
  const checkLocation = () => {
    if (!navigator.geolocation) { setAreaStatus("denied"); return; }
    setAreaStatus("checking");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const R = 6371;
        const dLat = ((pos.coords.latitude - 26.15474) * Math.PI) / 180;
        const dLon = ((pos.coords.longitude - 91.78322) * Math.PI) / 180;
        const a = Math.sin(dLat / 2) ** 2 + Math.cos((26.15474 * Math.PI) / 180) * Math.cos((pos.coords.latitude * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
        const km = R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        setCoords(`${pos.coords.latitude},${pos.coords.longitude}`);
        setAreaStatus(km <= 5 ? "inside" : "outside");
      },
      () => setAreaStatus("denied"),
      { timeout: 10000 }
    );
  };

  return (
    <main className="bg-gradient-to-b from-[#F4FFF4] to-white min-h-screen">
      
      {/* Navbar */}
      {/* Premium Navbar */}
<header className="fixed top-5 left-1/2 z-50 w-[92%] max-w-7xl -translate-x-1/2">
  
  <div className="flex items-center justify-between gap-2 rounded-full border border-white/30 bg-white/70 px-3 py-2 shadow-xl backdrop-blur-xl md:px-6">

    {/* Logo */}
    <div className="flex items-center">
      <Image
        src="/logo.png"
        alt="Fresh 9"
        width={180}
        height={80}
        priority
        className="h-auto w-[110px] md:w-[175px]"
      />
    </div>

    {/* Desktop Navigation */}
    <nav className="hidden items-center gap-3 rounded-full bg-white/90 px-2 py-2 shadow-inner md:flex">

      <a
        href="#menu"
        className="rounded-full px-3 py-1.5 text-[15px] font-medium uppercase text-gray-700 transition hover:bg-green-100 hover:text-green-700 hover:scale-105 md:px-6 md:py-2.5 md:text-sm"
      >
        Menu
      </a>

      <a
        href="#plans"
        className="rounded-full px-3 py-1.5 text-[15px] font-medium uppercase text-gray-700 transition hover:bg-green-100 hover:text-green-700 hover:scale-105 md:px-6 md:py-2.5 md:text-sm"
      >
        PLANS
      </a>

      <a
        href="#faq"
        className="rounded-full px-3 py-1.5 text-[15px] font-semibold uppercase text-gray-700 transition hover:bg-green-100 hover:text-green-700 hover:scale-105 md:px-6 md:py-2.5 md:text-sm"
      >
        FAQ
      </a>
    </nav>

    {/* WhatsApp CTA */}
    <a
      href="https://wa.me/916002026780?text=Hi%20Fresh%209%20🌿%20I%20would%20like%20to%20know%20more%20about%20healthy%20breakfast%20plans."
      target="_blank"
      className="hidden shrink-0 rounded-full bg-green-700 px-3 py-2 text-xs text-white md:block md:px-5 md:py-3 md:text-sm"
    >
      Start Your Morning 🌿
    </a>

    {/* My Account hidden until real login is ready (demo OTP page).
    <a
      href="/login"
      className="hidden shrink-0 rounded-full border border-green-700 px-3 py-2 text-xs font-medium text-green-700 transition hover:bg-green-50 md:block md:px-5 md:py-3 md:text-sm"
    >
      My Account
    </a>
    */}

    {/* Mobile Menu Placeholder */}
    
  </div>
</header>

      {/* Hero */}
      {/* Premium Hero */}
<section className="relative flex items-center justify-center overflow-hidden px-6 pb-16 pt-32 md:min-h-screen md:pb-0 md:pt-36">

  {/* Animated Glow */}
  <motion.div
    animate={{
      scale: [1, 1.15, 1],
      opacity: [0.4, 0.7, 0.4],
    }}
    transition={{
      duration: 8,
      repeat: Infinity,
    }}
    className="absolute left-[-100px] top-[-100px] h-[450px] w-[450px] rounded-full bg-green-200 blur-[120px]"
  />

  <motion.div
    animate={{
      scale: [1, 1.2, 1],
      opacity: [0.3, 0.5, 0.3],
    }}
    transition={{
      duration: 10,
      repeat: Infinity,
    }}
    className="absolute bottom-[-100px] right-[-100px] h-[400px] w-[400px] rounded-full bg-lime-100 blur-[120px]"
  />

  {/* Floating Leaves */}
  <motion.div
    animate={{ y: [0, -12, 0] }}
    transition={{ repeat: Infinity, duration: 4 }}
    className="absolute left-[8%] top-[25%] hidden text-5xl opacity-20 lg:block"
  >
    🍃
  </motion.div>

  <motion.div
    animate={{ y: [0, -10, 0] }}
    transition={{ repeat: Infinity, duration: 5 }}
    className="absolute right-[12%] top-[30%] hidden text-4xl opacity-20 lg:block"
  >
    🌿
  </motion.div>

  {[
    { e: "🍎", cls: "left-[4%] top-[38%] text-3xl md:text-4xl", d: 5 },
    { e: "🥝", cls: "right-[5%] top-[52%] text-3xl md:text-4xl", d: 6 },
    { e: "🍊", cls: "left-[10%] bottom-[14%] text-2xl md:text-3xl", d: 4.5 },
    { e: "🥭", cls: "right-[10%] top-[22%] text-2xl md:text-3xl", d: 5.5 },
  ].map((f) => (
    <motion.div key={f.e} aria-hidden="true" animate={reduceMotion ? undefined : { y: [0, -14, 0], rotate: [0, 6, 0] }} transition={{ repeat: Infinity, duration: f.d, ease: "easeInOut" }} className={`pointer-events-none absolute opacity-30 ${f.cls}`}>{f.e}</motion.div>
  ))}

  <div className="relative z-10 max-w-5xl text-center">

    {/* Launch badge */}
    <motion.div
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-white/80 px-6 py-3 shadow-lg backdrop-blur-xl"
    >
      <Leaf className="h-5 w-5 text-green-700" />
      <span className="font-medium text-green-700">
        Launching 1 March 2027 in Guwahati
      </span>
    </motion.div>

    {/* Heading */}
    <h1 className="mt-10 text-4xl font-bold leading-tight text-gray-900 md:text-7xl">
      {["Healthy", "Mornings,"].map((w, i) => (
        <motion.span key={w} initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: i * 0.12 }} className="mr-3 inline-block">{w}</motion.span>
      ))}
      <br />
      {["Delivered", "Before"].map((w, i) => (
        <motion.span key={w} initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.24 + i * 0.12 }} className="mr-3 inline-block">{w}</motion.span>
      ))}
      <motion.span initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.48 }} className="inline-block bg-gradient-to-r from-green-700 to-lime-500 bg-clip-text text-transparent">9 AM 🌿</motion.span>
    </h1>

    {/* Subheading */}
    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.8 }}
      className="mx-auto mt-6 max-w-2xl px-2 text-base leading-8 text-gray-600 md:text-xl"
    >
      Healthy bowls and fresh juices, delivered before 9 AM in Guwahati. Pick a plan — we handle the menu.
    </motion.p>

    {/* CTA */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.8 }}
      className="mt-10 flex flex-col justify-center gap-4 sm:flex-row"
    >
      <a href={trialHref} target="_blank" className="rounded-full bg-green-700 px-8 py-4 text-lg font-medium text-white shadow-xl transition hover:scale-105 hover:bg-green-800">
        Book ₹99 Trial
      </a>

      <a
        href="#plans"
        className="rounded-full border border-gray-300 bg-white px-8 py-4 text-lg font-medium text-gray-800 shadow-md transition hover:scale-105 hover:bg-gray-50"
      >
        See Plans
      </a>
    </motion.div>

    {/* Scroll Hint */}
    <motion.div
      animate={{ y: [0, 10, 0] }}
      transition={{ repeat: Infinity, duration: 2 }}
      className="mt-6 flex justify-center"
    >
      <ChevronDown className="h-8 w-8 text-green-700 opacity-60" />
    </motion.div>
  </div>
</section>


{isPreLaunch ? (
<div className="mx-auto max-w-4xl px-5 pt-6 md:px-6">
  <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-[28px] bg-green-700 px-5 py-6 text-center shadow-lg">
    <p className="text-lg font-bold text-white md:text-xl">🌿 Launching 1 March 2027 in Guwahati — join the ₹99 trial list today</p>
    <p className="mt-2 text-sm font-medium text-green-50">First delivery: Monday, 1 March, 7–9 AM · Pay only after delivery</p>
    <a href={trialHref} target="_blank" className="mt-4 inline-block rounded-full bg-white px-7 py-3 font-bold text-green-800 shadow transition hover:scale-105">Join the ₹99 Trial List</a>
  </motion.div>
</div>
) : (
<div className="mx-auto max-w-4xl px-5 pt-6 md:px-6">
  <div className="rounded-[28px] bg-amber-100 px-5 py-4 text-center shadow-sm">
    <p className="text-base font-bold text-amber-900 md:text-lg">⏰ Order by 8 PM tonight</p>
    <p className="mt-2">
      <span className="inline-block animate-pulse rounded-full bg-red-600 px-5 py-1.5 font-mono text-2xl font-extrabold tracking-widest text-white shadow-lg md:text-3xl">
        {String(Math.floor(secsLeft / 3600)).padStart(2, "0")}:{String(Math.floor((secsLeft % 3600) / 60)).padStart(2, "0")}:{String(secsLeft % 60).padStart(2, "0")}
      </span>
      <span className="ml-2 font-bold text-red-700">left</span>
    </p>
    <p className="mt-3 text-sm font-bold uppercase tracking-wide text-amber-800">🚚 Your delivery will reach on</p>
    <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-sm font-semibold text-amber-900 md:text-base">
      <span className="rounded-full bg-white px-4 py-1.5 shadow-sm">Day: <strong>{dayLabel}</strong></span>
      <span className="rounded-full bg-white px-4 py-1.5 shadow-sm">📅 Date: <strong>{dateOnly}</strong></span>
      <span className="rounded-full bg-white px-4 py-1.5 shadow-sm">🕖 Time: <strong>7–9 AM</strong></span>
    </div>
  </div>
</div>
)}

{/* Delivery area checker */}
<section className="mx-auto max-w-4xl px-5 pt-4 md:px-6">
  <div className="rounded-[32px] border border-green-100 bg-white p-7 text-center shadow-xl md:p-10">
    <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">Do We Deliver to Your Home?</h2>
    <p className="mx-auto mt-2 max-w-xl text-gray-500">We launch on 1 March 2027 within 5 km of Ganeshguri — Hatigaon, Ganeshguri, Rukminigaon, Beltola, Dispur and Christian Basti.</p>
    <div aria-hidden="true" className="relative mx-auto mt-6 h-28 w-28">
      <div className="absolute inset-0 rounded-full border-2 border-dashed border-green-300 bg-green-50" />
      <div className="absolute inset-5 rounded-full border border-green-200 bg-green-100/70" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <span className="block text-xl">📍</span>
        <span className="text-[10px] font-bold text-green-800">5 km</span>
      </div>
      <span className="absolute left-1 top-3 text-xs">🏠</span>
      <span className="absolute bottom-2 right-2 text-xs">🏠</span>
    </div>
    {areaStatus === "idle" && (
      <button onClick={checkLocation} className="mt-6 rounded-full bg-green-700 px-8 py-3.5 font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-green-800">Check My Location</button>
    )}
    {areaStatus === "checking" && <p className="mt-6 font-medium text-green-700">Checking your location…</p>}
    {areaStatus === "inside" && (
      <div className="mt-6 rounded-[24px] bg-green-50 p-6">
        <p className="text-xl font-bold text-green-800">Great news — we will deliver to you!</p>
        <p className="mt-1 text-gray-600">Your home is inside our launch area. Join the trial list and we will message you before launch.</p>
        <a href={`https://wa.me/916002026780?text=${encodeURIComponent(`Hi Fresh 9! Please add me to the trial list.\nMy location: https://maps.google.com/?q=${coords}`)}`} target="_blank" className="mt-4 inline-block rounded-full bg-[#25D366] px-7 py-3 font-bold text-white">Join the Trial List</a>
      </div>
    )}
    {areaStatus === "outside" && (
      <div className="mt-6 rounded-[24px] bg-amber-50 p-6">
        <p className="text-xl font-bold text-gray-900">Almost there — coming to your area soon!</p>
        <p className="mt-1 text-gray-600">We are starting near Ganeshguri and expanding step by step. Join the waitlist and you will be first to know when we reach you.</p>
        <a href={`https://wa.me/916002026780?text=${encodeURIComponent(`Hi Fresh 9! Please add me to the waitlist for my area.\nMy location: https://maps.google.com/?q=${coords}`)}`} target="_blank" className="mt-4 inline-block rounded-full bg-green-700 px-7 py-3 font-bold text-white">Join the Waitlist</a>
      </div>
    )}
    {areaStatus === "denied" && (
      <div className="mt-6 rounded-[24px] bg-gray-50 p-6">
        <p className="font-bold text-gray-900">No problem — just tell us your area on WhatsApp.</p>
        <a href={`https://wa.me/916002026780?text=${encodeURIComponent("Hi Fresh 9 🌿 Do you deliver to my area? My area is: ")}`} target="_blank" className="mt-4 inline-block rounded-full bg-[#25D366] px-7 py-3 font-bold text-white">Ask on WhatsApp</a>
      </div>
    )}
    <p className="mt-4 text-xs text-gray-400">Your location is used only to check delivery distance. It is shared only if you send the WhatsApp message.</p>
  </div>
</section>

{/* Goal quiz */}
<section className="mx-auto max-w-4xl px-5 pt-10 md:px-6">
  <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} className="rounded-[32px] border border-green-100 bg-white p-7 text-center shadow-xl md:p-10">
    <span className="rounded-full bg-green-100 px-5 py-2 text-sm font-medium text-green-700">30-Second Quiz 🌿</span>
    <h2 className="mt-4 text-2xl font-bold text-gray-900 md:text-3xl">What&apos;s your morning goal?</h2>
    <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
      {GOALS.map((g) => (
        <button key={g.id} onClick={() => setGoal(goal === g.id ? null : g.id)} aria-pressed={goal === g.id} className={goal === g.id ? "rounded-[22px] border-2 border-green-700 bg-green-50 px-3 py-4 font-bold text-green-800 shadow transition hover:scale-[1.03]" : "rounded-[22px] border border-gray-200 bg-white px-3 py-4 font-semibold text-gray-700 transition hover:scale-[1.03] hover:border-green-300"}>
          <span className="block text-2xl">{g.emoji}</span>{g.id}
        </button>
      ))}
    </div>
    {chosenGoal && (
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 rounded-[24px] bg-green-50 p-6">
        <p className="font-semibold text-gray-800">{chosenGoal.tip}</p>
        <p className="mt-2 text-sm font-bold uppercase tracking-wide text-green-700">Look for: {chosenGoal.highlight}</p>
        <a href={trialHref} target="_blank" className="mt-4 inline-block rounded-full bg-[#25D366] px-7 py-3 font-bold text-white transition hover:scale-105">Start with the ₹99 Trial</a>
      </motion.div>
    )}
  </motion.div>
</section>

{/* One simple plan + weekly menu */}
<section id="plans" className="mx-auto max-w-7xl px-5 py-14 md:px-6 md:py-20">
  <div className="text-center">
    <span className="rounded-full bg-green-100 px-5 py-2 text-sm font-medium text-green-700">One Simple Plan 🌿</span>
    <h2 className="mt-5 text-4xl font-bold text-gray-900 md:text-5xl">Daily Fresh. Zero Thinking.</h2>
    <p className="mx-auto mt-4 max-w-2xl text-gray-500">Every morning: one 300g healthy bowl + one 200ml fresh juice, delivered between 7–9 AM. Delivery included, no extra charge. You only choose how many days.</p>
    <p className="mt-3 font-semibold text-green-700">Launching 1 March 2027 · First 100 founding members</p>
  </div>
<div className="relative mt-14 overflow-hidden rounded-[40px] bg-gradient-to-br from-green-800 via-green-700 to-lime-600 px-6 py-14 shadow-2xl md:px-12">
    <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" />
    <div className="pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-lime-300/20" />
    <div className="relative text-center">
      <span className="rounded-full bg-white/20 px-5 py-2 text-sm font-semibold text-white">Daily Fresh Plan · from ₹115 per breakfast</span>
      <h3 className="mt-5 text-4xl font-bold text-white md:text-5xl">{isPreLaunch ? "Sample Week Menu" : "This Week's Menu"}</h3>
      <p className="mx-auto mt-3 max-w-xl text-green-50">A different bowl and juice every morning. No repeats, no thinking — just open the door before 9 AM.</p>
    </div>
    <div className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {[
        { day: "Monday", bowl: "Banana Peanut Overnight Oats", desc: "Oats soaked overnight with milk, banana and peanut butter. Filling and keeps you full till lunch.", emoji: "🥣🍌🥜", drinkDesc: "Cucumber, mint and kaji nemu. Cool and refreshing.", drinkEmoji: "🥒🌿🍋", juice: "Green Glow", img: "/images/overnight-oats.png", tag: "Filling Start" },
        { day: "Tuesday", bowl: "Sprout Chaat Bowl", desc: "Moong-chana sprouts with cucumber, tomato and chaat masala. Chatpata and full of protein.", emoji: "🌱🥒🍅", drinkDesc: "Apple, beetroot and carrot. Sweet, earthy and good for glow.", drinkEmoji: "🍎🫜🥕", juice: "ABC Glow", img: "/images/fresh-start-combo.png", tag: "Protein Day" },
        { day: "Wednesday", bowl: "Seasonal Fruit Bowl", desc: "4–5 seasonal fruits with seeds on top. Light, sweet and fresh.", emoji: "🍎🍌🍊", drinkDesc: "Curd, mint and roasted jeera. Cool and easy on the stomach.", drinkEmoji: "🥛🌿", juice: "Masala Chaas", img: "/images/fresh-fruit-bowl.png", tag: "Light & Fresh" },
        { day: "Thursday", bowl: "Chia Pudding Bowl", desc: "Chia seeds set in coconut milk with fruit on top. Creamy and rich in fibre.", emoji: "🥥🍓", drinkDesc: "Pineapple, mint and ginger. Tangy with a small kick.", drinkEmoji: "🍍🌿🫚", juice: "Pineapple Ginger", img: "/images/power-morning-combo.png", tag: "Creamy Day" },
        { day: "Friday", bowl: "Yogurt Granola Bowl", desc: "Thick curd, crunchy granola and fruit with a little honey.", emoji: "🥣🍯🍓", drinkDesc: "Roasted chana sattu with lemon and mint. Pure protein power.", drinkEmoji: "💪🍋🌿", juice: "Sattu Power", img: "/images/fresh-fruit-bowl.png", tag: "Crunch Day" },
        { day: "Saturday", bowl: "Assam Black Rice Pudding", desc: "Assam black rice cooked in coconut milk with jaggery and elaichi. Our weekend special.", emoji: "🍚🥥", drinkDesc: "Orange and carrot. Bright, sweet and full of vitamin C.", drinkEmoji: "🍊🥕", juice: "Orange Carrot", img: "/images/power-morning-combo.png", tag: "Weekend Special" },
      ].map((item, i) => {
        const isToday = !isPreLaunch && new Date().getDay() === i + 1;
        return (
          <motion.div key={item.day} onClick={() => setSelectedDay(item)} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} whileHover={{ y: -8 }} transition={{ duration: 0.25 }} className={isToday ? "relative cursor-pointer overflow-hidden rounded-[28px] bg-white p-6 shadow-2xl ring-4 ring-yellow-300" : "relative cursor-pointer overflow-hidden rounded-[28px] bg-white/95 p-6 shadow-lg"}>
            {isToday && <span className="absolute right-4 top-4 rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold text-gray-900">TODAY</span>}
            <div className="flex items-center gap-4">
              <Image src={item.img} alt={item.bowl} width={160} height={160} className="h-20 w-20 rounded-2xl bg-green-50 object-contain p-1" />
              <div>
                <p className="text-sm font-bold uppercase tracking-wide text-green-700">{item.day}</p>
                <span className="mt-1 inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">{item.tag}</span>
              </div>
            </div>
            <p className="mt-5 text-lg font-bold leading-snug text-gray-900">{item.bowl}</p>
            <p className="mt-1 font-medium text-gray-500">+ {item.juice}</p>
            <p className="mt-3 text-sm font-semibold text-green-700">Tap to see what&apos;s inside →</p>
          </motion.div>
        );
      })}
    </div>
    <p className="relative mt-10 text-center font-medium text-green-50">Sundays off, so every week starts fresh. Menu rotates every week.</p>
    <div className="relative mt-8 text-center">
      <a href={trialHref} target="_blank" className="inline-block rounded-full bg-white px-8 py-4 text-lg font-bold text-green-800 shadow-xl transition hover:scale-105">Join the ₹99 Trial List</a>
    </div>
  </div>
</section>

{selectedDay && (
  <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 sm:items-center" onClick={() => setSelectedDay(null)}>
    <div className="w-full max-w-md rounded-[28px] bg-white p-7 shadow-2xl" onClick={(e) => e.stopPropagation()}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-green-700">{selectedDay.day}</p>
          <h3 className="mt-1 text-2xl font-bold text-gray-900">{selectedDay.bowl}</h3>
        </div>
        <button onClick={() => setSelectedDay(null)} className="rounded-full bg-gray-100 px-3 py-1 text-lg font-bold text-gray-600">×</button>
      </div>
      <p className="mt-4 text-3xl">{selectedDay.emoji}</p>
      <p className="mt-2 text-gray-600">{selectedDay.desc}</p>
      <div className="mt-5 rounded-[20px] bg-green-50 p-5">
        <p className="font-bold text-gray-900">+ {selectedDay.juice} <span className="ml-1">{selectedDay.drinkEmoji}</span></p>
        <p className="mt-1 text-gray-600">{selectedDay.drinkDesc}</p>
      </div>
      <p className="mt-5 text-center text-sm font-medium text-gray-500">300g bowl + 200ml drink · Delivered 7–9 AM</p>
    </div>
  </div>
)}

{/* How Fresh 9 Works */}
<section className="bg-[#F9FFF9] px-5 py-14 md:px-6 md:py-24">
  <div className="mx-auto max-w-7xl text-center">

    <span className="rounded-full bg-green-100 px-5 py-2 text-sm font-medium text-green-700">
      How Fresh 9 Works 🌿
    </span>

    <h2 className="mt-5 text-4xl font-bold text-gray-900 md:text-5xl">
      Healthy Mornings Made Simple
    </h2>

    <p className="mx-auto mt-4 max-w-2xl text-gray-500">
      Healthy mornings in 3 simple steps.
    </p>

    <div className="mt-16 grid gap-8 md:grid-cols-3">

      {/* Step 1 */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        whileHover={{ y: -10 }}
        className="relative rounded-[32px] border border-gray-100 bg-white p-8 shadow-sm hover:shadow-xl transition"
      >
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl font-bold text-green-700">
          1
        </div>

        <h3 className="mt-6 text-2xl font-semibold text-gray-900">
          Join on WhatsApp
        </h3>

        <p className="mt-3 text-gray-500">
          Check your location above, then join the trial list or choose your plan on WhatsApp.
        </p>
      </motion.div>

      {/* Step 2 */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        whileHover={{ y: -10 }}
        className="relative rounded-[32px] border border-gray-100 bg-white p-8 shadow-sm hover:shadow-xl transition"
      >
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl font-bold text-green-700">
          2
        </div>

        <h3 className="mt-6 text-2xl font-semibold text-gray-900">
          Freshly Prepared
        </h3>

        <p className="mt-3 text-gray-500">
          Juices are made fresh in the morning. Oats, chia and black rice are prepared the night before.
        </p>
      </motion.div>

      {/* Step 3 */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        whileHover={{ y: -10 }}
        className="relative rounded-[32px] border border-gray-100 bg-white p-8 shadow-sm hover:shadow-xl transition"
      >
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl font-bold text-green-700">
          3
        </div>

        <h3 className="mt-6 text-2xl font-semibold text-gray-900">
          Delivered 7–9 AM
        </h3>

        <p className="mt-3 text-gray-500">
          Your bowl and juice reach your door between 7 and 9 AM, Monday to Saturday.
        </p>
      </motion.div>

    </div>
  </div>
</section>
<section
  id="subscription"
  className="bg-[#F7FFF7] px-5 py-14 md:px-6 md:py-24"
>
  <div className="mx-auto max-w-7xl text-center">
    
    <span className="rounded-full bg-green-100 px-5 py-2 text-sm font-medium text-green-700">
      One Simple Plan 🌿
    </span>

    <h2 className="mt-5 text-4xl font-bold text-gray-900 md:text-5xl">
      Longer Plan, Bigger Saving
    </h2>

    <p className="mx-auto mt-4 max-w-2xl text-gray-500">
      300g bowl + 200ml juice, delivered 7–9 AM, Monday to Saturday. Delivery included. Pay in advance by UPI.
    </p>

    {/* Plan calculator */}
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} className="mx-auto mt-12 max-w-3xl rounded-[32px] border border-green-100 bg-white p-6 text-left shadow-xl md:p-9">
      <h3 className="text-center text-2xl font-bold text-gray-900">Build Your Morning 🥣</h3>
      <p className="mt-1 text-center text-sm text-gray-500">Pick your days, add protein if you like — price updates live.</p>
      <div className="mt-6 grid grid-cols-3 gap-2 rounded-full bg-green-50 p-1.5" role="tablist" aria-label="Choose plan length">
        {PLANS.map((x) => (
          <button key={x.days} onClick={() => setPlanDays(x.days)} aria-pressed={planDays === x.days} className={planDays === x.days ? "rounded-full bg-green-700 py-2.5 font-bold text-white shadow transition" : "rounded-full py-2.5 font-semibold text-gray-600 transition hover:bg-white"}>{x.days} days</button>
        ))}
      </div>
      <input type="range" min={0} max={2} step={1} value={PLANS.findIndex((x) => x.days === planDays)} onChange={(e) => setPlanDays(PLANS[Number(e.target.value)].days)} aria-label="Plan length slider" className="mt-4 w-full accent-green-700" />
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <button onClick={() => setAddEggs(!addEggs)} aria-pressed={addEggs} className={addEggs ? "flex items-center justify-between rounded-[20px] border-2 border-green-700 bg-green-50 px-5 py-4 text-left font-semibold text-gray-800" : "flex items-center justify-between rounded-[20px] border border-gray-200 px-5 py-4 text-left font-semibold text-gray-700 transition hover:border-green-300"}>
          <span>🥚 Boiled Eggs (2)<span className="block text-sm font-normal text-gray-500">+₹49 per delivery day</span></span><span>{addEggs ? "✅" : "➕"}</span>
        </button>
        <button onClick={() => setAddSattu(!addSattu)} aria-pressed={addSattu} className={addSattu ? "flex items-center justify-between rounded-[20px] border-2 border-green-700 bg-green-50 px-5 py-4 text-left font-semibold text-gray-800" : "flex items-center justify-between rounded-[20px] border border-gray-200 px-5 py-4 text-left font-semibold text-gray-700 transition hover:border-green-300"}>
          <span>💪 Sattu Power<span className="block text-sm font-normal text-gray-500">+₹39 per delivery day</span></span><span>{addSattu ? "✅" : "➕"}</span>
        </button>
      </div>
      <div className="mt-6 rounded-[24px] bg-green-50 p-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-green-700">{plan.label} · {plan.deliveries} deliveries · Sunday off</p>
        <p className="mt-2 text-5xl font-extrabold text-green-800">{inr(planTotal)}</p>
        <p className="mt-2 font-medium text-gray-600">Just {inr(plan.perBreakfast)} per breakfast{addOnPerDay > 0 ? ` + ${inr(addOnPerDay)}/day add-ons` : ""} · Delivery included</p>
        {planSaving > 0 && <p className="mt-1 font-bold text-green-700">You save {inr(planSaving)} vs ₹129/day</p>}
        <a href={`https://wa.me/916002026780?text=${encodeURIComponent(planMessage)}`} target="_blank" className="mt-5 inline-block rounded-full bg-[#25D366] px-8 py-3.5 font-bold text-white shadow-lg transition hover:scale-105">Choose This Plan on WhatsApp</a>
      </div>
    </motion.div>

    <div className="mt-16 grid gap-8 md:grid-cols-3">

      {/* 7 Day */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        whileHover={{ y: -10 }}
        className="rounded-[32px] border bg-white p-8 shadow-sm hover:shadow-2xl transition"
      >
        <h3 className="text-2xl font-bold text-gray-900">
          7 Day Starter
        </h3>

        <div className="mt-5 text-5xl font-bold text-green-700">
          ₹749
        </div>

        <p className="mt-3 text-gray-500">
          6 Fresh Deliveries
        </p>

        <p className="mt-1 font-medium text-green-700">
          Just ₹125 per breakfast
        </p>

        <p className="text-sm text-gray-400">
          Sunday Off
        </p>

        <a
  href="https://wa.me/916002026780?text=Hi%20Fresh%209%20🌿%20I%20am%20interested%20in%20the%207%20Day%20Starter%20Plan."
  target="_blank"
  className="mt-8 block w-full rounded-full bg-green-700 py-3 text-center text-white transition hover:bg-green-800"
>
  Choose Plan
</a>
      </motion.div>

      {/* 15 Day */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        whileHover={{ y: -10 }}
        className="rounded-[32px] border bg-white p-8 shadow-sm hover:shadow-2xl transition"
      >
        <h3 className="text-2xl font-bold text-gray-900">
          15 Day Plan
        </h3>

        <div className="mt-5 text-5xl font-bold text-green-700">
          ₹1,559
        </div>

        <p className="mt-3 text-gray-500">
          13 Fresh Deliveries
        </p>

        <p className="mt-1 font-medium text-green-700">
          Just ₹120 per breakfast
        </p>

        <p className="text-sm text-gray-400">
          Sunday Off
        </p>

        <a
  href="https://wa.me/916002026780?text=Hi%20Fresh%209%20🌿%20I%20am%20interested%20in%20the%2015%20Day%20Plan."
  target="_blank"
  className="mt-8 block w-full rounded-full bg-green-700 py-3 text-center text-white transition hover:bg-green-800"
>
  Choose Plan
</a>
      </motion.div>

      {/* 30 Day */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        whileHover={{ y: -10 }}
        className="relative rounded-[32px] border-2 border-green-700 bg-gradient-to-b from-green-50 to-white p-8 shadow-xl"
      >
        <div className="mb-4 inline-block rounded-full bg-green-700 px-4 py-1 text-sm font-semibold text-white">
          Best Value · Save ₹364
        </div>
        <h3 className="text-2xl font-bold text-gray-900">
          30 Day Plan
        </h3>

        <div className="mt-5 flex items-end justify-center gap-3">
          <span className="text-2xl font-semibold text-gray-400 line-through">₹3,354</span>
          <span className="text-5xl font-bold text-green-700">₹2,990</span>
        </div>

        <p className="mt-3 text-gray-500">
          26 Fresh Deliveries
        </p>

        <p className="mt-1 font-medium text-green-700">
          Just ₹115 per breakfast
        </p>

        <p className="text-sm text-gray-400">
          Sunday Off
        </p>

        <a
  href="https://wa.me/916002026780?text=Hi%20Fresh%209%20🌿%20I%20am%20interested%20in%20the%2030%20Day%20Plan."
  target="_blank"
  className="mt-8 block w-full rounded-full bg-green-700 py-3 text-center text-white transition hover:bg-green-800"
>
  Choose Plan
</a>
      </motion.div>
    </div>
    <div className="mx-auto mt-10 max-w-3xl rounded-[28px] bg-green-50 p-6 text-gray-700">
      <p><strong>First time?</strong> Try one day for ₹99 — you get that day's full menu, exactly what subscribers get: 300g bowl + 200ml juice, delivery included. Pay only after delivery. One trial per person.</p>
      <p className="mt-2"><strong>Want extra protein?</strong> Add Boiled Eggs (2) for ₹49/day or Sattu Power for ₹39/day on WhatsApp.</p>
    </div>
  </div>
</section>

{/* Subscription Section */}
{/* FAQ Section */}
<section
  id="faq"
  className="bg-white px-5 py-14 md:px-6 md:py-24"
>
  <div className="mx-auto max-w-4xl text-center">

    <span className="rounded-full bg-green-100 px-5 py-2 text-[15px] font-medium text-green-700">
      FAQ 🌿
    </span>

    <h2 className="mt-5 text-4xl font-bold text-gray-900 md:text-5xl">
      Frequently Asked Questions
    </h2>

    <p className="mx-auto mt-4 max-w-2xl text-gray-500">
      Everything you need to know about Fresh 9.
    </p>

    <div className="mt-14 space-y-5 text-left">
      {[
        ["When do you launch, and where do you deliver?", "We launch on 1 March 2027 within 5 km of Ganeshguri — Hatigaon, Ganeshguri, Rukminigaon, Beltola, Dispur and Christian Basti. Use the location checker above to confirm your home."],
        ["What will I get every day?", "One 300g healthy bowl and one 200ml fresh juice or drink. The menu changes daily, Monday to Saturday. Sundays are off."],
        ["What time will my breakfast arrive?", "Between 7 and 9 AM."],
        ["Is delivery charged extra?", "No. Delivery is included in the trial and plan prices."],
        ["How do I pay?", "For the ₹99 trial, pay only after delivery by UPI or cash. Subscription plans are paid in advance by UPI."],
        ["Can I pause my plan?", "Yes, anytime. Tell us on WhatsApp by 8 PM and the next delivery moves forward — your money is not wasted. New orders also close at 8 PM for the next morning."],
        ["What if I want to stop midway?", "You can pause and use your remaining deliveries later. If we ever fail to deliver, we refund the remaining deliveries."],
        ["Can I order for just one day without a plan?", "At launch we offer only the one-day ₹99 trial (once per person) and subscription plans. Single orders are not available yet."],
        ["Do you use refined sugar?", "No refined sugar. Sweetness comes from fruit, dates, honey or jaggery in small amounts."],
        ["I have a peanut or milk allergy. What should I do?", "Tell us on WhatsApp before joining. Some bowls contain peanut, milk or curd, and we will tell you honestly if we can adjust."],
      ].map(([q, a]) => (
        <details key={q} className="group rounded-[28px] border border-gray-200 bg-[#F9FFF9] p-6 shadow-sm transition">
          <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-semibold text-gray-900">{q}<span className="transition group-open:rotate-180">▼</span></summary>
          <p className="mt-4 text-gray-500">{a}</p>
        </details>
      ))}
    </div>
  </div>
</section>
<div className="mx-auto max-w-4xl px-5 pb-14 md:px-6">
  <p className="rounded-[24px] bg-green-50 px-6 py-5 text-center font-medium text-gray-700">🏠 Made in our Hatigaon kitchen, prepared fresh every morning. FSSAI registration is in process before launch.</p>
</div>
{/* Floating WhatsApp Button */}
<a
  href="https://wa.me/916002026780?text=Hi%20Fresh%209%20🌿%20I%20would%20like%20to%20know%20more%20about%20healthy%20breakfast%20plans."
  target="_blank"
  className="fixed bottom-8 right-6 z-50 hidden rounded-full bg-[#25D366] p-5 shadow-2xl transition hover:scale-110 md:block"
>
  <FaWhatsapp className="text-white text-[34px]" />
</a>

{/* Mobile sticky trial bar */}
<div className="fixed inset-x-0 bottom-0 z-50 border-t border-green-100 bg-white/95 p-3 shadow-2xl backdrop-blur md:hidden">
  <a href={trialHref} target="_blank" className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-3.5 text-base font-bold text-white">
    <FaWhatsapp className="text-xl" /> Join the ₹99 Trial List
  </a>
</div>
{/* Footer */}
<footer className="bg-[#0F172A] px-6 pb-28 pt-16 text-white md:pb-16">
  <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">

    {/* Brand */}
    <div>
      <Image
        src="/logo.png"
        alt="Fresh 9"
        width={160}
height={70}
      />

      <p className="mt-5 text-gray-300 leading-7">
        Healthy juices, fruit bowls & breakfasts
        delivered fresh before 9 AM in Guwahati.
      </p>

      <p className="mt-5 text-green-400 font-medium">
        Fresh Before 9 🌿
      </p>
    </div>

    {/* Quick Links */}
    <div>
      <h3 className="text-xl font-semibold">
        Quick Links
      </h3>

      <div className="mt-5 flex flex-col gap-3 text-gray-300">
        <a href="#menu" className="hover:text-green-400 transition">
          MENU
        </a>

        <a href="#subscription" className="hover:text-green-400 transition">
          Subscription
        </a>

        <a href="#faq" className="hover:text-green-400 transition">
          FAQ
        </a>
      </div>
    </div>

    {/* Contact */}
    <div>
      <h3 className="text-xl font-semibold">
        Connect
      </h3>

      <div className="mt-5 flex flex-col gap-3 text-gray-300">
        <p>📍 Guwahati, Assam</p>

        <a
  href="https://wa.me/916002026780?text=Hi%20Fresh%209%20🌿%20I%20would%20like%20to%20know%20more%20about%20healthy%20breakfast%20plans."
  target="_blank"
  className="flex items-center gap-2 hover:text-green-400 transition"
>
  <FaWhatsapp className="text-[20px] text-[#25D366]" />
  WhatsApp
</a>

        <a
  href="https://instagram.com/fresh9.co.in"
  target="_blank"
  className="flex items-center gap-2 hover:text-green-400 transition"
>
  <FaInstagram className="text-[20px]" />
  @fresh9.co.in
</a>
      </div>
    </div>
  </div>

  <div className="mt-14 border-t border-white/10 pt-6 text-center text-sm text-gray-400">
    © 2026 Fresh 9. All rights reserved.
  </div>
</footer>
    </main>
  );
}