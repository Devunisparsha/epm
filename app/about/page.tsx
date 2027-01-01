"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { m } from "framer-motion";
import { MapPin, Sparkles, BookOpen } from "lucide-react";
import {
  MINISTRY_INFO,
  WORSHIP_LOCATIONS,
  REGULAR_WEEKLY_SERVICES,
} from "../ministryData";

const ABOUT_DESCRIPTION = `Brother Epaphras came to know the Lord personally in 1990, and the truth and love he experienced through the Lord Jesus Christ inspired him to begin teaching the love of Christ to two individuals in 1998. By the will of God, he formally established Epaphras Ministries in 2004 and began serving the Lord in full-time ministry in and around Hyderabad.

Guided by the mission "A Life of Example", Epaphras Ministries is dedicated to spreading the love of Christ and transforming lives through faith and service. Brother Epaphras exhorts believers that it is not enough merely to proclaim the Gospel — we must live by what we preach so that a life of example draws many to the living Christ.

Through regular worship services, fasting prayers, outreach gatherings, and our Bi-Monthly Devuni Sparsha magazines, countless people have turned away from sinful ways toward a vibrant, Christ-centered life. The ministry also encourages orphans, widows, and the unloved through the Word of God, calling every believer to have the mind of Christ.

Serving faithfully for over two decades across Hyderabad and surrounding communities, the elders and members of Epaphras Ministries remain committed to teaching God's Word clearly and practically, without partiality or worldly compromise.`;

const AboutUs: React.FC = () => {
  return (
    <main className="pt-24 sm:pt-28 md:pt-32 pb-20 md:pb-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <m.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="text-center mb-12 md:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-5">
            <Sparkles size={14} aria-hidden="true" />
            <span>{MINISTRY_INFO.newYear2027.theme}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter text-primary mb-4 md:mb-6">
            Our <span className="text-secondary">Mission</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-light max-w-2xl mx-auto">
            &ldquo;{MINISTRY_INFO.tagline}&rdquo; — {MINISTRY_INFO.mission}
          </p>
        </m.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-20 items-center">
          <m.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="relative order-2 lg:order-1"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary rounded-[2.5rem] md:rounded-[3rem] blur-3xl opacity-20 pointer-events-none" />
            <div className="relative aspect-[4/3] lg:aspect-square rounded-[2.5rem] md:rounded-[3rem] overflow-hidden shadow-premium border-2 md:border-4 border-white bg-slate-100">
              <Image
                src="/aboutus/1.webp"
                alt="Epaphras Ministries congregation and worship service"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </m.div>

          <m.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="space-y-6 md:space-y-8 order-1 lg:order-2"
          >
            <div className="glass p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] border border-primary/10 shadow-premium">
              <p className="text-slate-700 leading-relaxed text-base md:text-lg whitespace-pre-line font-normal">
                {ABOUT_DESCRIPTION}
              </p>
            </div>

            <div className="flex flex-wrap gap-6 md:gap-10 p-6 md:p-8 bg-primary/5 rounded-[2rem] border border-primary/10 justify-center sm:justify-start">
              <div className="text-center sm:text-left">
                <p className="text-3xl md:text-4xl font-black text-primary">
                  1998
                </p>
                <p className="text-slate-600 text-xs md:text-sm font-bold uppercase tracking-wider">
                  Teaching Began
                </p>
              </div>
              <div className="text-center sm:text-left">
                <p className="text-3xl md:text-4xl font-black text-secondary">
                  2004
                </p>
                <p className="text-slate-600 text-xs md:text-sm font-bold uppercase tracking-wider">
                  Established
                </p>
              </div>
              <div className="text-center sm:text-left">
                <p className="text-3xl md:text-4xl font-black text-primary">
                  {WORSHIP_LOCATIONS.length}
                </p>
                <p className="text-slate-600 text-xs md:text-sm font-bold uppercase tracking-wider">
                  Locations &amp; Venues
                </p>
              </div>
            </div>
          </m.div>
        </div>

        {/* Worship Locations & Publications Overview */}
        <section className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-8 cv-auto">
          <div className="glass p-8 rounded-[2rem] border border-primary/10 shadow-premium">
            <h2 className="text-2xl md:text-3xl font-black text-primary mb-6">
              Worship Locations &amp; Branches
            </h2>
            <ul className="space-y-4">
              {WORSHIP_LOCATIONS.map((loc) => (
                <li
                  key={loc.id}
                  className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/70"
                >
                  <MapPin
                    size={18}
                    className="text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold text-slate-900">
                      {loc.name}{" "}
                      <span className="text-xs font-semibold text-primary ml-1">
                        ({loc.role})
                      </span>
                    </p>
                    {loc.address && (
                      <p className="text-sm text-slate-600 mt-1">
                        {loc.address}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            <div className="glass p-8 rounded-[2rem] border border-primary/10 shadow-premium">
              <h2 className="text-2xl md:text-3xl font-black text-primary mb-6">
                Regular Weekly Services
              </h2>
              <div className="space-y-4">
                {REGULAR_WEEKLY_SERVICES.map((service) => (
                  <div
                    key={service.title}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70"
                  >
                    <p className="font-bold text-slate-900">
                      {service.title}{" "}
                      <span className="font-telugu text-primary ml-1">
                        ({service.teluguTitle})
                      </span>
                    </p>
                    <p className="text-sm text-slate-600 mt-1">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-primary/5 p-8 rounded-[2rem] border border-primary/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-primary text-white shrink-0">
                  <BookOpen size={22} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-primary mb-1">
                    Bi-Monthly Magazines
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {MINISTRY_INFO.publicationsNote}
                  </p>
                </div>
              </div>
              <Link
                href="/library"
                className="px-6 py-3 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary-dark active:scale-[0.98] transition-[background-color,transform] duration-150 shrink-0"
                prefetch={true}
              >
                Explore Library
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default AboutUs;
