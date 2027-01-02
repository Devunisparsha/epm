"use client";
import React, { useState, useCallback } from "react";
import { m } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Youtube,
  Instagram,
  ArrowUpRight,
  Church,
  Heart,
  Radio,
  Copy,
  Check,
  Clock,
  Navigation,
} from "lucide-react";
import { WhatsAppIcon, TelegramIcon } from "../BrandIcons";
import {
  MINISTRY_INFO,
  SOCIAL_CHANNELS,
  WORSHIP_LOCATIONS,
  REGULAR_WEEKLY_SERVICES,
  PRAYER_SCHEDULES,
} from "../ministryData";

const socialCards = [
  {
    name: "YouTube — DEVUNI SPARSHA",
    icon: Youtube,
    href: SOCIAL_CHANNELS.youtube.href,
    color: "bg-red-600",
    label: "Watch live services & sermons",
  },
  {
    name: "Facebook",
    icon: Facebook,
    href: SOCIAL_CHANNELS.facebook.href,
    color: "bg-blue-600",
    label: SOCIAL_CHANNELS.facebook.label,
  },
  {
    name: "WhatsApp Channel",
    icon: WhatsAppIcon,
    href: SOCIAL_CHANNELS.whatsapp.href,
    color: "bg-green-600",
    label: `Live service updates • ${MINISTRY_INFO.phoneDisplay}`,
  },
  {
    name: "Telegram — Daily Promises",
    icon: TelegramIcon,
    href: SOCIAL_CHANNELS.telegram.href,
    color: "bg-sky-600",
    label: SOCIAL_CHANNELS.telegram.label,
  },
  {
    name: "Instagram",
    icon: Instagram,
    href: SOCIAL_CHANNELS.instagram.href,
    color: "bg-gradient-to-tr from-yellow-500 via-red-500 to-purple-600",
    label: SOCIAL_CHANNELS.instagram.label,
  },
];

