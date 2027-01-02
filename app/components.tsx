"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState, useCallback, useRef, memo } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Menu,
  X,
  Facebook,
  Youtube,
  Instagram,
  MapPin,
  Phone,
  Mail,
  Map,
  Sparkles,
  Pause,
  Play,
  ArrowUp,
  Clock,
} from "lucide-react";
import { WhatsAppIcon, TelegramIcon } from "./BrandIcons";
import { MINISTRY_INFO, SOCIAL_CHANNELS } from "./ministryData";

const navItems = [
  { text: "Home", link: "/" },
  { text: "About Us", link: "/about" },
  { text: "Library", link: "/library" },
  { text: "Contact", link: "/contact" },
  { text: "Messages", link: "/message" },
];

export const Navbar: React.FC = memo(function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    const handlePointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [isOpen]);

  const toggleMenu = useCallback(() => setIsOpen((prev) => !prev), []);
  const closeMenu = useCallback(() => setIsOpen(false), []);

  return (
    <header className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 w-[92%] sm:w-[95%] max-w-5xl z-50">
      <nav
        ref={navRef}
        aria-label="Primary navigation"
        className={`rounded-2xl md:rounded-full py-2.5 md:py-3 transition-[background-color,box-shadow,border-color] duration-300 ease-out border ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-premium border-primary/10"
            : "bg-white/88 backdrop-blur-md shadow-sm border-white/60"
        }`}
      >
        <div className="container mx-auto px-3.5 sm:px-5 md:px-6 flex items-center justify-between gap-2">
          <Link
            href="/"
            className="text-primary font-black text-base sm:text-xl lg:text-2xl tracking-tighter flex items-center gap-2 rounded-full whitespace-nowrap shrink-0 focus-visible:outline-primary"
            prefetch={true}
          >
            <img
              src="/Logo.png"
              alt=""
              width={40}
              height={40}
              decoding="async"
              className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 object-contain shrink-0"
            />
            <span className="inline">Epaphras Ministries</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-0.5 lg:space-x-1.5 shrink-0">
            {navItems.map((item) => {
              const isActive =
                item.link === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.link);
              return (
                <Link
                  key={item.text}
                  href={item.link}
                  aria-current={isActive ? "page" : undefined}
                  className={`px-3 lg:px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors duration-200 relative group ${
                    isActive
                      ? "text-primary bg-primary/10"
                      : "text-slate-700 hover:text-primary hover:bg-primary/5"
                  }`}
                  prefetch={true}
                >
                  {item.text}
                  <span
                    className={`absolute bottom-1 left-3 right-3 lg:left-4 lg:right-4 h-0.5 bg-primary transition-transform duration-200 origin-center ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={toggleMenu}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-menu"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden p-2.5 rounded-full bg-primary/10 text-primary hover:bg-primary/20 active:scale-95 transition-[background-color,transform] duration-150"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <m.div
              id="mobile-nav-menu"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="absolute top-full left-0 right-0 mt-3 md:hidden bg-white/98 backdrop-blur-xl rounded-3xl shadow-premium overflow-hidden border border-primary/10"
            >
              <div className="flex flex-col p-3 space-y-1">
                {navItems.map((item) => {
                  const isActive =
                    item.link === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.link);
                  return (
                    <Link
                      key={item.text}
                      href={item.link}
                      aria-current={isActive ? "page" : undefined}
                      className={`px-4 py-3 rounded-2xl font-semibold transition-colors ${
                        isActive
                          ? "bg-primary text-white"
                          : "text-slate-700 hover:bg-primary/10 hover:text-primary"
                      }`}
                      onClick={closeMenu}
                      prefetch={true}
                    >
                      {item.text}
                    </Link>
                  );
                })}
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
});

const carouselSlides = [
  {
    src: "/home/carousel/DSC00551.webp",
    alt: "Joyful worship and celebration gathering at Epaphras Ministries with the congregation",
    caption: "Worship & Thanksgiving",
    location: "Epaphras Ministries • Hyderabad",
    objectPosition: "object-center",
  },
  {
    src: "/home/carousel/DSC02747.webp",
    alt: "Pastor preaching the Word of God during worship service at Epaphras Ministries",
    caption: "Preaching the Word of God",
    location: "Live Weekly on DEVUNI SPARSHA",
    objectPosition: "object-[center_22%]",
  },
  {
    src: "/home/carousel/DSC00232.webp",
    alt: "Congregation rejoicing in praise and worship at Epaphras Ministries",
    caption: "Praise & Worship Fellowship",
    location: "Pedda Amberpet • Bhagyalatha • Chintal",
    objectPosition: "object-[center_25%]",
  },
  {
    src: "/home/carousel/DSC02861.webp",
    alt: "Epaphras Ministries leadership family warmly welcoming the church community",
    caption: "Serving Together in Christ",
    location: "A Life of Example • Since 1998",
    objectPosition: "object-[center_20%]",
  },
  {
    src: "/home/carousel/DSC00344.webp",
    alt: "Believers gathered in fellowship and thanksgiving at Epaphras Ministries",
    caption: "Growing in Faith & Community",
    location: "Sunday Worship • 8:00 AM, 9:30 AM & 10:00 AM",
    objectPosition: "object-[center_22%]",
  },
  {
    src: "/home/carousel/DSC09738.webp",
    alt: "Fervent prayer and intercession led from the pulpit at Epaphras Ministries",
    caption: "Fasting Prayer & Intercession",
    location: "Every Saturday • 7:00 PM IST",
    objectPosition: "object-[center_20%]",
  },
  {
    src: "/home/carousel/DSC09741.webp",
    alt: "Pastoral blessing and message shared with the congregation at Epaphras Ministries",
    caption: "Blessing in Everything You Undertake",
    location: "Deuteronomy 28:8 • Ministries Promise",
    objectPosition: "object-[center_20%]",
  },
];

export const Carousel = memo(function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTextCollapsed, setIsTextCollapsed] = useState(false);
  const [isHoveringText, setIsHoveringText] = useState(false);
  const [hasUserToggledText, setHasUserToggledText] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % carouselSlides.length);
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentIndex(
      (prev) => (prev - 1 + carouselSlides.length) % carouselSlides.length,
    );
  }, []);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  const togglePause = useCallback(() => {
    setIsPaused((prev) => !prev);
  }, []);

  const toggleTextCollapsed = useCallback(() => {
    setHasUserToggledText(true);
    setIsTextCollapsed((prev) => !prev);
  }, []);

  // Auto-collapse hero overlay to the bottom dock after 3.5s so photos stay unobstructed
  useEffect(() => {
    if (isTextCollapsed || hasUserToggledText || isHoveringText) return;
    const collapseTimer = setTimeout(() => {
      setIsTextCollapsed(true);
    }, 3500);
    return () => clearTimeout(collapseTimer);
  }, [isTextCollapsed, hasUserToggledText, isHoveringText]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(handleNext, 6000);
    return () => clearInterval(timer);
  }, [handleNext, isPaused, currentIndex]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      }
    },
    [handleNext, handlePrev],
  );

  const handleTouchStart = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      touchStartX.current = e.touches[0]?.clientX ?? null;
    },
    [],
  );

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      if (touchStartX.current === null) return;
      const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
      const delta = touchStartX.current - endX;
      touchStartX.current = null;
      if (Math.abs(delta) < 45) return;
      if (delta > 0) handleNext();
      else handlePrev();
    },
    [handleNext, handlePrev],
  );

  const activeSlide = carouselSlides[currentIndex];
  const formattedIndex = String(currentIndex + 1).padStart(2, "0");
  const formattedTotal = String(carouselSlides.length).padStart(2, "0");

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Epaphras Ministries Highlights"
      className="relative w-full px-3 sm:px-6 lg:px-8 pt-24 md:pt-28 pb-6 bg-slate-50"
    >
      <div
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative max-w-7xl mx-auto w-full min-h-[480px] sm:min-h-[540px] h-[calc(100svh-8rem)] md:h-[calc(100svh-9.5rem)] max-h-[680px] overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] shadow-premium-dark bg-slate-950 ring-1 ring-slate-900/10"
      >
        {/* Stacked GPU crossfade + subtle Ken Burns zoom — keeps first slide immediately painted for optimal LCP */}
        {carouselSlides.map((slide, index) => {
          const isCurrent = index === currentIndex;
          return (
            <div
              key={slide.src}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isCurrent ? "opacity-100 z-[1]" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                width={1600}
                height={1067}
                loading={index === 0 ? "eager" : "lazy"}
                decoding={index === 0 ? "sync" : "async"}
                fetchPriority={index === 0 ? "high" : "low"}
                className={`w-full h-full object-cover ${slide.objectPosition} transition-transform duration-[6500ms] ease-out will-change-transform ${
                  isCurrent ? "scale-[1.04]" : "scale-100"
                }`}
              />
            </div>
          );
        })}

        {/* Dynamic scrim — strong while hero text is expanded, lightens when collapsed so photos shine */}
        <div
          className={`absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-slate-950/15 z-10 pointer-events-none transition-opacity duration-700 ease-out ${
            isTextCollapsed ? "opacity-0" : "opacity-100"
          }`}
        />
        <div
          className={`hidden md:block absolute inset-0 bg-gradient-to-r from-slate-950/75 via-slate-950/25 to-transparent z-10 pointer-events-none transition-opacity duration-700 ease-out ${
            isTextCollapsed ? "opacity-0" : "opacity-100"
          }`}
        />
        <div
          className={`absolute inset-x-0 bottom-0 h-44 sm:h-40 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent z-10 pointer-events-none transition-opacity duration-700 ease-out ${
            isTextCollapsed ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Top-right contextual slide caption pill */}
        <div className="absolute top-3.5 right-3.5 sm:top-6 sm:right-6 md:top-7 md:right-7 z-20 flex items-center gap-2.5 px-3 sm:px-3.5 py-2 rounded-2xl bg-slate-950/60 backdrop-blur-md border border-white/15 text-white max-w-[calc(100%-1.75rem)] sm:max-w-xs">
          <span className="w-2 h-2 rounded-full bg-secondary-light shrink-0" />
          <div className="text-left leading-tight min-w-0">
            <p className="text-[11px] sm:text-xs font-bold tracking-wide truncate">
              {activeSlide.caption}
            </p>
            <p className="text-[10px] sm:text-[11px] text-white/75 truncate">
              {activeSlide.location}
            </p>
          </div>
        </div>

        {/* Always-accessible page heading even when the visual hero copy collapses */}
        <h1 className="sr-only">Welcome to Epaphras Ministries</h1>

        {/* Expanded Hero Copy — smoothly slides down & fades out after 3.5s */}
        <div
          aria-hidden={isTextCollapsed}
          className={`absolute inset-x-0 bottom-0 z-20 px-5 sm:px-8 md:px-12 lg:px-14 pb-24 sm:pb-24 md:pb-24 pt-16 sm:pt-12 flex flex-col items-center md:items-start text-center md:text-left transition-[transform,opacity] duration-700 ease-out will-change-transform ${
            isTextCollapsed
              ? "opacity-0 translate-y-10 pointer-events-none"
              : "opacity-100 translate-y-0"
          }`}
        >
          <div
            onMouseEnter={() => setIsHoveringText(true)}
            onMouseLeave={() => setIsHoveringText(false)}
            onFocus={() => setIsHoveringText(true)}
            onBlur={() => setIsHoveringText(false)}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-[11px] sm:text-xs font-bold uppercase tracking-widest mb-4 shadow-sm">
              <Sparkles
                size={13}
                className="text-secondary-light shrink-0"
                aria-hidden="true"
              />
              <span>
                {MINISTRY_INFO.featuredBanner.badge} •{" "}
                {MINISTRY_INFO.featuredBanner.theme}
              </span>
            </div>

            <p
              aria-hidden="true"
              className="text-white text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-3 sm:mb-4 drop-shadow-lg leading-[1.06]"
            >
              Welcome to{" "}
              <span className="text-secondary-light">Epaphras Ministries</span>
            </p>

            <p className="text-white/90 text-sm sm:text-base md:text-lg max-w-xl font-medium drop-shadow leading-relaxed">
              &ldquo;{MINISTRY_INFO.tagline}&rdquo; — {MINISTRY_INFO.mission}
            </p>

            <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center md:justify-start gap-2.5 sm:gap-3">
              <a
                href="#worship-locations"
                tabIndex={isTextCollapsed ? -1 : 0}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-3 rounded-full bg-white text-primary font-bold text-xs sm:text-sm shadow-lg hover:bg-fourth active:scale-95 transition-[background-color,transform] duration-150 focus-visible:outline-white"
              >
                <Clock size={15} aria-hidden="true" />
                Service Timings &amp; Locations
              </a>
              <a
                href={SOCIAL_CHANNELS.youtube.href}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={isTextCollapsed ? -1 : 0}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-3 rounded-full bg-white/15 backdrop-blur-md text-white border border-white/30 font-bold text-xs sm:text-sm hover:bg-white/25 active:scale-95 transition-[background-color,transform] duration-150 focus-visible:outline-white"
              >
                <Youtube size={15} aria-hidden="true" />
                Watch Live
              </a>
              <button
                type="button"
                onClick={toggleTextCollapsed}
                tabIndex={isTextCollapsed ? -1 : 0}
                aria-label="Minimize welcome text to view photo"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-3 rounded-full bg-slate-950/60 backdrop-blur-md text-white/90 border border-white/20 font-semibold text-xs sm:text-sm hover:bg-slate-950/80 hover:text-white active:scale-95 transition-[background-color,color,transform] duration-150 focus-visible:outline-white"
              >
                <ChevronDown size={15} aria-hidden="true" />
                <span>View Photo</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Dock: Collapsed Compact Hero Strip + Carousel Controls */}
        <div className="absolute bottom-3.5 sm:bottom-5 md:bottom-6 inset-x-3.5 sm:inset-x-6 md:inset-x-10 z-30 flex flex-col gap-2.5 sm:gap-3">
          {/* Compact Collapsed Hero Bar */}
          <div
            aria-hidden={!isTextCollapsed}
            className={`transition-[transform,opacity] duration-500 ease-out will-change-transform ${
              isTextCollapsed
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4 pointer-events-none"
            }`}
          >
            <div className="flex items-center justify-between gap-2.5 sm:gap-4 px-3.5 sm:px-5 py-2.5 rounded-2xl bg-slate-950/65 backdrop-blur-xl border border-white/15 shadow-lg">
              <div className="min-w-0">
                <p className="text-white text-xs sm:text-sm md:text-base font-black tracking-tight truncate">
                  Epaphras{" "}
                  <span className="text-secondary-light">Ministries</span>
                  <span className="hidden md:inline font-medium text-white/80 ml-2">
                    — {MINISTRY_INFO.tagline}
                  </span>
                </p>
                <p className="text-[11px] text-white/75 truncate sm:hidden">
                  {MINISTRY_INFO.tagline}
                </p>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <a
                  href="#worship-locations"
                  tabIndex={isTextCollapsed ? 0 : -1}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3.5 py-2 rounded-full bg-white text-primary font-bold text-xs hover:bg-fourth active:scale-95 transition-[background-color,transform] duration-150 focus-visible:outline-white"
                >
                  <Clock size={13} aria-hidden="true" />
                  <span>Timings</span>
                </a>
                <a
                  href={SOCIAL_CHANNELS.youtube.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={isTextCollapsed ? 0 : -1}
                  className="hidden sm:inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3.5 py-2 rounded-full bg-white/15 text-white border border-white/25 font-bold text-xs hover:bg-white/25 active:scale-95 transition-[background-color,transform] duration-150 focus-visible:outline-white"
                >
                  <Youtube size={13} aria-hidden="true" />
                  <span>Live</span>
                </a>
                <button
                  type="button"
                  onClick={toggleTextCollapsed}
                  tabIndex={isTextCollapsed ? 0 : -1}
                  aria-expanded={!isTextCollapsed}
                  aria-label="Expand welcome text"
                  className="inline-flex items-center justify-center gap-1 min-w-[36px] min-h-[36px] px-2.5 sm:px-3 py-2 rounded-full bg-white/10 text-white border border-white/20 font-semibold text-xs hover:bg-white/20 active:scale-95 transition-[background-color,transform] duration-150 focus-visible:outline-white"
                >
                  <ChevronUp size={14} aria-hidden="true" />
                  <span className="hidden sm:inline">Info</span>
                </button>
              </div>
            </div>
          </div>

          {/* Segmented Progress Indicators + Slide Controls */}
          <div className="flex items-center justify-between gap-3 sm:gap-6">
            <div
              role="tablist"
              aria-label="Select carousel slide"
              className="flex items-center gap-1.5 sm:gap-2.5 flex-1 max-w-xs sm:max-w-sm"
            >
              {carouselSlides.map((slide, i) => {
                const isCurrent = i === currentIndex;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`Go to slide ${i + 1}: ${slide.caption}`}
                    onClick={() => goToSlide(i)}
                    className="group relative flex-1 min-h-[36px] flex items-center focus-visible:outline-white rounded-full"
                  >
                    <span className="block h-1.5 sm:h-1 w-full rounded-full bg-white/30 overflow-hidden group-hover:bg-white/45 transition-colors">
                      {isCurrent && (
                        <span
                          key={`${currentIndex}-${isPaused ? "paused" : "play"}`}
                          className="block h-full w-full rounded-full bg-secondary-light animate-carousel-progress"
                          style={{
                            animationPlayState: isPaused ? "paused" : "running",
                          }}
                        />
                      )}
                      {i < currentIndex && (
                        <span className="block h-full w-full rounded-full bg-white/80" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Slide Counter + Prev/Next/Pause Controls */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <span
                className="hidden sm:inline-block text-xs font-bold tracking-widest text-white/80 tabular-nums"
                aria-live="polite"
              >
                {formattedIndex} <span className="text-white/40">/</span>{" "}
                {formattedTotal}
              </span>
              <div className="flex items-center gap-1 bg-slate-950/55 backdrop-blur-xl p-1 rounded-full border border-white/20">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full hover:bg-white hover:text-primary text-white active:scale-95 transition-[background-color,color,transform] duration-150 focus-visible:outline-white"
                  aria-label="Previous slide"
                >
                  <ChevronLeft size={17} />
                </button>
                <button
                  type="button"
                  onClick={togglePause}
                  className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full hover:bg-white hover:text-primary text-white active:scale-95 transition-[background-color,color,transform] duration-150 focus-visible:outline-white"
                  aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
                >
                  {isPaused ? <Play size={14} /> : <Pause size={14} />}
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full hover:bg-white hover:text-primary text-white active:scale-95 transition-[background-color,color,transform] duration-150 focus-visible:outline-white"
                  aria-label="Next slide"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

const footerLinks = [
  { name: "About us", href: "/about" },
  { name: "Library", href: "/library" },
  { name: "Contact", href: "/contact" },
  { name: "Messages", href: "/message" },
];

const socialLinks = [
  {
    icon: Youtube,
    href: SOCIAL_CHANNELS.youtube.href,
    label: "YouTube (DEVUNI SPARSHA)",
  },
  {
    icon: Facebook,
    href: SOCIAL_CHANNELS.facebook.href,
    label: "Facebook",
  },
  {
    icon: WhatsAppIcon,
    href: SOCIAL_CHANNELS.whatsapp.href,
    label: "WhatsApp Channel",
  },
  {
    icon: TelegramIcon,
    href: SOCIAL_CHANNELS.telegram.href,
    label: "Telegram (Daily Promises)",
  },
  {
    icon: Instagram,
    href: SOCIAL_CHANNELS.instagram.href,
    label: "Instagram",
  },
];

export const Footer: React.FC = memo(function Footer() {
  const [showMap, setShowMap] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const toggleMap = useCallback(() => setShowMap((prev) => !prev), []);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setShowBackToTop(window.scrollY > 600);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-primary text-white shadow-premium hover:bg-primary-dark active:scale-95 transition-[opacity,transform,background-color] duration-200 border border-white/20 ${
          showBackToTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>
      <footer className="bg-[#0b1020] text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-secondary-light/40 to-transparent" />

      <div className="container mx-auto py-16 md:py-24 px-6 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16">
          <div className="space-y-8 sm:col-span-2 lg:col-span-2">
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-3 mb-6 rounded-xl focus-visible:outline-secondary-light"
                prefetch={true}
              >
                <img
                  src="/Logo.png"
                  alt=""
                  width={40}
                  height={40}
                  loading="lazy"
                  decoding="async"
                  className="w-10 h-10 object-contain"
                />
                <span className="text-2xl font-black tracking-tighter">
                  Epaphras{" "}
                  <span className="text-secondary-light">Ministries</span>
                </span>
              </Link>
              <p className="text-slate-300 max-w-sm leading-relaxed text-base">
                &ldquo;{MINISTRY_INFO.tagline}&rdquo; — {MINISTRY_INFO.mission}{" "}
                Serving communities in faith since 1998.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-11 h-11 flex items-center justify-center bg-white/10 rounded-2xl hover:bg-primary hover:-translate-y-0.5 active:scale-95 transition-[background-color,transform] duration-200 text-white border border-white/10 focus-visible:outline-secondary-light"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-lg font-bold mb-6 text-white">
              Quick Navigation
            </h2>
            <ul className="space-y-1.5">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-secondary-light inline-flex items-center gap-2 py-2 group transition-colors rounded-md focus-visible:outline-secondary-light"
                    prefetch={true}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary-light opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-lg font-bold mb-6 text-white">Contact Info</h2>
            <ul className="space-y-5">
              <li className="flex gap-3.5 items-start">
                <MapPin
                  className="text-secondary-light shrink-0 mt-1"
                  size={20}
                  aria-hidden="true"
                />
                <div className="space-y-3">
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {MINISTRY_INFO.address}
                  </p>
                  <button
                    type="button"
                    onClick={toggleMap}
                    aria-expanded={showMap}
                    aria-controls="footer-map-panel"
                    className="inline-flex items-center gap-2 min-h-[40px] text-secondary-light hover:text-white hover:bg-white/15 active:scale-95 transition-[color,background-color,transform] duration-150 text-xs font-bold group bg-white/10 py-2.5 px-4 rounded-lg border border-white/10 w-fit focus-visible:outline-secondary-light"
                  >
                    <Map
                      size={14}
                      aria-hidden="true"
                      className="group-hover:scale-105 transition-transform"
                    />
                    {showMap ? "Hide Map" : "View on Map"}
                  </button>
                </div>
              </li>
              <li className="flex items-center gap-3.5">
                <Phone
                  className="text-secondary-light shrink-0"
                  size={20}
                  aria-hidden="true"
                />
                <a
                  href={MINISTRY_INFO.phoneHref}
                  className="text-slate-300 text-sm hover:text-secondary-light transition-colors rounded-md focus-visible:outline-secondary-light"
                >
                  {MINISTRY_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3.5">
                <Mail
                  className="text-secondary-light shrink-0"
                  size={20}
                  aria-hidden="true"
                />
                <a
                  href={MINISTRY_INFO.emailHref}
                  className="text-slate-300 text-sm truncate hover:text-secondary-light transition-colors rounded-md focus-visible:outline-secondary-light"
                >
                  {MINISTRY_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <AnimatePresence>
          {showMap && (
            <m.div
              id="footer-map-panel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="mt-10 h-[360px] md:h-[420px] rounded-3xl overflow-hidden border border-white/15 shadow-2xl relative bg-slate-900"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1910.965123064141!2d78.5885997!3d17.3322923!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcba1e6ff3181a5%3A0x7ce8f92a1e87217a!2sEpaphras%20Gospel%20Church%20Bhagyalatha%20colony!5e0!3m2!1sen!2sin!4v1768925067334!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Epaphras Gospel Church Bhagyalatha Colony & Main Office Map"
              />
            </m.div>
          )}
        </AnimatePresence>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm font-medium">
            © {new Date().getFullYear()} Epaphras Ministries. Crafted with
            faith.
          </p>
        </div>
      </div>
    </footer>
    </>
  );
});
