"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import {
  Calendar,
  Check,
  Clock,
  Coffee,
  Droplets,
  Eye,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  ShieldCheck,
  Shirt,
  Sparkles,
  X,
} from "lucide-react";

const PHONE = "254798771643";
const PHONE_DISPLAY = "0798 771 643";
const TIMES = ["9:30 AM", "11:30 AM", "2:00 PM", "4:30 PM", "Other Time"];

type Service = {
  name: string;
  price: number;
  note?: string;
};

type Category = {
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  position: string;
  services: Service[];
};

const CATEGORIES: Category[] = [
  {
    title: "Lashes",
    subtitle: "Lightweight, customized extensions tailored to your eye shape.",
    image: "/images/lashes.WebP",
    position: "object-[50%_40%]",
    alt: "Voluminous lash extensions",
    services: [
      { name: "YY/2D", price: 1500, note: "Light and wispy" },
      { name: "Classic", price: 2500, note: "Natural everyday look" },
      { name: "Hybrid", price: 3500, note: "A bit fuller" },
      { name: "Volume", price: 4500, note: "Full and fluffy" },
      { name: "Mega Volume", price: 5000, note: "Most dramatic" },
    ],
  },
  {
    title: "Brows",
    subtitle: "Precision shaping, tinting, and semi-permanent enhancement.",
    image: "/images/eyebrows.WebP",
    position: "object-[50%_35%]",
    alt: "Sculpted, soft-shaded brows",
    services: [
      { name: "Shaping", price: 300 },
      { name: "Tinting", price: 500 },
      { name: "Ombre", price: 5000 },
      { name: "Microblading", price: 6000 },
    ],
  },
  {
    title: "Lips",
    subtitle: "Soft, natural-looking pigment for an effortless rosy finish.",
    image: "/images/lips.WebP",
    position: "object-[50%_55%]",
    alt: "Soft rosy lip blush",
    services: [{ name: "Lip Blush", price: 5000 }],
  },
];

const PREP = [
  {
    Icon: Coffee,
    text: "No caffeine before your session (keeps eyes relaxed and steady)",
  },
  {
    Icon: Calendar,
    text: "If you feel unwell, please reschedule in advance",
  },
  {
    Icon: Eye,
    text: "Remove contact lenses prior to your appointment",
  },
  {
    Icon: Shirt,
    text: "Wear comfortable clothing",
  },
  {
    Icon: Sparkles,
    text: "Do not wear any eye makeup",
  },
  {
    Icon: Droplets,
    text: "Avoid oil-based skincare or makeup products around the eyes",
  },
  {
    Icon: Clock,
    text: "Schedule a removal appointment in advance if you have lashes from another tech",
  },
];

const POLICIES = [
  {
    Icon: ShieldCheck,
    text: "KSh 500 deposit secures your slot",
  },
  {
    Icon: Sparkles,
    text: "Arrive with clean lashes",
  },
  {
    Icon: Clock,
    text: "Reschedule 12 hours before",
  },
];

const formatKES = (amount: number) => `KES ${amount.toLocaleString("en-KE")}`;

function Reveal({
  children,
  variant = "up",
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  variant?: "up" | "left" | "right" | "scale";
  delay?: number;
  className?: string;
}) {
  return (
    <div
      data-reveal={variant}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
      className={className}
    >
      {children}
    </div>
  );
}

