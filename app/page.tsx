"use client";
import { useState, useCallback, useEffect, useRef, memo } from "react";
import { Carousel } from "./components";
import { SkeletonImage } from "./Skeleton";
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
  Volume2,
  VolumeX,
  Play,
  Pause,
} from "lucide-react";
import {
  MINISTRY_INFO,
  SOCIAL_CHANNELS,
  WORSHIP_LOCATIONS,
  PRAYER_SCHEDULES,
  REGULAR_WEEKLY_SERVICES,
  MAJOR_2026_EVENTS,
  RECENT_SERMONS_DEC_2026,
} from "./ministryData";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Carousel />
      <QuickInfoStrip />
      <PromiseCard />
      <MinistryBanner />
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
      label: "Worship Centers",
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

// ---------------- Ministries Promise Card --------------
const PromiseCard = memo(function PromiseCard() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const { promise } = MINISTRY_INFO.featuredBanner;

  // Defer downloading the 4.5 MB promise video until the section nears the viewport
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (typeof IntersectionObserver === "undefined") {
      setShouldLoadVideo(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadVideo(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px", threshold: 0.05 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldLoadVideo) return;
    const video = videoRef.current;
    if (!video) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) {
      video.pause();
      setIsPlaying(false);
    } else {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      }
    }
  }, [shouldLoadVideo]);

  const togglePlay = useCallback(() => {
    if (!shouldLoadVideo) {
      setShouldLoadVideo(true);
      return;
    }
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, [shouldLoadVideo]);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="ministry-promise"
      aria-labelledby="ministry-promise-heading"
      className="px-4 md:px-6 pb-8 md:pb-10 bg-white scroll-mt-28"
    >
      <div className="max-w-7xl mx-auto">
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={fadeInUp}
          className="relative overflow-hidden rounded-[2rem] md:rounded-[3rem] bg-gradient-to-br from-fourth via-white to-sky-50/80 border border-primary/15 shadow-premium p-5 sm:p-8 lg:p-10"
        >
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            {/* Animated Promise Card Video */}
            <div className="lg:col-span-7">
              <div className="relative aspect-video w-full overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] bg-slate-950 shadow-premium-dark ring-1 ring-slate-900/15">
                {/* Poster image with shimmer skeleton until video frames are ready */}
                {!isVideoReady && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 z-[1] pointer-events-none"
                  >
                    <SkeletonImage
                      src={promise.posterSrc}
                      alt=""
                      tone="dark"
                      width={1280}
                      height={720}
                      className="w-full h-full object-cover"
                    />
                    {shouldLoadVideo && (
                      <div className="absolute inset-0 skeleton-shimmer-dark opacity-35" />
                    )}
                  </div>
                )}
                <video
                  ref={videoRef}
                  src={shouldLoadVideo ? promise.videoSrc : undefined}
                  poster={promise.posterSrc}
                  loop
                  muted={isMuted}
                  playsInline
                  preload={shouldLoadVideo ? "metadata" : "none"}
                  onLoadedData={() => setIsVideoReady(true)}
                  onCanPlay={() => setIsVideoReady(true)}
                  onPlay={() => {
                    setIsVideoReady(true);
                    setIsPlaying(true);
                  }}
                  onPause={() => setIsPlaying(false)}
                  aria-label="Epaphras Ministries Promise Card video — Deuteronomy 28:8"
                  className={`relative z-[2] w-full h-full object-cover transition-opacity duration-500 ${
                    isVideoReady ? "opacity-100" : "opacity-0"
                  }`}
                />

                {/* Video quick controls */}
                <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-[3] flex items-center gap-2">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? "Pause promise video" : "Play promise video"}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/65 backdrop-blur-md border border-white/20 text-white text-xs font-bold hover:bg-slate-950/85 active:scale-95 transition-[background-color,transform] duration-150 focus-visible:outline-white"
                  >
                    {isPlaying ? (
                      <Pause size={13} aria-hidden="true" />
                    ) : (
                      <Play size={13} aria-hidden="true" />
                    )}
                    <span className="hidden sm:inline">
                      {isPlaying ? "Pause" : "Play"}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? "Unmute promise video" : "Mute promise video"}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/65 backdrop-blur-md border border-white/20 text-white text-xs font-bold hover:bg-slate-950/85 active:scale-95 transition-[background-color,transform] duration-150 focus-visible:outline-white"
                  >
                    {isMuted ? (
                      <VolumeX size={13} aria-hidden="true" />
                    ) : (
                      <Volume2 size={13} aria-hidden="true" />
                    )}
                    <span className="hidden sm:inline">
                      {isMuted ? "Sound Off" : "Sound On"}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Promise Text & Actions */}
            <div className="lg:col-span-5 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
                <Sparkles size={13} aria-hidden="true" />
                <span>{promise.badge}</span>
              </div>

              <h2
                id="ministry-promise-heading"
                className="text-2xl sm:text-3xl font-black text-primary leading-snug font-telugu"
              >
                &ldquo;{promise.teluguVerse}&rdquo;
              </h2>

              <blockquote className="text-slate-700 text-base sm:text-lg font-medium leading-relaxed border-l-4 border-secondary/60 pl-4 text-left">
                &ldquo;{promise.englishVerse}&rdquo;
              </blockquote>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1 text-xs sm:text-sm font-bold text-slate-600">
                <span className="text-primary font-telugu text-base">
                  — {promise.teluguReference}
                </span>
                <span className="text-slate-300" aria-hidden="true">
                  •
                </span>
                <span className="uppercase tracking-wider text-secondary">
                  {promise.englishReference}
                </span>
              </div>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {promise.englishBlessing}
              </p>

              <div className="pt-1 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3">
                <a
                  href={promise.videoSrc}
                  download="Epaphras-Ministries-Promise-Card.mp4"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-primary text-white font-bold text-sm hover:bg-primary-dark active:scale-[0.98] transition-[background-color,transform] duration-150 shadow-premium"
                >
                  <Download size={16} aria-hidden="true" />
                  Download Promise Card
                </a>
              </div>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
});

