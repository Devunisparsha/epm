"use client";
import React, { useEffect, useState, useCallback } from "react";
import { m } from "framer-motion";
import {
  Youtube,
  PlayCircle,
  ChevronRight,
  Tv,
  Heart,
  BookOpen,
  Calendar,
  MapPin,
  Radio,
  ArrowUpRight,
  RefreshCw,
} from "lucide-react";
import {
  SOCIAL_CHANNELS,
  REGULAR_WEEKLY_SERVICES,
  MAJOR_2026_EVENTS,
  RECENT_SERMONS_DEC_2026,
} from "../ministryData";

// Configuration
const CHANNEL_HANDLE = "@devunisparsha";
const API_CHANNEL_ID = "UCtBqdgXf6fmgAVYT1X-_aDA";
const API_KEY = process.env.NEXT_PUBLIC_YOUTUBE_API_KEY;

interface Playlist {
  id: string;
  title: string;
  description: string;
  youtubeUrl: string;
  thumbnailUrl: string;
}

// Live playlist data from the channel as fallback
const FALLBACK_PLAYLISTS: Playlist[] = [
  {
    id: "PLz79P3TW12AZpp37rKeI0QbKqR1689BIO",
    title: "Sunday Worships Live",
    description:
      "Held and live-streamed every Sunday across Pedda Amberpet, Bhagyalatha, and Chintal churches.",
    youtubeUrl: `https://www.youtube.com/playlist?list=PLz79P3TW12AZpp37rKeI0QbKqR1689BIO`,
    thumbnailUrl: "https://i.ytimg.com/vi/r-0_uLvVkxY/hqdefault.jpg",
  },
  {
    id: "PLz79P3TW12AYMhcf1qvN2mF9NmQlYVk3p",
    title: "Messages | Devuni Sparsha",
    description:
      "A collection of transformative messages shared at Epaphras Ministries.",
    youtubeUrl: `https://www.youtube.com/playlist?list=PLz79P3TW12AYMhcf1qvN2mF9NmQlYVk3p`,
    thumbnailUrl: "https://i.ytimg.com/vi/LDfzyfnsx5U/hqdefault.jpg",
  },
  {
    id: "PLz79P3TW12AZU2JmOxKnveVXWJSV6m02T",
    title: "Youth Meetings Live",
    description:
      "Empowering the next generation through faith and fellowship — including Youth Meeting Live 2026.",
    youtubeUrl: `https://www.youtube.com/playlist?list=PLz79P3TW12AZU2JmOxKnveVXWJSV6m02T`,
    thumbnailUrl: "https://i.ytimg.com/vi/lnxJn1RyBFY/hqdefault.jpg",
  },
  {
    id: "PLz79P3TW12AbBOT9-7XFWxvj-4lVxvlfV",
    title: "Saturday Fasting Prayers Live",
    description:
      "Held and live-streamed every Saturday from Bhagyalatha and the main live feed.",
    youtubeUrl: `https://www.youtube.com/playlist?list=PLz79P3TW12AbBOT9-7XFWxvj-4lVxvlfV`,
    thumbnailUrl: "https://i.ytimg.com/vi/8-Q5mtur0HY/hqdefault.jpg",
  },
  {
    id: "PLz79P3TW12AamCFsHtXoy6OoexIc58NJC",
    title: "Christmas Celebrations",
    description:
      "Rejoicing in the birth of our Savior with special live Christmas & Semi-Christmas services.",
    youtubeUrl: `https://www.youtube.com/playlist?list=PLz79P3TW12AamCFsHtXoy6OoexIc58NJC`,
    thumbnailUrl: "https://i.ytimg.com/vi/h2Vm6uRPy8A/hqdefault.jpg",
  },
  {
    id: "PLz79P3TW12Aa5J_pTNa1hW-FaLD1vpNws",
    title: "The 7 Habits Series",
    description:
      "Biblical principles applied to personal and spiritual growth.",
    youtubeUrl: `https://www.youtube.com/playlist?list=PLz79P3TW12Aa5J_pTNa1hW-FaLD1vpNws`,
    thumbnailUrl: "https://i.ytimg.com/vi/ageeFiGsD-U/hqdefault.jpg",
  },
  {
    id: "PLz79P3TW12AakDLFLO3aDgXJEAr5mKevK",
    title: "Women's Meeting Live",
    description: "Special gathering for women to be encouraged and inspired.",
    youtubeUrl: `https://www.youtube.com/playlist?list=PLz79P3TW12AakDLFLO3aDgXJEAr5mKevK`,
    thumbnailUrl: "https://i.ytimg.com/vi/ccz3NHNPe40/hqdefault.jpg",
  },
];

