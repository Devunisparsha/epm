"use client";
import { useState, useCallback, useEffect, useRef, memo } from "react";
import { Carousel } from "./components";
import Link from "next/link";
import { m, AnimatePresence } from "framer-motion";
import {
  Download,
  MapPin,
  Clock,
  X,
  Sparkles,
  Radio,
  Calendar,
  Youtube,
  PlayCircle,
  BookOpen,
  ArrowUpRight,
  Phone,
  Navigation,
} from "lucide-react";
import {
  MINISTRY_INFO,
  SOCIAL_CHANNELS,
  WORSHIP_LOCATIONS,
  PRAYER_SCHEDULES,
  REGULAR_WEEKLY_SERVICES,
  MAJOR_2026_EVENTS,
  RECENT_SERMONS_DEC_2026,
  type WorshipLocation,
} from "./ministryData";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Carousel />
      <QuickInfoStrip />
      <NewYearBanner />
      <EpaphraMinistries />
      <WeeklyServices />
      <WorshipPlaces />
      <MajorEventsSection />
      <RecentSermonsSection />
      <MagazineDisplay />
    </main>
  );
}

// ---------------- Quick Info Strip --------------
const QuickInfoStrip = memo(function QuickInfoStrip() {
  const quickItems = [
    {
      label: "Weekly Services",
      detail: "Sun Worship & Sat Fasting",
      href: "#weekly-services",
      icon: Clock,
      external: false,
    },
    {
      label: "4 Worship Centers",
      detail: "Timings & Directions",
      href: "#worship-locations",
      icon: MapPin,
      external: false,
    },
    {
      label: "Devuni Sparsha",
      detail: "Free Bi-Monthly Magazine",
      href: "/library",
      icon: BookOpen,
      external: false,
    },
    {
      label: "Call / WhatsApp",
      detail: MINISTRY_INFO.phoneDisplay,
      href: MINISTRY_INFO.phoneHref,
      icon: Phone,
      external: false,
    },
  ];

  return (
    <section
      aria-label="Quick ministry shortcuts"
      className="px-3 sm:px-4 md:px-6 pb-8 bg-white"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {quickItems.map((item) => {
            const Icon = item.icon;
            const isInternalPage = item.href.startsWith("/");
            const cardClasses =
              "group flex items-center gap-4 p-4 md:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-white hover:border-primary/30 hover:shadow-md hover:-translate-y-0.5 active:scale-[0.99] transition-[background-color,border-color,box-shadow,transform] duration-200";
            const inner = (
              <>
                <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-slate-900 text-sm md:text-base truncate">
                    {item.label}
                  </p>
                  <p className="text-xs md:text-sm text-slate-600 truncate">
                    {item.detail}
                  </p>
                </div>
              </>
            );

            return isInternalPage ? (
              <Link
                key={item.label}
                href={item.href}
                className={cardClasses}
                prefetch={true}
              >
                {inner}
              </Link>
            ) : (
              <a key={item.label} href={item.href} className={cardClasses}>
                {inner}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
});

// Optimized GPU-only fade-in animation variants
const fadeInLeft = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease: "easeOut" as const },
  },
};

const fadeInRight = {
  hidden: { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease: "easeOut" as const },
  },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

// ---------------- New Year 2027 Banner --------------
const NewYearBanner = memo(function NewYearBanner() {
  return (
    <section className="px-4 md:px-6 pb-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={fadeInUp}
          className="relative overflow-hidden rounded-[2rem] md:rounded-[3rem] bg-gradient-premium p-8 md:p-12 text-white shadow-premium"
        >
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-black/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/25 text-xs sm:text-sm font-bold uppercase tracking-wider">
                <Sparkles size={14} aria-hidden="true" />
                <span>{MINISTRY_INFO.newYear2027.badge}</span>
              </div>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
                {MINISTRY_INFO.newYear2027.theme}
              </h2>
              <p className="text-white/90 text-base md:text-lg font-light leading-relaxed">
                {MINISTRY_INFO.newYear2027.greeting}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href={SOCIAL_CHANNELS.youtube.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white text-primary rounded-2xl font-black text-sm md:text-base hover:bg-slate-100 active:scale-[0.98] transition-[background-color,transform] duration-150 shadow-lg focus-visible:outline-white"
              >
                <Youtube size={18} aria-hidden="true" />
                Watch DEVUNI SPARSHA
              </a>
              <Link
                href="/message"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white/15 text-white border border-white/25 rounded-2xl font-bold text-sm md:text-base hover:bg-white/25 active:scale-[0.98] transition-[background-color,transform] duration-150 focus-visible:outline-white"
                prefetch={true}
              >
                Recent Messages
              </Link>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
});

// ---------------- About --------------
const EpaphraMinistries = memo(function EpaphraMinistries() {
  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInLeft}
            className="w-full md:w-1/2 text-center md:text-left"
          >
            <div className="relative group inline-block md:block">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity" />
              <img
                src="/Logo.png"
                alt="Epaphras Ministries Logo"
                width={256}
                height={256}
                loading="lazy"
                decoding="async"
                className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-64 md:h-64 rounded-full shadow-premium mx-auto md:mx-0 object-cover border-4 border-white"
              />
            </div>

            <h2 className="mt-8 md:mt-12 text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter text-primary leading-tight">
              A Life of <span className="text-secondary">Example</span>
            </h2>
            <p className="mt-4 md:mt-6 text-lg md:text-xl text-slate-600 font-light leading-relaxed">
              {MINISTRY_INFO.mission}
            </p>
          </m.div>

          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInRight}
            className="w-full md:w-1/2 space-y-8 md:space-y-10"
          >
            <div className="glass p-8 rounded-3xl border border-primary/10 shadow-premium">
              <h3 className="text-3xl font-bold mb-6 text-primary font-telugu">
                ఎపఫ్రా మినిస్ట్రీస్ ప్రయాణం
              </h3>
              <div className="space-y-4 text-slate-700 leading-relaxed font-telugu text-lg">
                <p>
                  బ్రదర్ ఎపఫ్రా గారు 1998 లో ఇద్దరికి క్రీస్తు ప్రేమను
                  బోధించుట ప్రారంభించి, దైవ చిత్తానుసారముగా 2004 లో ఎపఫ్రా
                  మినిస్ట్రీస్ ను స్థాపించారు.
                </p>
                <p>
                  హైదరాబాద్ పరిసర ప్రాంతాలలో నిర్వహిస్తున్న ఆరాధనలు, సువార్త
                  సభల ద్వారా అన్యులు, నామకార్ధపు అనుభవములలో ఉన్నవారిని దేవుని
                  రాజ్యము కొరకు సిద్దపరుస్తున్నారు.
                </p>
                <p>
                  క్రీస్తు గురించి బోధించుట మాత్రమే కాదు గాని, బోధించిన దాని
                  ప్రకారం జీవించడం ద్వారా అనేకులను క్రీస్తు వైపు
                  ఆకర్షించవచ్చని నమ్ముతున్నాము.
                </p>
              </div>
            </div>

            <div className="bg-primary/5 p-8 rounded-3xl border border-primary/10">
              <div className="space-y-4 text-slate-700 leading-relaxed text-lg italic">
                <p>&quot;{MINISTRY_INFO.history}&quot;</p>
                <p>
                  &quot;Our mission is not just to teach about Christ, but to
                  live according to His teaching, believing that a life lived as
                  an example can attract many toward Him.&quot;
                </p>
              </div>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
});

// ---------------- Weekly Services --------------
const WeeklyServices = memo(function WeeklyServices() {
  return (
    <section
      id="weekly-services"
      className="py-16 md:py-24 bg-slate-50 relative overflow-hidden cv-auto"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-4">
            <Radio size={14} aria-hidden="true" />
            <span>Live &amp; In-Person</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tighter text-primary mb-4">
            Regular Weekly <span className="text-secondary">Services</span>
          </h2>
          <p className="text-base sm:text-xl text-slate-600 font-light max-w-2xl mx-auto">
            Gather with us in fellowship each week or join the live broadcast on
            the DEVUNI SPARSHA YouTube channel.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {REGULAR_WEEKLY_SERVICES.map((service, index) => (
            <m.article
              key={service.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { delay: index * 0.08, duration: 0.4 },
                },
              }}
              className="bg-white p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] border border-slate-200/70 shadow-premium flex flex-col justify-between gap-6 hover:border-primary/25 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                    {service.schedule}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-red-700 bg-red-50 px-3 py-1 rounded-full">
                    <Radio size={12} aria-hidden="true" />
                    Live Streamed
                  </span>
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-1">
                  {service.title}
                </h3>
                <p className="font-telugu text-primary font-bold text-xl mb-4">
                  {service.teluguTitle}
                </p>
                <p className="text-slate-600 leading-relaxed mb-4">
                  {service.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-sm text-slate-600 font-medium">
                <MapPin
                  size={16}
                  className="text-primary shrink-0"
                  aria-hidden="true"
                />
                <span>{service.locations}</span>
              </div>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  );
});

// ---------------- Major 2026 Events --------------
const MajorEventsSection = memo(function MajorEventsSection() {
  return (
    <section className="py-16 md:py-24 bg-slate-50 relative overflow-hidden cv-auto">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 md:mb-16 gap-6 text-center md:text-left">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tighter text-primary mb-4">
              2026 <span className="text-secondary">Highlights</span> &amp;
              Events
            </h2>
            <p className="text-base sm:text-xl text-slate-600 font-light">
              Revisit special services, Christmas celebrations, outreach events,
              and live youth gatherings from DEVUNI SPARSHA.
            </p>
          </div>
          <a
            href={SOCIAL_CHANNELS.youtube.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-primary text-white rounded-full font-bold hover:bg-primary-dark active:scale-[0.98] transition-[background-color,transform] duration-150 shadow-premium"
          >
            <Youtube size={18} aria-hidden="true" />
            DEVUNI SPARSHA YouTube
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {MAJOR_2026_EVENTS.map((event, index) => (
            <m.article
              key={`${event.title}-${event.date}`}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { delay: index * 0.06, duration: 0.4 },
                },
              }}
              className="bg-white p-7 md:p-8 rounded-[2rem] border border-slate-200/70 shadow-premium flex flex-col justify-between gap-6 hover:border-primary/25 hover:-translate-y-1 transition-[border-color,transform] duration-200"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">
                    <Calendar size={12} aria-hidden="true" />
                    {event.date}
                  </span>
                  {event.highlight && (
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                      {event.highlight}
                    </span>
                  )}
                </div>
                <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-3 leading-snug">
                  {event.title}
                </h3>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-4">
                  {event.description}
                </p>
                <div className="flex items-center gap-2 text-xs md:text-sm text-slate-600 font-medium">
                  <MapPin
                    size={14}
                    className="text-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span>{event.location}</span>
                </div>
              </div>

              {event.youtubeUrl ? (
                <a
                  href={event.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl bg-slate-900 text-white font-bold text-sm hover:bg-red-600 active:scale-[0.98] transition-[background-color,transform] duration-150"
                >
                  <PlayCircle size={18} aria-hidden="true" />
                  Watch on YouTube
                </a>
              ) : (
                <a
                  href={SOCIAL_CHANNELS.youtube.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl bg-primary/10 text-primary font-bold text-sm hover:bg-primary hover:text-white active:scale-[0.98] transition-[background-color,color,transform] duration-150"
                >
                  <Youtube size={18} aria-hidden="true" />
                  View on Channel
                </a>
              )}
            </m.article>
          ))}
        </div>
      </div>
    </section>
  );
});

// ---------------- Recent December 2026 Sermons --------------
const RecentSermonsSection = memo(function RecentSermonsSection() {
  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden cv-auto">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 md:mb-16 gap-6 text-center md:text-left">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tighter text-primary mb-4">
              Recent <span className="text-secondary">Sermons</span>
            </h2>
            <p className="text-base sm:text-xl text-slate-600 font-light">
              December 2026 messages preached across Chintal, Pedda Amberpet,
              and Bhagyalatha fellowships.
            </p>
          </div>
          <Link
            href="/message"
            className="w-full sm:w-auto px-8 py-4 bg-primary text-white rounded-full font-bold hover:bg-primary-dark active:scale-[0.98] transition-[background-color,transform] duration-150 shadow-premium text-center"
            prefetch={true}
          >
            All Messages &amp; Series
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {RECENT_SERMONS_DEC_2026.map((sermon, index) => (
            <m.article
              key={`${sermon.englishTitle}-${sermon.date}`}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { delay: index * 0.05, duration: 0.4 },
                },
              }}
              className="group glass p-7 rounded-[2rem] border border-slate-200/70 hover:border-primary/25 hover:-translate-y-1 transition-[border-color,transform] duration-200 shadow-premium flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {sermon.serviceType}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    {sermon.date}
                  </span>
                </div>
                <h3 className="font-telugu text-2xl font-bold text-primary mb-1">
                  {sermon.teluguTitle}
                </h3>
                <p className="text-lg font-bold text-slate-900 mb-3">
                  {sermon.englishTitle}
                </p>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <MapPin
                    size={14}
                    className="text-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span>{sermon.location}</span>
                </div>
              </div>

              {sermon.youtubeUrl ? (
                <a
                  href={sermon.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-5 py-3 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-primary active:scale-[0.98] transition-[background-color,transform] duration-150"
                >
                  <span className="inline-flex items-center gap-2">
                    <PlayCircle size={16} aria-hidden="true" />
                    Watch Sermon
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ) : (
                <a
                  href={SOCIAL_CHANNELS.youtube.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-5 py-3 rounded-xl bg-primary/10 text-primary font-bold text-sm hover:bg-primary hover:text-white active:scale-[0.98] transition-[background-color,color,transform] duration-150"
                >
                  <span className="inline-flex items-center gap-2">
                    <Youtube size={16} aria-hidden="true" />
                    Browse on Channel
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </m.article>
          ))}
        </div>
      </div>
    </section>
  );
});

// --------------------------Magazines------------------------
interface Magazine {
  name: string;
  month: string;
  image: string;
  download_url: string;
}

const magazines: Magazine[] = [
  {
    name: "Devuni Sparsha",
    month: "Nov Dec 2026",
    image: "/magazine/nov_dec_2026.jpg",
    download_url:
      "https://drive.google.com/file/d/16CVBl90kBfW7b31Hymo667peKSo82vE7/view?usp=sharing",
  },
  {
    name: "Devuni Sparsha",
    month: "Sep Oct 2026",
    image: "/magazine/sep_oct_2026.jpg",
    download_url:
      "https://drive.google.com/file/d/1P2lGIB3Tx7QZYf_qp33a_aqSG1MsA0t9/view?usp=sharing",
  },
];

const MagazineDisplay = memo(function MagazineDisplay() {
  return (
    <section className="py-16 md:py-24 bg-slate-50 relative overflow-hidden cv-auto">
      <div
        className="absolute top-0 left-0 w-full h-full opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(var(--primary) 1.2px, transparent 1.2px)`,
          backgroundSize: "12px 12px",
        }}
      />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-10 md:mb-16 gap-6 text-center md:text-left">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-4">
              <BookOpen size={14} aria-hidden="true" />
              <span>Bi-Monthly Magazines • Resource Stall</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tighter text-primary mb-4 md:mb-6">
              Publications
            </h2>
            <p className="text-lg md:text-xl text-slate-600 font-light">
              Stay connected with our latest spiritual insights through our
              Devuni Sparsha bi-monthly magazines — available digitally below
              and at the church resource stall.
            </p>
          </div>
          <Link
            href="/library"
            className="w-full sm:w-auto px-8 py-4 bg-primary text-white rounded-full font-bold hover:bg-primary-dark active:scale-[0.98] transition-[background-color,transform] duration-150 shadow-premium text-center"
            prefetch={true}
          >
            View All Issues
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {magazines.map((magazine, index) => (
            <m.article
              key={magazine.month}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { delay: index * 0.08, duration: 0.4 },
                },
              }}
              className="group relative overflow-hidden rounded-3xl md:rounded-[2.5rem] bg-white border border-slate-200/70 shadow-premium flex flex-col sm:flex-row hover:border-primary/25 transition-colors"
            >
              <div className="relative w-full sm:w-2/5 aspect-[4/3] sm:aspect-[3/4] overflow-hidden bg-slate-100">
                <img
                  src={magazine.image}
                  alt={`${magazine.name} - ${magazine.month}`}
                  width={411}
                  height={623}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="p-6 md:p-10 flex flex-col justify-between flex-1">
                <div>
                  <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold mb-3 md:mb-4">
                    BI-MONTHLY MAGAZINE
                  </div>
                  <h3 className="text-xl md:text-3xl font-black text-slate-900 mb-1 md:mb-2">
                    {magazine.name}
                  </h3>
                  <p className="text-slate-600 text-base md:text-lg mb-6 md:mb-8">
                    {magazine.month}
                  </p>
                </div>

                <a
                  href={magazine.download_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl bg-slate-900 text-white font-bold hover:bg-primary active:scale-[0.98] transition-[background-color,transform] duration-150 group/btn"
                >
                  <Download
                    size={20}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover/btn:translate-y-0.5"
                  />
                  Download PDF
                </a>
              </div>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  );
});

//------------------------ Worship places------------------------
const WorshipPlaces = memo(function WorshipPlaces() {
  const [selectedPlace, setSelectedPlace] = useState<WorshipLocation | null>(
    null,
  );
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const openModal = useCallback(
    (place: WorshipLocation, triggerEl: HTMLButtonElement | null) => {
      triggerRef.current = triggerEl;
      setSelectedPlace(place);
    },
    [],
  );

  const closeModal = useCallback(() => {
    setSelectedPlace(null);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (!selectedPlace) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => closeButtonRef.current?.focus());

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedPlace, closeModal]);

  return (
    <section
      id="worship-locations"
      className="py-16 md:py-24 bg-white relative overflow-hidden cv-auto"
    >
      <div
        className="absolute top-0 left-0 w-full h-full opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(var(--primary) 1px, transparent 1px)`,
          backgroundSize: "10px 10px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tighter text-primary mb-4 md:mb-6">
            Worship Locations &amp; Branches
          </h2>
          <p className="text-base sm:text-xl text-slate-600 font-light max-w-2xl mx-auto">
            Join us for worship, fasting prayer, and special outreach events at
            our centers in and around Hyderabad.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WORSHIP_LOCATIONS.map((place, index) => (
            <m.button
              key={place.id}
              type="button"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-30px" }}
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { delay: index * 0.07, duration: 0.4 },
                },
              }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              onClick={(e) => openModal(place, e.currentTarget)}
              aria-haspopup="dialog"
              className="relative aspect-[4/5] sm:aspect-[3/4] rounded-3xl md:rounded-[2.25rem] overflow-hidden group cursor-pointer shadow-premium border border-slate-200/70 bg-slate-900 text-left w-full focus-visible:outline-primary"
            >
              <img
                src={place.image}
                alt={place.name}
                width={800}
                height={1000}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-primary/35 to-transparent p-6 flex flex-col justify-end">
                <span className="text-[11px] font-bold uppercase tracking-wider text-secondary-light mb-1">
                  {place.role}
                </span>
                <h3 className="text-white text-xl font-bold mb-1.5">
                  {place.name}
                </h3>
                <p className="inline-flex items-center gap-1.5 text-white/95 text-xs font-semibold bg-white/15 backdrop-blur-sm border border-white/20 px-2.5 py-1 rounded-lg w-fit mb-2.5">
                  <Clock size={12} className="shrink-0" aria-hidden="true" />
                  <span>{place.quickSummary}</span>
                </p>
                <div className="flex items-center text-white/90 gap-1.5 text-xs font-medium">
                  <MapPin size={14} className="shrink-0" aria-hidden="true" />
                  <span>View Full Schedule &amp; Directions</span>
                </div>
              </div>
            </m.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedPlace && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="worship-place-modal-title"
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8"
          >
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 bg-foreground/65 backdrop-blur-md"
              onClick={closeModal}
              aria-hidden="true"
            />
            <m.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="relative w-full max-w-4xl bg-white rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl max-h-[92vh] flex flex-col"
            >
              <div className="relative h-44 sm:h-56 md:h-72 shrink-0 bg-slate-900">
                <img
                  src={selectedPlace.image}
                  alt={selectedPlace.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent" />
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeModal}
                  className="absolute top-4 right-4 md:top-6 md:right-6 p-2.5 rounded-full bg-white/85 backdrop-blur-md text-primary hover:bg-primary hover:text-white transition-colors shadow-lg active:scale-95"
                  aria-label="Close worship schedule modal"
                >
                  <X size={20} className="md:w-6 md:h-6" />
                </button>
              </div>

              <div className="p-6 md:p-10 -mt-8 md:-mt-12 relative z-10 overflow-y-auto flex-1 custom-scrollbar">
                <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-3">
                  {selectedPlace.role}
                </span>
                <h4
                  id="worship-place-modal-title"
                  className="text-2xl md:text-4xl font-black text-primary mb-3 tracking-tighter leading-tight"
                >
                  {selectedPlace.name}
                </h4>

                {selectedPlace.address && (
                  <p className="flex items-start gap-2 text-slate-600 text-sm md:text-base mb-4">
                    <MapPin
                      size={18}
                      className="text-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{selectedPlace.address}</span>
                  </p>
                )}

                {selectedPlace.livestreamNote && (
                  <p className="inline-flex items-center gap-2 text-xs md:text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-xl mb-6">
                    <Radio size={15} className="shrink-0" aria-hidden="true" />
                    <span>{selectedPlace.livestreamNote}</span>
                  </p>
                )}

                <div
                  className={`grid grid-cols-1 ${PRAYER_SCHEDULES.filter((p) => p.place === selectedPlace.id).length > 2 ? "lg:grid-cols-2" : "max-w-2xl"} gap-4 md:gap-6`}
                >
                  {PRAYER_SCHEDULES.filter(
                    (p) => p.place === selectedPlace.id,
                  ).map((prayer) => (
                    <div
                      key={prayer.id}
                      className="flex items-center gap-4 md:gap-6 p-4 md:p-6 rounded-2xl bg-slate-50 border border-slate-200/70 group hover:border-primary/25 hover:bg-white hover:shadow-md transition-[border-color,background-color,box-shadow] duration-200"
                    >
                      <div className="p-3 md:p-4 rounded-xl bg-white shadow-sm text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                        <Clock
                          size={20}
                          className="md:w-6 md:h-6"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-1 gap-1">
                          <span className="font-bold text-base md:text-lg text-slate-900">
                            {prayer.day}
                          </span>
                          <span className="text-primary font-black uppercase text-xs sm:text-sm tracking-wider bg-primary/10 px-2.5 py-0.5 rounded-md w-fit">
                            {prayer.time}
                          </span>
                        </div>
                        <p className="text-slate-700 font-telugu text-base md:text-lg leading-relaxed">
                          {prayer.description}
                        </p>
                        {prayer.subtitle && (
                          <p className="text-slate-500 text-xs font-medium mt-0.5">
                            {prayer.subtitle}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 md:mt-10 flex flex-col sm:flex-row gap-3">
                  <a
                    href={selectedPlace.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-4 px-5 rounded-2xl bg-slate-900 text-white font-bold text-sm md:text-base hover:bg-slate-800 transition-[background-color,transform] duration-150 active:scale-[0.98]"
                  >
                    <Navigation size={18} aria-hidden="true" />
                    Get Directions
                  </a>
                  <a
                    href={MINISTRY_INFO.phoneHref}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-4 px-5 rounded-2xl bg-primary/10 text-primary font-bold text-sm md:text-base hover:bg-primary/20 transition-[background-color,transform] duration-150 active:scale-[0.98]"
                  >
                    <Phone size={18} aria-hidden="true" />
                    Call {MINISTRY_INFO.phoneDisplay}
                  </a>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="sm:w-auto px-7 py-4 rounded-2xl bg-primary text-white font-bold text-sm md:text-base hover:bg-primary-dark hover:shadow-lg transition-[background-color,box-shadow,transform] duration-150 shadow-premium active:scale-[0.98]"
                  >
                    Close Schedule
                  </button>
                </div>
              </div>
            </m.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
});