const Contact: React.FC = () => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = useCallback((field: string, value: string) => {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;
    navigator.clipboard
      .writeText(value)
      .then(() => {
        setCopiedField(field);
        window.setTimeout(() => {
          setCopiedField((prev) => (prev === field ? null : prev));
        }, 2000);
      })
      .catch(() => {});
  }, []);

  return (
    <main className="pt-24 sm:pt-28 md:pt-32 pb-20 md:pb-24 bg-white overflow-hidden relative">
      <div className="sr-only" aria-live="polite">
        {copiedField ? `${copiedField} copied to clipboard` : ""}
      </div>
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Page Header + Scripture */}
        <m.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="flex flex-col items-center text-center mb-16"
        >
          <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-5">
            <Heart
              className="text-secondary fill-secondary/20"
              size={24}
              aria-hidden="true"
            />
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter text-primary mb-4">
            Contact <span className="text-secondary">Us</span>
          </h1>
          <p className="text-slate-600 italic font-medium max-w-lg leading-relaxed">
            &ldquo;For where two or three are gathered together in my name,
            there am I in the midst of them.&rdquo;
            <span className="block mt-2 font-bold not-italic text-xs uppercase tracking-[0.2em] text-primary">
              Matthew 18:20
            </span>
          </p>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent mt-8" />
        </m.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
          {/* Contact Info */}
          <m.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-1 space-y-4 md:space-y-6"
          >
            <div className="glass p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-primary/10 shadow-premium hover:border-primary/25 transition-colors group">
              <div className="flex items-start justify-between gap-3 mb-4 md:mb-6">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Church size={20} className="md:w-6 md:h-6" aria-hidden="true" />
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("Address", MINISTRY_INFO.address)}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[36px] text-xs font-bold px-3.5 py-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-primary hover:text-white active:scale-95 transition-[background-color,color,transform] duration-150"
                  aria-label="Copy main office address"
                >
                  {copiedField === "Address" ? (
                    <>
                      <Check size={14} aria-hidden="true" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" /> Copy
                    </>
                  )}
                </button>
              </div>
              <h2 className="text-lg md:text-xl font-bold text-slate-900 mb-2 md:mb-3">
                Main Office Address
              </h2>
              <p className="text-sm md:text-base text-slate-600 leading-relaxed mb-4">
                {MINISTRY_INFO.addressLines.map((line, idx) => (
                  <React.Fragment key={line}>
                    {line}
                    {idx < MINISTRY_INFO.addressLines.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </p>
              <a
                href={WORSHIP_LOCATIONS[1].mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-secondary transition-colors rounded-md"
              >
                <Navigation size={14} aria-hidden="true" />
                Get Directions on Google Maps
              </a>
            </div>

            <div className="glass p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-primary/10 shadow-premium hover:border-secondary/30 transition-colors group">
              <div className="flex items-start justify-between gap-3 mb-4 md:mb-6">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Phone size={20} className="md:w-6 md:h-6" aria-hidden="true" />
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("Phone number", MINISTRY_INFO.phoneDisplay)}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[36px] text-xs font-bold px-3.5 py-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-primary hover:text-white active:scale-95 transition-[background-color,color,transform] duration-150"
                  aria-label="Copy phone number"
                >
                  {copiedField === "Phone number" ? (
                    <>
                      <Check size={14} aria-hidden="true" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" /> Copy
                    </>
                  )}
                </button>
              </div>
              <h2 className="text-lg md:text-xl font-bold text-slate-900 mb-2 md:mb-3">
                Phone / WhatsApp
              </h2>
              <a
                href={MINISTRY_INFO.phoneHref}
                className="text-sm md:text-base text-slate-800 hover:text-primary font-semibold leading-relaxed transition-colors rounded-md"
              >
                {MINISTRY_INFO.phoneDisplay}
              </a>
            </div>

            <div className="glass p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-primary/10 shadow-premium hover:border-accent/30 transition-colors group">
              <div className="flex items-start justify-between gap-3 mb-4 md:mb-6">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-accent/10 text-accent flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Mail size={20} className="md:w-6 md:h-6" aria-hidden="true" />
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("Email address", MINISTRY_INFO.email)}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[36px] text-xs font-bold px-3.5 py-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-primary hover:text-white active:scale-95 transition-[background-color,color,transform] duration-150"
                  aria-label="Copy email address"
                >
                  {copiedField === "Email address" ? (
                    <>
                      <Check size={14} aria-hidden="true" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" /> Copy
                    </>
                  )}
                </button>
              </div>
              <h2 className="text-lg md:text-xl font-bold text-slate-900 mb-2 md:mb-3">
                Write To Us
              </h2>
              <a
                href={MINISTRY_INFO.emailHref}
                className="text-sm md:text-base text-slate-800 hover:text-primary font-semibold leading-relaxed transition-colors break-all rounded-md"
              >
                {MINISTRY_INFO.email}
              </a>
            </div>
          </m.div>

          {/* Social Media Links */}
          <m.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-2"
          >
            <div className="bg-slate-50/70 p-6 sm:p-10 md:p-12 rounded-[2rem] md:rounded-[3rem] border border-slate-200/70 shadow-premium h-full relative overflow-hidden backdrop-blur-sm">
              <div
                className="absolute top-10 right-10 opacity-[0.03] select-none pointer-events-none"
                aria-hidden="true"
              >
                <Church size={200} />
              </div>

              <h2 className="text-2xl md:text-3xl font-black tracking-tighter mb-4 text-primary">
                Social &amp; Community Channels
              </h2>
              <p className="text-slate-600 mb-8 md:mb-10 max-w-lg leading-relaxed">
                Stay updated with our live services, daily promises, sermons,
                and special gatherings across our official channels.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 relative z-10">
                {socialCards.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative overflow-hidden p-6 md:p-7 rounded-2xl md:rounded-3xl bg-white border border-slate-200/70 shadow-sm hover:shadow-lg hover:border-primary/25 hover:-translate-y-0.5 active:scale-[0.99] transition-[transform,box-shadow,border-color] duration-200 flex flex-col items-start gap-3 md:gap-4"
                  >
                    <div
                      className={`w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl ${social.color} text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-200`}
                    >
                      <social.icon size={20} className="md:w-6 md:h-6" />
                    </div>
                    <div>
                      <h3 className="text-base md:text-lg font-bold text-primary group-hover:text-secondary transition-colors">
                        {social.name}
                      </h3>
                      <p className="text-xs md:text-sm text-slate-600 font-medium">
                        {social.label}
                      </p>
                    </div>
                    <div
                      className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-[opacity,transform] duration-200 translate-x-1 group-hover:translate-x-0"
                      aria-hidden="true"
                    >
                      <ArrowUpRight size={16} className="text-secondary" />
                    </div>
                  </a>
                ))}
              </div>

              {/* Fellowship Note */}
              <div className="mt-10 pt-8 border-t border-slate-200/70 flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Heart size={14} className="text-primary" aria-hidden="true" />
                </div>
                <p className="text-xs text-slate-600 font-medium">
                  We look forward to connecting with you and sharing God&apos;s
                  love. {MINISTRY_INFO.featuredBanner.theme}.
                </p>
              </div>
            </div>
          </m.div>
        </div>

        {/* Worship Locations & Weekly Services */}
        <section className="mt-16 grid grid-cols-1 lg:grid-cols-5 gap-8 cv-auto">
          <div className="lg:col-span-3 glass p-8 rounded-[2rem] border border-primary/10 shadow-premium">
            <h2 className="text-2xl md:text-3xl font-black tracking-tighter text-primary mb-6">
              Worship Locations &amp; Branches
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WORSHIP_LOCATIONS.map((loc) => {
                const locSchedules = PRAYER_SCHEDULES.filter(
                  (p) => p.place === loc.id,
                );
                return (
                  <div
                    key={loc.id}
                    className="p-5 rounded-2xl bg-slate-50 border border-slate-200/70 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-start gap-3 mb-3">
                        <MapPin
                          size={18}
                          className="text-primary shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <h3 className="font-bold text-slate-900">{loc.name}</h3>
                          <p className="text-xs font-bold uppercase tracking-wider text-primary mb-1">
                            {loc.role}
                          </p>
                          {loc.address && (
                            <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                              {loc.address}
                            </p>
                          )}
                        </div>
                      </div>

                      <ul className="space-y-1.5 pt-3 border-t border-slate-200/70">
                        {locSchedules.map((sched) => (
                          <li
                            key={sched.id}
                            className="flex items-center justify-between gap-2 text-xs text-slate-700"
                          >
                            <span className="inline-flex items-center gap-1.5 font-semibold">
                              <Clock
                                size={12}
                                className="text-primary shrink-0"
                                aria-hidden="true"
                              />
                              {sched.day}
                            </span>
                            <span className="font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">
                              {sched.time}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={loc.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 px-3 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-800 hover:bg-primary hover:text-white hover:border-primary active:scale-[0.98] transition-[background-color,color,border-color,transform] duration-150"
                    >
                      <Navigation size={13} aria-hidden="true" />
                      Get Directions
                    </a>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-2 glass p-8 rounded-[2rem] border border-primary/10 shadow-premium">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full mb-4">
              <Radio size={12} aria-hidden="true" />
              <span>Regular Weekly Services</span>
            </div>
            <div className="space-y-4">
              {REGULAR_WEEKLY_SERVICES.map((service) => (
                <div
                  key={service.title}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200/70"
                >
                  <h3 className="font-bold text-slate-900 text-lg">
                    {service.title}
                  </h3>
                  <p className="font-telugu text-primary font-bold text-base mb-2">
                    {service.teluguTitle}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Contact;