const MessagePage: React.FC = () => {
  const [playlists, setPlaylists] = useState<Playlist[]>(FALLBACK_PLAYLISTS);
  const [loading, setLoading] = useState<boolean>(Boolean(API_KEY));
  const [fetchError, setFetchError] = useState<boolean>(false);
  const [locationFilter, setLocationFilter] = useState<string>("All");

  const sermonLocations = ["All", "Pedda Amberpet", "Bhagyalatha", "Chintal"];
  const filteredSermons =
    locationFilter === "All"
      ? RECENT_SERMONS_DEC_2026
      : RECENT_SERMONS_DEC_2026.filter((s) =>
          s.location.toLowerCase().includes(locationFilter.toLowerCase()),
        );

  const loadPlaylists = useCallback(async (signal?: AbortSignal) => {
    if (!API_KEY) {
      setPlaylists(FALLBACK_PLAYLISTS);
      setLoading(false);
      return;
    }

    setLoading(true);
    setFetchError(false);
    try {
      const params = new URLSearchParams({
        part: "snippet,contentDetails",
        channelId: API_CHANNEL_ID,
        maxResults: "50",
        key: API_KEY,
      });
      const res = await fetch(
        `https://www.googleapis.com/youtube/v3/playlists?${params.toString()}`,
        { signal },
      );
      if (!res.ok) throw new Error(`YouTube API error: ${res.status}`);
      const data = await res.json();

      const items: Playlist[] = (data.items || []).map((item: any) => ({
        id: item.id,
        title: item.snippet.title,
        description:
          item.snippet.description ||
          "Watch our latest teaching series and worship sessions.",
        youtubeUrl: `https://www.youtube.com/playlist?list=${item.id}`,
        thumbnailUrl:
          item.snippet.thumbnails?.high?.url ||
          item.snippet.thumbnails?.standard?.url ||
          item.snippet.thumbnails?.default?.url,
      }));

      setPlaylists(items.length > 0 ? items : FALLBACK_PLAYLISTS);
    } catch (err: any) {
      if (err?.name === "AbortError") return;
      setFetchError(true);
      setPlaylists(FALLBACK_PLAYLISTS);
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadPlaylists(controller.signal);
    return () => controller.abort();
  }, [loadPlaylists]);

  return (
    <main className="pt-24 sm:pt-28 md:pt-32 pb-20 md:pb-24 bg-white min-h-screen relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Scripture Header */}
        <div className="flex flex-col items-center mb-12 animate-fade-in">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
            <BookOpen className="text-primary" size={24} aria-hidden="true" />
          </div>
          <p className="text-slate-600 italic font-medium text-center max-w-lg leading-relaxed">
            &ldquo;Faith comes from hearing, and hearing through the word of
            Christ.&rdquo;
            <span className="block mt-2 font-bold not-italic text-xs uppercase tracking-[0.2em] text-primary">
              Romans 10:17
            </span>
          </p>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent mt-8" />
        </div>

        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter text-primary mb-6">
            Digital <span className="text-secondary">Sanctuary</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-light max-w-2xl mx-auto leading-relaxed mb-8">
            Experience our recent December 2026 sermons, major 2026 events,
            weekly live services, and series from DEVUNI SPARSHA YouTube.
          </p>

          <nav
            aria-label="Jump to message section"
            className="flex flex-wrap items-center justify-center gap-2.5"
          >
            {[
              { label: "Weekly Live", href: "#weekly-live" },
              { label: "Recent Sermons", href: "#recent-sermons" },
              { label: "2026 Events", href: "#events-2026" },
              { label: "Series & Playlists", href: "#playlists" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-4 py-2 rounded-full text-xs sm:text-sm font-bold bg-slate-100 text-slate-700 hover:bg-primary hover:text-white active:scale-95 transition-[background-color,color,transform] duration-150"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Regular Weekly Live Services */}
        <section id="weekly-live" className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {REGULAR_WEEKLY_SERVICES.map((service) => (
              <article
                key={service.title}
                className="glass p-7 rounded-[2rem] border border-primary/10 shadow-premium"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {service.schedule}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-red-700 bg-red-50 px-3 py-1 rounded-full">
                    <Radio size={12} aria-hidden="true" />
                    Live on DEVUNI SPARSHA
                  </span>
                </div>
                <h2 className="text-2xl font-black text-slate-900">
                  {service.title}
                </h2>
                <p className="font-telugu text-primary font-bold text-lg mb-2">
                  {service.teluguTitle}
                </p>
                <p className="text-slate-600 text-sm leading-relaxed mb-3">
                  {service.description}
                </p>
                <p className="text-xs font-semibold text-slate-600 flex items-center gap-1.5">
                  <MapPin
                    size={14}
                    className="text-primary shrink-0"
                    aria-hidden="true"
                  />
                  {service.locations}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Recent Sermons (December 2026) */}
        <section id="recent-sermons" className="mb-24 cv-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 gap-4">
            <div>
              <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-primary mb-2">
                Recent <span className="text-secondary">Sermons</span>
              </h2>
              <p className="text-slate-600 font-light">
                December 2026 messages from Chintal, Pedda Amberpet, and
                Bhagyalatha.
              </p>
            </div>
            <a
              href={SOCIAL_CHANNELS.youtube.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary font-bold hover:text-secondary transition-colors rounded-md"
            >
              Visit DEVUNI SPARSHA <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>

          <div
            role="group"
            aria-label="Filter sermons by church location"
            className="flex flex-wrap items-center gap-2 mb-8"
          >
            {sermonLocations.map((loc) => {
              const active = locationFilter === loc;
              return (
                <button
                  key={loc}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setLocationFilter(loc)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-[background-color,color,transform] duration-150 active:scale-95 ${
                    active
                      ? "bg-primary text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {loc}
                </button>
              );
            })}
            <span className="text-xs font-semibold text-slate-500 ml-1">
              Showing {filteredSermons.length} sermon
              {filteredSermons.length === 1 ? "" : "s"}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSermons.map((sermon) => (
              <article
                key={`${sermon.englishTitle}-${sermon.date}`}
                className="bg-white rounded-[2rem] border border-slate-200/70 shadow-premium overflow-hidden flex flex-col justify-between hover:border-primary/25 hover:-translate-y-1 transition-[border-color,transform] duration-200"
              >
                {sermon.videoId && (
                  <div className="relative aspect-video overflow-hidden bg-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://i.ytimg.com/vi/${sermon.videoId}/hqdefault.jpg`}
                      alt={sermon.englishTitle}
                      width={480}
                      height={360}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute top-3 right-3 px-2.5 py-1 bg-red-600 text-white text-[10px] font-black rounded-full flex items-center gap-1 shadow">
                      <Youtube size={12} aria-hidden="true" />
                      WATCH
                    </div>
                  </div>
                )}

                <div className="p-7 flex flex-col flex-grow justify-between gap-5">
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
                    <p className="text-lg font-black text-slate-900 mb-3">
                      {sermon.englishTitle}
                    </p>
                    <p className="text-sm text-slate-600 flex items-center gap-1.5">
                      <MapPin
                        size={14}
                        className="text-primary shrink-0"
                        aria-hidden="true"
                      />
                      {sermon.location}
                    </p>
                  </div>

                  {sermon.youtubeUrl ? (
                    <a
                      href={sermon.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-red-600 active:scale-[0.98] transition-[background-color,transform] duration-150"
                    >
                      <PlayCircle size={18} aria-hidden="true" />
                      Watch on YouTube
                    </a>
                  ) : (
                    <a
                      href={SOCIAL_CHANNELS.youtube.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-primary/10 text-primary font-bold text-sm hover:bg-primary hover:text-white active:scale-[0.98] transition-[background-color,color,transform] duration-150"
                    >
                      <Youtube size={18} aria-hidden="true" />
                      View on DEVUNI SPARSHA
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Major 2026 Events */}
        <section id="events-2026" className="mb-24 cv-auto">
          <div className="mb-10">
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-primary mb-2">
              Major 2026 <span className="text-secondary">Events</span>
            </h2>
            <p className="text-slate-600 font-light">
              Special live services and celebrations from DEVUNI SPARSHA
              YouTube.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MAJOR_2026_EVENTS.map((event) => (
              <article
                key={`${event.title}-${event.date}`}
                className="glass p-7 rounded-[2rem] border border-slate-200/70 shadow-premium flex flex-col justify-between gap-5 hover:border-primary/25 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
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
                  <h3 className="text-xl font-black text-slate-900 mb-2">
                    {event.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-3">
                    {event.description}
                  </p>
                  <p className="text-xs font-semibold text-slate-600 flex items-center gap-1.5">
                    <MapPin
                      size={14}
                      className="text-primary shrink-0"
                      aria-hidden="true"
                    />
                    {event.location}
                  </p>
                </div>

                {event.youtubeUrl ? (
                  <a
                    href={event.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-red-600 active:scale-[0.98] transition-[background-color,transform] duration-150"
                  >
                    <PlayCircle size={18} aria-hidden="true" />
                    Watch Event Live
                  </a>
                ) : (
                  <a
                    href={SOCIAL_CHANNELS.youtube.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-primary/10 text-primary font-bold text-sm hover:bg-primary hover:text-white active:scale-[0.98] transition-[background-color,color,transform] duration-150"
                  >
                    <Youtube size={18} aria-hidden="true" />
                    Watch on Channel
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* YouTube Series & Playlists */}
        <section id="playlists" className="cv-auto">
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-primary mb-2">
                Series &amp; <span className="text-secondary">Playlists</span>
              </h2>
              <p className="text-slate-600 font-light">
                Explore curated worship, fasting prayer, youth, and teaching
                playlists.
              </p>
            </div>
            {fetchError && (
              <button
                type="button"
                onClick={() => loadPlaylists()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 text-primary text-xs font-bold hover:bg-primary hover:text-white transition-colors w-fit"
              >
                <RefreshCw size={14} aria-hidden="true" />
                Refresh Live Feed
              </button>
            )}
          </div>

          {loading ? (
            <div
              aria-busy="true"
              aria-label="Loading playlists"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-[2.5rem] bg-slate-100 overflow-hidden border border-slate-200/70 animate-pulse"
                >
                  <div className="aspect-video bg-slate-200" />
                  <div className="p-8 space-y-4">
                    <div className="h-3 w-28 bg-slate-200 rounded" />
                    <div className="h-6 w-3/4 bg-slate-200 rounded" />
                    <div className="h-4 w-full bg-slate-200 rounded" />
                    <div className="h-4 w-2/3 bg-slate-200 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {playlists.map((playlist, index) => (
                <m.article
                  key={playlist.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    delay: Math.min(index * 0.04, 0.24),
                    duration: 0.35,
                  }}
                  className="group relative flex flex-col bg-white rounded-[2.5rem] overflow-hidden shadow-premium border border-slate-200/70 hover:border-primary/25 hover:-translate-y-1 transition-[border-color,transform] duration-200"
                >
                  <div className="relative aspect-video overflow-hidden bg-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={playlist.thumbnailUrl}
                      alt={playlist.title}
                      width={480}
                      height={360}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <PlayCircle
                        size={60}
                        aria-hidden="true"
                        className="text-white transform scale-90 group-hover:scale-100 transition-transform duration-300"
                      />
                    </div>
                    <div className="absolute top-4 right-4 px-3 py-1 bg-red-600 text-white text-[10px] font-black rounded-full flex items-center gap-1 shadow-lg">
                      <Youtube size={12} aria-hidden="true" />
                      PLAYLIST
                    </div>
                  </div>

                  <div className="p-8 flex flex-col flex-grow">
                    <div className="flex items-center gap-2 text-primary text-[11px] font-bold uppercase tracking-[0.18em] mb-3">
                      <Tv size={14} aria-hidden="true" />
                      <span>Series &amp; Collections</span>
                    </div>
                    <h3 className="text-2xl font-black text-slate-900 mb-3 group-hover:text-primary transition-colors leading-tight">
                      {playlist.title}
                    </h3>
                    <p className="text-slate-600 font-normal text-sm leading-relaxed mb-8 flex-grow line-clamp-3">
                      {playlist.description}
                    </p>
                    <a
                      href={playlist.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary font-black group-hover:gap-3 transition-[gap] duration-200 rounded-md w-fit"
                    >
                      Watch Series <ChevronRight size={20} aria-hidden="true" />
                    </a>
                  </div>
                </m.article>
              ))}
            </div>
          )}
        </section>

        {/* Call to Action */}
        <m.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4 }}
          className="mt-24 p-10 md:p-12 bg-gradient-premium rounded-[3rem] text-center relative overflow-hidden shadow-premium group"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="w-16 h-16 bg-white/15 rounded-2xl flex items-center justify-center mx-auto mb-8 backdrop-blur-md border border-white/25">
              <Youtube size={32} className="text-white" aria-hidden="true" />
            </div>
            <h2 className="text-3xl md:text-6xl font-black text-white tracking-tighter mb-6">
              Never Miss a Word
            </h2>
            <p className="text-white/90 text-lg md:text-xl font-light mb-10 max-w-xl mx-auto">
              Subscribe to DEVUNI SPARSHA on YouTube to join our live Sunday
              Worship, Saturday Fasting Prayer, and special events.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`https://www.youtube.com/${CHANNEL_HANDLE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-10 py-4 bg-white text-primary rounded-2xl font-black text-lg hover:bg-slate-100 active:scale-[0.98] transition-[background-color,transform] duration-150 shadow-xl focus-visible:outline-white"
              >
                Subscribe on YouTube
              </a>
              <div className="flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-white/10 border border-white/20 text-white text-sm font-bold backdrop-blur-sm">
                <Heart
                  size={16}
                  className="text-secondary-light"
                  aria-hidden="true"
                />
                DEVUNI SPARSHA Official Channel
              </div>
            </div>
          </div>
        </m.div>
      </div>
    </main>
  );
};

export default MessagePage;