function useScrollEffects() {
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodes.forEach((n) => n.setAttribute("data-in", "true"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-in", "true");
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" },
    );

    nodes.forEach((n) => observer.observe(n));

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
        setScrolled(window.scrollY > 40);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return { progress, scrolled };
}

export default function Page() {
  const { progress: scrollProgress, scrolled } = useScrollEffects();
  const [picked, setPicked] = useState<string[]>([]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState(TIMES[0]);
  const [customTime, setCustomTime] = useState("");
  const [name, setName] = useState("");

  const selected = CATEGORIES.flatMap((c) => c.services).filter((s) =>
    picked.includes(s.name),
  );
  const total = selected.reduce((sum, s) => sum + s.price, 0);
  const arrival = time === "Other Time" ? customTime.trim() : time;
  const ready = Boolean(name.trim() && date && arrival && selected.length);

  const toggle = (service: string) =>
    setPicked((list) =>
      list.includes(service)
        ? list.filter((n) => n !== service)
        : [...list, service],
    );

  const book = () => {
    const msg =
      `Hi Lashes and Brows by Lavender! My name is ${name.trim()}. I'd like to book ` +
      `${selected.map((s) => s.name).join(", ")} — ${formatKES(total)} on ${date} arriving at ${arrival}.`;
    window.open(
      `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <div className="min-h-screen w-full bg-pure-white font-body text-deep-plum selection:bg-lilac-line selection:text-deep-plum">
      {/* Scroll Progress Bar */}
      <div
        className="fixed left-0 top-0 z-50 h-0.5 bg-gradient-to-r from-logo-lavender to-deep-plum transition-[width] duration-150 ease-out"
        style={{ width: `${scrollProgress * 100}%` }}
        aria-hidden="true"
      />

      {/* Transparent-to-Solid Fixed Header */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-lilac-line/80 bg-pure-white/95 shadow-sm backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 md:px-8">
          <a
            href="#top"
            className={`flex shrink-0 items-center rounded-lg transition ${
              scrolled ? "" : "bg-pure-white/95 px-2 py-1 shadow-sm"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo.WebP"
              alt="Lashes and Brows by Lavender"
              className="h-8 w-auto object-contain md:h-10"
            />
          </a>

          <nav
            className={`hidden items-center gap-8 text-label-sm uppercase transition md:flex ${
              scrolled ? "text-plum-muted" : "text-pure-white/95"
            }`}
          >
            <a
              href="#services"
              className={`transition ${
                scrolled ? "hover:text-deep-plum" : "hover:text-pure-white"
              }`}
            >
              Services
            </a>
            <a
              href="#booking"
              className={`transition ${
                scrolled ? "hover:text-deep-plum" : "hover:text-pure-white"
              }`}
            >
              Book
            </a>
            <a
              href="#prep"
              className={`transition ${
                scrolled ? "hover:text-deep-plum" : "hover:text-pure-white"
              }`}
            >
              Prep
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={`tel:+${PHONE}`}
              aria-label={`Call ${PHONE_DISPLAY}`}
              className={`hidden items-center gap-1.5 rounded-full border px-4 py-2 text-label-sm transition sm:inline-flex ${
                scrolled
                  ? "border-lilac-line bg-pure-white text-deep-plum hover:border-deep-plum hover:bg-pale-lilac"
                  : "border-pure-white/50 bg-[#241236]/40 text-pure-white backdrop-blur-sm hover:bg-pure-white/20"
              }`}
            >
              <Phone className="h-3.5 w-3.5" />
              <span className="tabular-nums">{PHONE_DISPLAY}</span>
            </a>

            <a
              href="#booking"
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-label-sm uppercase transition ${
                scrolled
                  ? "bg-deep-plum text-pure-white hover:bg-deep-plum-hover"
                  : "bg-pure-white text-deep-plum hover:bg-pale-lilac"
              }`}
            >
              Book Now
              {selected.length > 0 && (
                <span
                  className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
                    scrolled
                      ? "bg-pure-white text-deep-plum"
                      : "bg-deep-plum text-pure-white"
                  }`}
                >
                  {selected.length}
                </span>
              )}
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Full-Bleed Conversational Hero — Instant CSS Load Animations */}
        <section className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-[#241236] md:min-h-[92svh] md:items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero.WebP"
            alt="Lash extensions and sculpted brows at Lashes and Brows by Lavender"
            className="hero-bg-animate absolute inset-0 h-full w-full object-cover object-[50%_18%]"
          />

          {/* Clear top so her face shines, strong dark fade at the bottom for readable text */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#241236] via-[#241236]/40 to-transparent md:bg-gradient-to-r md:from-[#241236]/90 md:via-[#241236]/45 md:to-transparent"
          />

          <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-20 pt-32 md:px-8 md:py-24">
            <div className="max-w-lg">
              <h1 className="hero-animate hero-delay-1 font-headline text-[34px] font-semibold leading-[1.08] tracking-tight text-pure-white sm:text-[48px] md:text-[58px]">
                Welcome to
                <span className="mt-1 block font-normal italic text-[#e9d8f7]">
                  Lavender.
                </span>
              </h1>

              <p className="hero-animate hero-delay-2 mt-2.5 text-[15px] leading-[22px] text-pure-white/90 md:mt-4 md:text-[17px] md:leading-[26px]">
                Lashes, brows &amp; lip blush in Kilimani.
              </p>

              <div className="hero-animate hero-delay-3 mt-6 grid grid-cols-2 gap-3 sm:flex sm:w-auto sm:flex-row">
                <a
                  href="#booking"
                  className="inline-flex items-center justify-center rounded-full bg-pure-white px-5 py-3 text-label-md text-deep-plum shadow-lg shadow-black/25 transition hover:-translate-y-0.5 hover:bg-pale-lilac sm:px-7 sm:py-3.5"
                >
                  Book Now
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center rounded-full border border-pure-white/60 bg-[#241236]/40 px-5 py-3 text-label-md text-pure-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-pure-white hover:bg-pure-white/20 sm:px-7 sm:py-3.5"
                >
                  Services
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section
          id="services"
          className="section-wash-services scroll-mt-20 py-16 md:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <Reveal className="mb-14 max-w-xl">
              <p className="text-label-sm uppercase text-logo-lavender">
                Service Menu
              </p>
              <h2 className="mt-2 font-headline text-section-title text-deep-plum md:text-[34px] md:leading-[40px]">
                Choose your treatments
              </h2>
              <p className="mt-3 text-body-md text-plum-muted">
                Tap <span className="font-semibold text-deep-plum">Add</span> on
                any service below to build your booking and send it straight to
                WhatsApp.
              </p>
            </Reveal>

            <div className="flex flex-col gap-16 md:gap-24">
              {CATEGORIES.map((category, idx) => (
                <div
                  key={category.title}
                  className="grid items-center gap-8 md:grid-cols-12 md:gap-12"
                >
                  <Reveal
                    variant={idx % 2 === 1 ? "right" : "left"}
                    className={`md:col-span-5 ${
                      idx % 2 === 1 ? "md:order-2" : "md:order-1"
                    }`}
                  >
                    <div className="group overflow-hidden rounded-[1.75rem] border border-lilac-line bg-pale-lilac shadow-md shadow-deep-plum/5">
                      <div className="aspect-[4/3] w-full overflow-hidden md:aspect-[4/4.3]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={category.image}
                          alt={category.alt}
                          className={`h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105 ${category.position}`}
                        />
                      </div>
                    </div>
                  </Reveal>

                  <Reveal
                    variant={idx % 2 === 1 ? "left" : "right"}
                    delay={100}
                    className={`md:col-span-7 ${
                      idx % 2 === 1 ? "md:order-1" : "md:order-2"
                    }`}
                  >
                    <h3 className="font-headline text-section-title text-deep-plum">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-body-md text-plum-muted">
                      {category.subtitle}
                    </p>

                    <ul className="mt-6 divide-y divide-lilac-line rounded-2xl border border-lilac-line bg-pure-white shadow-sm shadow-deep-plum/5">
                      {category.services.map((s) => {
                        const added = picked.includes(s.name);
                        return (
                          <li
                            key={s.name}
                            className="flex items-center justify-between gap-4 px-4 py-4 transition hover:bg-pale-lilac/60 sm:px-6"
                          >
                            <div className="min-w-0 flex-1">
                              <p className="text-item-title text-deep-plum">
                                {s.name}
                              </p>
                              {s.note && (
                                <p className="mt-0.5 text-body-sm text-plum-muted">
                                  {s.note}
                                </p>
                              )}
                            </div>

                            <div className="flex shrink-0 items-center gap-3 sm:gap-4">
                              <span className="text-body-md font-semibold tabular-nums text-deep-plum">
                                {formatKES(s.price)}
                              </span>
                              <button
                                type="button"
                                aria-pressed={added}
                                aria-label={`${added ? "Remove" : "Add"} ${s.name}`}
                                onClick={() => toggle(s.name)}
                                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-label-sm transition ${
                                  added
                                    ? "bg-deep-plum text-pure-white hover:bg-deep-plum-hover"
                                    : "border border-lilac-line bg-pale-lilac text-deep-plum hover:border-deep-plum hover:bg-pure-white"
                                }`}
                              >
                                {added ? (
                                  <>
                                    <Check className="h-3.5 w-3.5" />
                                    Added
                                  </>
                                ) : (
                                  <>
                                    <Plus className="h-3.5 w-3.5" />
                                    Add
                                  </>
                                )}
                              </button>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Booking Section */}
        <section
          id="booking"
          className="section-wash-booking scroll-mt-20 py-16 md:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <Reveal className="mb-10 max-w-xl">
              <p className="text-label-sm uppercase text-logo-lavender">
                Appointment
              </p>
              <h2 className="mt-2 font-headline text-section-title text-deep-plum md:text-[34px] md:leading-[40px]">
                Book your visit
              </h2>
              <p className="mt-2 text-body-md text-plum-muted">
                Pick your date, preferred arrival time, and confirm on WhatsApp.
              </p>
            </Reveal>

            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              <Reveal
                variant="left"
                className="flex flex-col gap-6 rounded-[1.75rem] border border-lilac-line bg-pure-white p-6 shadow-sm sm:p-8 lg:col-span-7"
              >
                <label className="flex flex-col gap-2 text-label-md text-deep-plum">
                  Your Name
                  <input
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-lilac-line bg-pale-lilac/60 px-4 py-3 text-body-md font-normal text-deep-plum placeholder:text-disabled-ink focus:border-deep-plum focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-deep-plum/15"
                  />
                </label>

                <label className="flex flex-col gap-2 text-label-md text-deep-plum">
                  Preferred Date
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl border border-lilac-line bg-pale-lilac/60 px-4 py-3 text-body-md font-normal tabular-nums text-deep-plum focus:border-deep-plum focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-deep-plum/15"
                  />
                </label>

                <div className="flex flex-col gap-2.5">
                  <span className="text-label-md text-deep-plum">
                    Preferred Arrival Time
                  </span>
                  <div
                    className="flex flex-wrap gap-2"
                    role="group"
                    aria-label="Preferred Arrival Time"
                  >
                    {TIMES.map((t) => (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={time === t}
                        onClick={() => setTime(t)}
                        className={`rounded-full px-4 py-2 text-label-sm tabular-nums transition ${
                          time === t
                            ? "bg-deep-plum text-pure-white"
                            : "border border-lilac-line bg-pale-lilac/60 text-deep-plum hover:border-deep-plum hover:bg-pure-white"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>

                  {time === "Other Time" && (
                    <input
                      autoFocus
                      type="text"
                      aria-label="Enter preferred arrival time"
                      placeholder="Enter preferred time (e.g. 1:00 PM)"
                      value={customTime}
                      onChange={(e) => setCustomTime(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-lilac-line bg-pale-lilac/60 px-4 py-3 text-body-md text-deep-plum placeholder:text-disabled-ink focus:border-deep-plum focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-deep-plum/15"
                    />
                  )}
                </div>
              </Reveal>

              <Reveal
                variant="right"
                delay={100}
                className="flex flex-col gap-5 rounded-[1.75rem] border border-lilac-line bg-pale-lilac p-6 sm:p-8 lg:sticky lg:top-24 lg:col-span-5"
              >
                <div className="flex items-baseline justify-between gap-2 border-b border-lilac-line pb-4">
                  <span className="text-label-sm uppercase text-plum-muted">
                    Summary
                  </span>
                  <span className="text-2xl font-semibold tabular-nums text-deep-plum">
                    {formatKES(total)}
                  </span>
                </div>

                {selected.length === 0 ? (
                  <p className="py-2 text-body-sm text-plum-muted">
                    No services selected yet. Tap{" "}
                    <a
                      href="#services"
                      className="font-semibold text-deep-plum underline underline-offset-4"
                    >
                      Add
                    </a>{" "}
                    on any service above to include it.
                  </p>
                ) : (
                  <ul className="flex flex-col gap-2.5">
                    {selected.map((s) => (
                      <li
                        key={s.name}
                        className="flex items-center justify-between gap-3 text-body-sm"
                      >
                        <div className="flex min-w-0 items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggle(s.name)}
                            aria-label={`Remove ${s.name}`}
                            className="rounded-full p-1 text-plum-muted transition hover:bg-pure-white hover:text-deep-plum"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                          <span className="truncate font-medium text-deep-plum">
                            {s.name}
                          </span>
                        </div>
                        <span className="shrink-0 font-semibold tabular-nums text-deep-plum">
                          {formatKES(s.price)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-1 flex flex-col gap-2.5 border-t border-lilac-line pt-4">
                  <button
                    type="button"
                    disabled={!ready}
                    onClick={book}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-label-md tabular-nums transition ${
                      ready
                        ? "bg-deep-plum text-pure-white hover:bg-deep-plum-hover"
                        : "cursor-not-allowed bg-disabled-bg text-disabled-ink"
                    }`}
                  >
                    <MessageCircle className="h-4 w-4" />
                    Book on WhatsApp · {PHONE_DISPLAY}
                  </button>
                  <p className="text-center text-body-sm text-plum-muted">
                    We&apos;ll confirm your slot directly on WhatsApp.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Prep Checklist */}
        <section
          id="prep"
          className="section-wash-prep scroll-mt-20 py-16 md:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <Reveal variant="scale">
              <div className="rounded-[2rem] border border-lilac-line bg-pale-lilac/60 p-6 sm:p-10">
                <div className="mb-8 border-b border-lilac-line pb-5">
                  <p className="text-label-sm uppercase text-logo-lavender">
                    Prep Checklist
                  </p>
                  <h2 className="mt-2 font-headline text-section-title text-deep-plum">
                    Before Your Lash &amp; Brow Appointment
                  </h2>
                </div>

                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {PREP.map(({ Icon, text }, i) => (
                    <li
                      key={text}
                      data-reveal="up"
                      style={
                        { "--reveal-delay": `${i * 55}ms` } as CSSProperties
                      }
                      className="flex items-start gap-3.5 rounded-2xl border border-lilac-line bg-pure-white p-4 transition hover:-translate-y-0.5 hover:shadow-md hover:shadow-deep-plum/5"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pale-lilac text-deep-plum">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="text-body-sm text-plum-muted">
                        {text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="section-wash-footer pt-24 text-pure-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 pb-24 md:flex-row md:items-start md:justify-between md:px-8 md:pb-16">
          <Reveal className="max-w-sm">
            <p className="font-headline text-section-title">
              Lashes &amp; Brows by Lavender
            </p>
            <p className="mt-2 text-body-sm text-lilac-line">
              Look Beautiful, Feel Confident · Kilimani, Nairobi
            </p>

            <div className="mt-6 flex flex-col gap-3 text-body-sm">
              <a
                href="https://maps.google.com/?q=Trinity+Garden+Kilimani+Road+Nairobi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-pale-lilac transition hover:text-pure-white"
              >
                <MapPin className="h-4 w-4 shrink-0 text-logo-lavender" />
                <span className="underline decoration-logo-lavender underline-offset-4">
                  Trinity Garden, off Kilimani Road, Nairobi
                </span>
              </a>
              <a
                href={`tel:+${PHONE}`}
                className="inline-flex items-center gap-2.5 text-pale-lilac transition hover:text-pure-white"
              >
                <Phone className="h-4 w-4 shrink-0 text-logo-lavender" />
                <span className="tabular-nums">{PHONE_DISPLAY}</span>
              </a>
            </div>
          </Reveal>

          <Reveal
            delay={120}
            className="flex flex-col gap-4 rounded-2xl border border-logo-lavender/50 bg-deep-plum-hover p-6 md:min-w-[320px]"
          >
            <h3 className="flex items-center gap-2 text-label-sm uppercase text-lilac-line">
              <HeartHandshake className="h-4 w-4" />
              Studio Policies
            </h3>
            <ul className="flex flex-col gap-3">
              {POLICIES.map(({ Icon, text }) => (
                <li
                  key={text}
                  className="flex items-center gap-3 text-body-sm text-pure-white"
                >
                  <Icon className="h-4 w-4 shrink-0 text-logo-lavender" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
            <div className="mt-2 flex gap-2.5">
              <a
                href={`tel:+${PHONE}`}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-lilac-line/60 px-4 py-2.5 text-label-sm uppercase text-pure-white transition hover:bg-pure-white hover:text-deep-plum"
              >
                <Phone className="h-4 w-4" />
                Call
              </a>
              <a
                href={`https://wa.me/${PHONE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-pure-white px-4 py-2.5 text-label-sm uppercase text-deep-plum transition hover:bg-pale-lilac"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </footer>

      {/* Floating Easy-Access Call & WhatsApp Dock */}
      <div
        aria-label="Quick contact"
        className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5 md:bottom-6 md:right-6"
      >
        <a
          href={`tel:+${PHONE}`}
          aria-label={`Call studio at ${PHONE_DISPLAY}`}
          className="inline-flex h-12 items-center gap-2 rounded-full border border-lilac-line bg-pure-white px-4 text-label-sm text-deep-plum shadow-lg shadow-deep-plum/15 transition hover:-translate-y-0.5 hover:border-deep-plum hover:bg-pale-lilac"
        >
          <Phone className="h-4 w-4 text-deep-plum" />
          <span className="hidden sm:inline">Call</span>
        </a>
        <a
          href={`https://wa.me/${PHONE}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="animate-soft-pulse inline-flex h-12 items-center gap-2 rounded-full bg-deep-plum px-5 text-label-sm text-pure-white transition hover:-translate-y-0.5 hover:bg-deep-plum-hover"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