// ---------------- Ministry Banner --------------
const MinistryBanner = memo(function MinistryBanner() {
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
                <span>{MINISTRY_INFO.featuredBanner.badge}</span>
              </div>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
                {MINISTRY_INFO.featuredBanner.theme}
              </h2>
              <p className="text-white/90 text-base md:text-lg font-light leading-relaxed">
                {MINISTRY_INFO.featuredBanner.greeting}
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
              <SkeletonImage
                src="/Logo.png"
                alt="Epaphras Ministries Logo"
                width={256}
                height={256}
                containerClassName="relative block w-40 h-40 sm:w-48 sm:h-48 md:w-64 md:h-64 rounded-full shadow-premium mx-auto md:mx-0 overflow-hidden border-4 border-white"
                className="w-full h-full object-cover"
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
                  సభల ద్వారా అన్యులు, నామకార్థపు అనుభవములలో ఉన్నవారిని దేవుని
                  రాజ్యము కొరకు సిద్ధపరుస్తున్నారు.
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
              Recent <span className="text-secondary">Highlights</span> &amp;
              Events
            </h2>
            <p className="text-base sm:text-xl text-slate-600 font-light">
              Revisit New Year worship, Watch Night service, Christmas
              celebrations, Easter, and Good Friday services from DEVUNI
              SPARSHA.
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
                <SkeletonImage
                  src={magazine.image}
                  alt={`${magazine.name} - ${magazine.month}`}
                  width={411}
                  height={623}
                  className="w-full h-full object-cover group-hover:scale-105"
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
  const [activeId, setActiveId] = useState<number | null>(null);

  const togglePlace = useCallback((id: number) => {
    setActiveId((prev) => (prev === id ? null : id));
  }, []);

  useEffect(() => {
    if (activeId === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeId]);

  // Tailored focal points so vertical photos (Bhagyalatha, Chintal) frame cleanly
  // inside the same consistent height container as landscape photos.
  const imagePositionById: Record<number, string> = {
    0: "object-center",
    1: "object-[50%_46%]",
    2: "object-[50%_30%]",
    3: "object-center",
  };

  const hasSelection = activeId !== null;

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
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tighter text-primary mb-4 md:mb-5">
            Worship Locations &amp; Branches
          </h2>
          <p className="text-base sm:text-xl text-slate-600 font-light max-w-2xl mx-auto">
            Click any worship center below to expand its weekly timings,
            address, and directions right inside the card.
          </p>
        </div>

        {/* Desktop (lg+): Starts as 4 uniform cards; clicking any card smoothly expands it inline */}
        <div className="hidden lg:flex gap-4 h-[450px] items-stretch">
          {WORSHIP_LOCATIONS.map((place) => {
            const isActive = place.id === activeId;
            const schedules = PRAYER_SCHEDULES.filter(
              (p) => p.place === place.id,
            );
            const imgPos = imagePositionById[place.id] ?? "object-center";

            return (
              <div
                key={place.id}
                style={{
                  flexGrow: hasSelection ? (isActive ? 3.5 : 1) : 1,
                  flexBasis: 0,
                }}
                className={`relative h-full min-w-0 rounded-[2rem] overflow-hidden ring-1 transition-[flex-grow,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? "bg-white ring-primary/20 shadow-premium"
                    : "bg-slate-900 ring-slate-900/10 shadow-premium hover:shadow-xl"
                }`}
              >
                {isActive ? (
                  <div className="h-full grid grid-cols-12">
                    {/* Fixed-height framed church photo */}
                    <div className="relative col-span-5 h-full bg-slate-900 overflow-hidden">
                      <SkeletonImage
                        src={place.image}
                        alt={place.name}
                        tone="dark"
                        className={`w-full h-full object-cover ${imgPos}`}
                      />
                      <div className="absolute inset-0 z-[2] bg-gradient-to-t from-slate-950/95 via-slate-950/35 to-slate-950/15" />

                      <div className="absolute top-4 left-4 right-4 z-[3] flex items-center justify-between gap-2">
                        <span className="px-3 py-1 rounded-full bg-slate-950/60 backdrop-blur-md border border-white/15 text-[10px] font-bold uppercase tracking-wider text-secondary-light">
                          {place.role}
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-white text-primary text-[10px] font-extrabold shadow-sm">
                          {schedules.length}{" "}
                          {schedules.length === 1 ? "Service" : "Services"}
                        </span>
                      </div>

                      <div className="absolute inset-x-0 bottom-0 z-[3] p-5">
                        <h3 className="text-2xl font-black text-white tracking-tight leading-tight mb-1.5">
                          {place.name}
                        </h3>
                        <p className="flex items-start gap-1.5 text-white/85 text-xs leading-relaxed">
                          <MapPin
                            size={13}
                            className="text-secondary-light shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span className="line-clamp-3">
                            {place.address ??
                              `${place.name}, Hyderabad, Telangana, India`}
                          </span>
                        </p>
                      </div>
                    </div>

                    {/* Inline Details Panel */}
                    <m.div
                      key={place.id}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.25,
                        delay: 0.1,
                        ease: "easeOut",
                      }}
                      className="col-span-7 h-full flex flex-col min-h-0 bg-white"
                    >
                      <div className="px-5 pt-4 pb-3 border-b border-slate-100 shrink-0 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[10px] font-bold uppercase tracking-widest text-primary">
                            Weekly Service Schedule
                          </p>
                          <p className="text-sm font-black text-slate-900 truncate">
                            {place.name} • {schedules.length}{" "}
                            {schedules.length === 1
                              ? "Gathering"
                              : "Gatherings"}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {place.livestreamNote && (
                            <a
                              href={SOCIAL_CHANNELS.youtube.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-50 border border-red-100 text-red-700 text-[11px] font-bold hover:bg-red-100 transition-colors"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                              Live
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => setActiveId(null)}
                            aria-label={`Collapse ${place.name} details`}
                            title="Close details"
                            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <X size={15} aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <div className="px-5 py-3.5 overflow-y-auto flex-1 custom-scrollbar space-y-2.5">
                        {schedules.map((prayer) => (
                          <div
                            key={prayer.id}
                            className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl bg-slate-50/90 border border-slate-200/75"
                          >
                            <div className="min-w-0">
                              <p className="font-telugu text-base font-bold text-primary leading-snug truncate">
                                {prayer.description}
                              </p>
                              <p className="text-xs text-slate-600 font-medium truncate">
                                <span className="font-bold text-slate-800">
                                  {prayer.day}
                                </span>
                                {prayer.subtitle ? ` • ${prayer.subtitle}` : ""}
                              </p>
                            </div>
                            <span className="px-2.5 py-1 rounded-xl bg-primary/10 text-primary font-extrabold text-xs tracking-wide whitespace-nowrap shrink-0">
                              {prayer.time}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="px-5 py-3.5 border-t border-slate-100 bg-slate-50/60 shrink-0 flex items-center gap-2.5">
                        <a
                          href={place.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-primary text-white font-bold text-xs hover:bg-primary-dark active:scale-[0.98] transition-[background-color,transform] duration-150 shadow-sm"
                        >
                          <Navigation size={14} aria-hidden="true" />
                          Get Directions
                        </a>
                        <a
                          href={MINISTRY_INFO.phoneHref}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-white border border-slate-200 text-slate-800 font-bold text-xs hover:border-primary/30 hover:text-primary active:scale-[0.98] transition-[border-color,color,transform] duration-150"
                        >
                          <Phone
                            size={14}
                            className="text-primary"
                            aria-hidden="true"
                          />
                          {MINISTRY_INFO.phoneDisplay}
                        </a>
                      </div>
                    </m.div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveId(place.id)}
                    aria-expanded={false}
                    className="relative w-full h-full text-left group cursor-pointer focus-visible:outline-primary"
                  >
                    <SkeletonImage
                      src={place.image}
                      alt={place.name}
                      tone="dark"
                      className={`w-full h-full object-cover ${imgPos} ease-out group-hover:scale-105`}
                    />
                    <div className="absolute inset-0 z-[2] bg-gradient-to-t from-slate-950/95 via-primary/30 to-slate-950/15" />

                    {/* Top badges */}
                    <div className="absolute top-4 inset-x-4 z-[3] flex items-center justify-between gap-2">
                      {!hasSelection ? (
                        <>
                          <span className="px-2.5 py-1 rounded-full bg-slate-950/60 backdrop-blur-md border border-white/15 text-[10px] font-bold uppercase tracking-wider text-secondary-light truncate">
                            {place.role}
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-white text-primary text-[10px] font-extrabold shadow-sm shrink-0">
                            {schedules.length}{" "}
                            {schedules.length === 1 ? "Service" : "Services"}
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="px-2 py-1 rounded-full bg-white text-primary text-[10px] font-extrabold shadow-sm">
                            {schedules.length}{" "}
                            {schedules.length === 1 ? "Service" : "Services"}
                          </span>
                          <span className="w-7 h-7 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white flex items-center justify-center group-hover:bg-primary transition-colors">
                            <ArrowUpRight size={13} aria-hidden="true" />
                          </span>
                        </>
                      )}
                    </div>

                    <div
                      className={`absolute inset-x-0 bottom-0 z-[3] ${
                        hasSelection ? "p-4" : "p-5"
                      }`}
                    >
                      {hasSelection && (
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-secondary-light mb-1 truncate">
                          {place.role}
                        </span>
                      )}
                      <h3
                        className={`text-white font-black tracking-tight leading-snug mb-2 ${
                          hasSelection ? "text-base" : "text-xl"
                        }`}
                      >
                        {place.name}
                      </h3>
                      <p className="inline-flex items-center gap-1.5 text-white/95 text-xs font-semibold bg-white/15 backdrop-blur-md border border-white/20 px-2.5 py-1.5 rounded-xl max-w-full">
                        <Clock
                          size={12}
                          className="text-secondary-light shrink-0"
                          aria-hidden="true"
                        />
                        <span className="truncate">{place.quickSummary}</span>
                      </p>

                      {!hasSelection && (
                        <div className="mt-3.5 pt-3 border-t border-white/15 flex items-center justify-between text-xs font-bold text-white/90 group-hover:text-secondary-light transition-colors">
                          <span>View Timings &amp; Directions</span>
                          <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </span>
                        </div>
                      )}
                    </div>
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile & Tablet (<lg): Starts with 4 uniform collapsed cards; tapping expands inline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:hidden items-start">
          {WORSHIP_LOCATIONS.map((place) => {
            const isActive = place.id === activeId;
            const schedules = PRAYER_SCHEDULES.filter(
              (p) => p.place === place.id,
            );
            const imgPos = imagePositionById[place.id] ?? "object-center";

            return (
              <div
                key={place.id}
                className={`rounded-3xl overflow-hidden bg-white ring-1 transition-shadow duration-300 ${
                  isActive
                    ? "ring-primary/30 shadow-premium sm:col-span-2"
                    : "ring-slate-200/80 shadow-sm"
                }`}
              >
                {/* Identical fixed photo height (h-56) for all 4 locations */}
                <button
                  type="button"
                  onClick={() => togglePlace(place.id)}
                  aria-expanded={isActive}
                  className="relative w-full h-56 text-left block overflow-hidden bg-slate-900 group cursor-pointer focus-visible:outline-primary"
                >
                  <SkeletonImage
                    src={place.image}
                    alt={place.name}
                    tone="dark"
                    className={`w-full h-full object-cover ${imgPos} ease-out group-hover:scale-105`}
                  />
                  <div className="absolute inset-0 z-[2] bg-gradient-to-t from-slate-950/95 via-primary/30 to-slate-950/15" />

                  <div className="absolute top-3.5 inset-x-3.5 z-[3] flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-slate-950/60 backdrop-blur-md border border-white/15 text-[10px] font-bold uppercase tracking-wider text-secondary-light">
                      {place.role}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-white text-primary text-[10px] font-extrabold shadow-sm">
                      {schedules.length}{" "}
                      {schedules.length === 1 ? "Service" : "Services"}
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 z-[3] p-4 flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-white text-xl font-black tracking-tight leading-tight mb-1">
                        {place.name}
                      </h3>
                      <p className="inline-flex items-center gap-1.5 text-white/90 text-xs font-semibold">
                        <Clock
                          size={12}
                          className="text-secondary-light shrink-0"
                          aria-hidden="true"
                        />
                        <span className="truncate">{place.quickSummary}</span>
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-bold shrink-0 transition-colors ${
                        isActive
                          ? "bg-white text-primary shadow-sm"
                          : "bg-white/15 backdrop-blur-md border border-white/20 text-white"
                      }`}
                    >
                      {isActive ? (
                        <>
                          <X size={12} aria-hidden="true" />
                          Close
                        </>
                      ) : (
                        <>
                          Details
                          <ArrowUpRight size={12} aria-hidden="true" />
                        </>
                      )}
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <m.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 sm:p-5 space-y-3.5 border-t border-slate-100">
                        <p className="flex items-start gap-2 text-slate-600 text-xs sm:text-sm leading-relaxed">
                          <MapPin
                            size={15}
                            className="text-primary shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>
                            {place.address ??
                              `${place.name}, Hyderabad, Telangana, India`}
                          </span>
                        </p>

                        {place.livestreamNote && (
                          <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl bg-primary/5 border border-primary/15">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shrink-0" />
                              <span className="text-xs font-bold text-primary truncate">
                                {place.livestreamNote}
                              </span>
                            </div>
                            <a
                              href={SOCIAL_CHANNELS.youtube.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-bold text-primary shrink-0"
                            >
                              <Youtube size={14} aria-hidden="true" />
                              Watch
                            </a>
                          </div>
                        )}

                        <div className="space-y-2">
                          {schedules.map((prayer) => (
                            <div
                              key={prayer.id}
                              className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl bg-slate-50 border border-slate-200/75"
                            >
                              <div className="min-w-0">
                                <p className="font-telugu text-base font-bold text-primary leading-snug">
                                  {prayer.description}
                                </p>
                                <p className="text-xs text-slate-600 font-medium">
                                  <span className="font-bold text-slate-800">
                                    {prayer.day}
                                  </span>
                                  {prayer.subtitle
                                    ? ` • ${prayer.subtitle}`
                                    : ""}
                                </p>
                              </div>
                              <span className="px-2.5 py-1 rounded-xl bg-primary/10 text-primary font-extrabold text-xs whitespace-nowrap shrink-0">
                                {prayer.time}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-2 pt-1">
                          <a
                            href={place.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-primary text-white font-bold text-xs sm:text-sm hover:bg-primary-dark active:scale-[0.98] transition-[background-color,transform] duration-150"
                          >
                            <Navigation size={15} aria-hidden="true" />
                            Get Directions
                          </a>
                          <a
                            href={MINISTRY_INFO.phoneHref}
                            className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-100 text-slate-800 font-bold text-xs sm:text-sm hover:bg-slate-200 active:scale-[0.98] transition-[background-color,transform] duration-150"
                          >
                            <Phone
                              size={15}
                              className="text-primary"
                              aria-hidden="true"
                            />
                            Call {MINISTRY_INFO.phoneDisplay}
                          </a>
                        </div>
                      </div>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
});
