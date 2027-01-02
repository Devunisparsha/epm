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
  Sparkles,
  ListVideo,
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
const FEATURED_PLAYLIST_ID = "PLz79P3TW12AYsZncnFGfLwIyDb1ZtkxdI";

interface Playlist {
  id: string;
  title: string;
  category: string;
  description: string;
  youtubeUrl: string;
  thumbnailUrl: string;
  fallbackThumbnailUrl: string;
  videoCount?: string;
  latestVideoTitle?: string;
  latestVideoUrl?: string;
  featured?: boolean;
}

const makeThumbnail = (videoId: string, quality: "maxresdefault" | "hqdefault" = "maxresdefault") =>
  `https://i.ytimg.com/vi/${videoId}/${quality}.jpg`;

const extractVideoIdFromThumb = (url?: string): string | null => {
  if (!url) return null;
  const match = url.match(/\/vi(?:_webp)?\/([a-zA-Z0-9_-]{11})\//);
  return match ? match[1] : null;
};

const extractVideoIdFromLink = (url?: string): string | null => {
  if (!url) return null;
  const match = url.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : null;
};

// Curated latest playlists from DEVUNI SPARSHA (thumbnails & latest episodes auto-refresh live)
const FALLBACK_PLAYLISTS: Playlist[] = [
  {
    id: FEATURED_PLAYLIST_ID,
    title: "# మార్పు | Fasting prayer messages | Devuni Sparsha Hyderabad",
    category: "Featured Fasting Prayer Series",
    description:
      "Transformative Saturday fasting prayer messages calling believers into genuine spiritual change, renewal, and Christ-like living.",
    youtubeUrl: `https://www.youtube.com/playlist?list=${FEATURED_PLAYLIST_ID}`,
    thumbnailUrl: makeThumbnail("hlFM2yy_Lxc", "maxresdefault"),
    fallbackThumbnailUrl: makeThumbnail("hlFM2yy_Lxc", "hqdefault"),
    videoCount: "26+ videos",
    latestVideoTitle:
      "ప్రాచీన స్వభావం | Fasting Prayer | 26-12-2026 | Bhagyalatha | Devuni Sparsha",
    latestVideoUrl: `https://www.youtube.com/watch?v=hlFM2yy_Lxc&list=${FEATURED_PLAYLIST_ID}`,
    featured: true,
  },
  {
    id: "PLz79P3TW12AZpp37rKeI0QbKqR1689BIO",
    title: "Sunday Worships Live : Devuni Sparsha",
    category: "Weekly Live Worship",
    description:
      "Held and live-streamed every Sunday across Pedda Amberpet, Bhagyalatha, and Chintal churches.",
    youtubeUrl:
      "https://www.youtube.com/playlist?list=PLz79P3TW12AZpp37rKeI0QbKqR1689BIO",
    thumbnailUrl: makeThumbnail("srk8YUVCcWA", "maxresdefault"),
    fallbackThumbnailUrl: makeThumbnail("srk8YUVCcWA", "hqdefault"),
    videoCount: "720+ videos",
  },
  {
    id: "PLz79P3TW12AbBOT9-7XFWxvj-4lVxvlfV",
    title: "Saturday Fasting Prayers Live : Devuni Sparsha",
    category: "Weekly Fasting Prayer",
    description:
      "Live Saturday evening fasting prayer services from Bhagyalatha for intercession and spiritual renewal.",
    youtubeUrl:
      "https://www.youtube.com/playlist?list=PLz79P3TW12AbBOT9-7XFWxvj-4lVxvlfV",
    thumbnailUrl: makeThumbnail("8-Q5mtur0HY", "maxresdefault"),
    fallbackThumbnailUrl: makeThumbnail("8-Q5mtur0HY", "hqdefault"),
    videoCount: "250+ videos",
  },
  {
    id: "PLz79P3TW12AYMhcf1qvN2mF9NmQlYVk3p",
    title: "Messages | Devuni Sparsha",
    category: "Sunday Sermons",
    description:
      "A rich collection of Christ-centered Sunday sermons and biblical teachings from Epaphras Ministries.",
    youtubeUrl:
      "https://www.youtube.com/playlist?list=PLz79P3TW12AYMhcf1qvN2mF9NmQlYVk3p",
    thumbnailUrl: makeThumbnail("ASoCXepkJCo", "maxresdefault"),
    fallbackThumbnailUrl: makeThumbnail("ASoCXepkJCo", "hqdefault"),
    videoCount: "120+ videos",
  },
  {
    id: "PLUUtTw3YTodU",
    title: "Christmas Celebrations 2026",
    category: "Special Celebrations",
    description:
      "Rejoicing in the birth of our Savior with Christmas and Semi-Christmas live celebrations across Hyderabad.",
    youtubeUrl: "https://www.youtube.com/playlist?list=PLUUtTw3YTodU",
    thumbnailUrl: makeThumbnail("UFri1EM1oRI", "maxresdefault"),
    fallbackThumbnailUrl: makeThumbnail("UFri1EM1oRI", "hqdefault"),
    videoCount: "9 videos",
  },
  {
    id: "PLz79P3TW12Ab6BrYGjOuvQXal8Bz8iIIm",
    title: "Fasting Prayers | Devuni Sparsha",
    category: "Special Fasting Prayers",
    description:
      "Special national-day and full-day fasting prayer sessions dedicated to intercession, worship, and God's Word.",
    youtubeUrl:
      "https://www.youtube.com/playlist?list=PLz79P3TW12Ab6BrYGjOuvQXal8Bz8iIIm",
    thumbnailUrl: makeThumbnail("h1B_xAsadGs", "maxresdefault"),
    fallbackThumbnailUrl: makeThumbnail("h1B_xAsadGs", "hqdefault"),
    videoCount: "7 videos",
  },
  {
    id: "PLz79P3TW12AZU2JmOxKnveVXWJSV6m02T",
    title: "Youth Meetings Live : Devuni Sparsha",
    category: "Youth Fellowship",
    description:
      "Empowering the next generation through Scripture, worship, and Christ-centered fellowship.",
    youtubeUrl:
      "https://www.youtube.com/playlist?list=PLz79P3TW12AZU2JmOxKnveVXWJSV6m02T",
    thumbnailUrl: makeThumbnail("_8DLcS2wHEg", "maxresdefault"),
    fallbackThumbnailUrl: makeThumbnail("_8DLcS2wHEg", "hqdefault"),
    videoCount: "66 videos",
  },
  {
    id: "PLz79P3TW12AakDLFLO3aDgXJEAr5mKevK",
    title: "స్త్రీల కూడిక Live : Devuni Sparsha",
    category: "Women's Fellowship",
    description:
      "Monthly Women's Fellowship live meetings encouraging sisters in prayer, faith, and godly living.",
    youtubeUrl:
      "https://www.youtube.com/playlist?list=PLz79P3TW12AakDLFLO3aDgXJEAr5mKevK",
    thumbnailUrl: makeThumbnail("jnHVCvWXpVk", "maxresdefault"),
    fallbackThumbnailUrl: makeThumbnail("jnHVCvWXpVk", "hqdefault"),
    videoCount: "66 videos",
  },
  {
    id: "PLz79P3TW12Abu_58Jr15RMtjMz-ocGha0",
    title: "Devuni Sparsha : బాధ్యత",
    category: "Topical Series",
    description:
      "Practical biblical series on Christian responsibility, stewardship, and faithfulness in everyday life.",
    youtubeUrl:
      "https://www.youtube.com/playlist?list=PLz79P3TW12Abu_58Jr15RMtjMz-ocGha0",
    thumbnailUrl: makeThumbnail("zcmDDktHPrc", "maxresdefault"),
    fallbackThumbnailUrl: makeThumbnail("zcmDDktHPrc", "hqdefault"),
    videoCount: "12 videos",
  },
  {
    id: "PLz79P3TW12Aa5J_pTNa1hW-FaLD1vpNws",
    title: "The 7 Habits of Highly Effective People",
    category: "Topical Series",
    description:
      "Biblical principles applied to personal character, habits, and spiritual growth.",
    youtubeUrl:
      "https://www.youtube.com/playlist?list=PLz79P3TW12Aa5J_pTNa1hW-FaLD1vpNws",
    thumbnailUrl: makeThumbnail("ageeFiGsD-U", "maxresdefault"),
    fallbackThumbnailUrl: makeThumbnail("ageeFiGsD-U", "hqdefault"),
    videoCount: "7 videos",
  },
];

async function fetchLivePlaylistMeta(
  playlist: Playlist,
  signal?: AbortSignal,
): Promise<Playlist> {
  // Primary: official YouTube oEmbed (CORS-enabled, zero API key needed, always returns latest playlist thumbnail)
  let updated: Playlist = { ...playlist };

  try {
    const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(
      playlist.youtubeUrl,
    )}&format=json`;
    const res = await fetch(oembedUrl, { signal, cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      const videoId = extractVideoIdFromThumb(data?.thumbnail_url);
      if (videoId) {
        updated = {
          ...updated,
          thumbnailUrl: makeThumbnail(videoId, "maxresdefault"),
          fallbackThumbnailUrl:
            data.thumbnail_url || makeThumbnail(videoId, "hqdefault"),
          latestVideoUrl: `https://www.youtube.com/watch?v=${videoId}&list=${playlist.id}`,
        };
      } else if (data?.thumbnail_url) {
        updated = {
          ...updated,
          thumbnailUrl: data.thumbnail_url,
          fallbackThumbnailUrl: data.thumbnail_url,
        };
      }
    }
  } catch (err: any) {
    if (err?.name === "AbortError") throw err;
  }

  // Enrich featured playlist (or any playlist) with the latest video title & freshest video from YouTube RSS
  if (playlist.featured) {
    try {
      const rssUrl = `https://www.youtube.com/feeds/videos.xml?playlist_id=${playlist.id}`;
      const res = await fetch(
        `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`,
        { signal, cache: "no-store" },
      );
      if (res.ok) {
        const feed = await res.json();
        const latest = Array.isArray(feed?.items) ? feed.items[0] : null;
        if (latest) {
          const videoId =
            extractVideoIdFromLink(latest.link) ||
            extractVideoIdFromThumb(latest.thumbnail);
          updated = {
            ...updated,
            latestVideoTitle: latest.title || updated.latestVideoTitle,
            latestVideoUrl: videoId
              ? `https://www.youtube.com/watch?v=${videoId}&list=${playlist.id}`
              : latest.link || updated.latestVideoUrl,
            ...(videoId
              ? {
                  thumbnailUrl: makeThumbnail(videoId, "maxresdefault"),
                  fallbackThumbnailUrl: makeThumbnail(videoId, "hqdefault"),
                }
              : {}),
          };
        }
      }
    } catch (err: any) {
      if (err?.name === "AbortError") throw err;
    }
  }

  return updated;
}

const PlaylistImage: React.FC<{
  src: string;
  fallbackSrc: string;
  alt: string;
  className?: string;
}> = ({ src, fallbackSrc, alt, className }) => {
  const [imgSrc, setImgSrc] = useState(src);

  useEffect(() => {
    setImgSrc(src);
  }, [src]);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={imgSrc}
      alt={alt}
      width={640}
      height={360}
      className={className}
      loading="lazy"
      decoding="async"
      onError={() => {
        if (imgSrc !== fallbackSrc) {
          setImgSrc(fallbackSrc);
        }
      }}
    />
  );
};

const MessagePage: React.FC = () => {
  const [playlists, setPlaylists] = useState<Playlist[]>(FALLBACK_PLAYLISTS);
  const [syncing, setSyncing] = useState<boolean>(false);
  const [liveSynced, setLiveSynced] = useState<boolean>(false);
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
    setSyncing(true);
    setFetchError(false);

    try {
      // If a YouTube Data API v3 key is configured, fetch full channel playlists directly
      if (API_KEY) {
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
        if (res.ok) {
          const data = await res.json();
          const fallbackById = new Map(FALLBACK_PLAYLISTS.map((p) => [p.id, p]));
          const items: Playlist[] = (data.items || []).map((item: any) => {
            const preset = fallbackById.get(item.id);
            const rawThumb =
              item.snippet?.thumbnails?.maxres?.url ||
              item.snippet?.thumbnails?.high?.url ||
              item.snippet?.thumbnails?.standard?.url ||
              item.snippet?.thumbnails?.default?.url;
            const vid = extractVideoIdFromThumb(rawThumb);
            const count = item.contentDetails?.itemCount;
            return {
              id: item.id,
              title:
                item.id === FEATURED_PLAYLIST_ID
                  ? preset?.title || item.snippet.title
                  : item.snippet.title,
              category: preset?.category || "Series & Collections",
              description:
                item.snippet.description ||
                preset?.description ||
                "Watch our latest teaching series and worship sessions.",
              youtubeUrl: `https://www.youtube.com/playlist?list=${item.id}`,
              thumbnailUrl: vid
                ? makeThumbnail(vid, "maxresdefault")
                : rawThumb || preset?.thumbnailUrl || "",
              fallbackThumbnailUrl:
                rawThumb || preset?.fallbackThumbnailUrl || "",
              videoCount: count ? `${count} videos` : preset?.videoCount,
              latestVideoTitle: preset?.latestVideoTitle,
              latestVideoUrl: vid
                ? `https://www.youtube.com/watch?v=${vid}&list=${item.id}`
                : preset?.latestVideoUrl,
              featured: item.id === FEATURED_PLAYLIST_ID,
            };
          });

          if (items.length > 0) {
            items.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
            setPlaylists(items);
            setLiveSynced(true);
            return;
          }
        }
      }

      // Dynamic keyless live sync via YouTube oEmbed + RSS (works on localhost & GitHub Pages)
      const results = await Promise.all(
        FALLBACK_PLAYLISTS.map((pl) => fetchLivePlaylistMeta(pl, signal)),
      );
      if (!signal?.aborted) {
        setPlaylists(results);
        setLiveSynced(true);
      }
    } catch (err: any) {
      if (err?.name === "AbortError") return;
      setFetchError(true);
      setPlaylists(FALLBACK_PLAYLISTS);
    } finally {
      if (!signal?.aborted) setSyncing(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadPlaylists(controller.signal);
    return () => controller.abort();
  }, [loadPlaylists]);

  const featuredPlaylist =
    playlists.find((p) => p.featured || p.id === FEATURED_PLAYLIST_ID) ||
    playlists[0];
  const otherPlaylists = playlists.filter((p) => p.id !== featuredPlaylist?.id);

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
            Experience our recent sermons, special events &amp; celebrations,
            weekly live services, and series from DEVUNI SPARSHA YouTube.
          </p>

          <nav
            aria-label="Jump to message section"
            className="flex flex-wrap items-center justify-center gap-2.5"
          >
            {[
              { label: "Weekly Live", href: "#weekly-live" },
              { label: "Recent Sermons", href: "#recent-sermons" },
              { label: "Recent Events", href: "#events-2026" },
              { label: "Series & Playlists", href: "#playlists" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-bold bg-slate-100 text-slate-700 hover:bg-primary hover:text-white active:scale-95 transition-[background-color,color,transform] duration-150"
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
                  className={`inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-[background-color,color,transform] duration-150 active:scale-95 ${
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
              Recent <span className="text-secondary">Events</span> &amp;
              Highlights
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
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-[0.18em] mb-3">
                <ListVideo size={14} aria-hidden="true" />
                <span>Live Synced from YouTube</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-primary mb-2">
                Series &amp; <span className="text-secondary">Playlists</span>
              </h2>
              <p className="text-slate-600 font-light">
                Explore our featured fasting prayer series, live worships,
                celebrations, and biblical teaching collections.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {liveSynced && !syncing && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Latest Thumbnails Synced
                </span>
              )}
              <button
                type="button"
                onClick={() => loadPlaylists()}
                disabled={syncing}
                className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-xl bg-primary/10 text-primary text-xs font-bold hover:bg-primary hover:text-white disabled:opacity-60 transition-colors w-fit"
              >
                <RefreshCw
                  size={14}
                  className={syncing ? "animate-spin" : ""}
                  aria-hidden="true"
                />
                {syncing
                  ? "Syncing..."
                  : fetchError
                    ? "Retry Sync"
                    : "Refresh Thumbnails"}
              </button>
            </div>
          </div>

          {/* Highlighted Featured Series Spotlight (# మార్పు) */}
          {featuredPlaylist && (
            <m.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4 }}
              className="group relative mb-10 rounded-[2.5rem] overflow-hidden bg-gradient-premium p-[2px] shadow-premium"
            >
              <div className="relative bg-white rounded-[calc(2.5rem-2px)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-secondary/10 blur-3xl pointer-events-none" />

                {/* Dynamic Latest Video Thumbnail */}
                <a
                  href={
                    featuredPlaylist.latestVideoUrl ||
                    featuredPlaylist.youtubeUrl
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lg:col-span-7 relative aspect-video lg:aspect-auto lg:min-h-[360px] overflow-hidden bg-slate-900 block"
                >
                  <PlaylistImage
                    src={featuredPlaylist.thumbnailUrl}
                    fallbackSrc={featuredPlaylist.fallbackThumbnailUrl}
                    alt={featuredPlaylist.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-white/95 text-primary shadow-2xl flex items-center justify-center group-hover:scale-110 group-hover:bg-red-600 group-hover:text-white transition-[transform,background-color,color] duration-300">
                      <PlayCircle className="w-8 h-8 sm:w-10 sm:h-10" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex flex-wrap items-center gap-1.5 sm:gap-2 max-w-[calc(100%-7.5rem)]">
                    <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-primary text-white text-[10px] sm:text-[11px] font-black uppercase tracking-wider shadow-lg">
                      <Sparkles size={12} aria-hidden="true" />
                      Featured Series
                    </span>
                    {featuredPlaylist.videoCount && (
                      <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/75 backdrop-blur-md text-white text-[11px] font-bold border border-white/15">
                        <ListVideo size={12} aria-hidden="true" />
                        {featuredPlaylist.videoCount}
                      </span>
                    )}
                  </div>
                  <div className="absolute top-3 right-3 sm:top-4 sm:right-4 px-2.5 sm:px-3 py-1 sm:py-1.5 bg-red-600 text-white text-[10px] font-black rounded-full flex items-center gap-1 shadow-lg">
                    <Youtube size={12} aria-hidden="true" />
                    LATEST
                  </div>
                  {featuredPlaylist.latestVideoTitle && (
                    <div className="hidden sm:block absolute bottom-4 inset-x-4 sm:inset-x-5">
                      <div className="px-4 py-2.5 rounded-2xl bg-slate-950/75 backdrop-blur-md border border-white/15 text-white">
                        <span className="block text-[10px] font-extrabold uppercase tracking-[0.18em] text-secondary-light mb-0.5">
                          Latest Episode in Series
                        </span>
                        <p className="font-telugu-body text-xs sm:text-sm font-semibold line-clamp-1">
                          {featuredPlaylist.latestVideoTitle}
                        </p>
                      </div>
                    </div>
                  )}
                </a>

                {/* Highlighted Series Copy & Actions */}
                <div className="lg:col-span-5 relative z-10 p-6 sm:p-9 lg:p-10 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[11px] font-extrabold uppercase tracking-[0.16em]">
                        <Tv size={13} aria-hidden="true" />
                        <span>{featuredPlaylist.category}</span>
                      </div>
                      {featuredPlaylist.videoCount && (
                        <span className="sm:hidden inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold">
                          <ListVideo size={12} aria-hidden="true" />
                          {featuredPlaylist.videoCount}
                        </span>
                      )}
                    </div>
                    <h3 className="font-telugu-body text-2xl sm:text-3xl font-black text-slate-900 group-hover:text-primary transition-colors leading-snug mb-3">
                      {featuredPlaylist.title}
                    </h3>
                    {featuredPlaylist.latestVideoTitle && (
                      <div className="sm:hidden mb-4 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                        <span className="block text-[10px] font-extrabold uppercase tracking-[0.16em] text-primary mb-0.5">
                          Latest Episode
                        </span>
                        <p className="font-telugu-body text-xs font-semibold text-slate-800 line-clamp-2 leading-snug">
                          {featuredPlaylist.latestVideoTitle}
                        </p>
                      </div>
                    )}
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-5">
                      {featuredPlaylist.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600">
                      <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200/80">
                        Saturday Fasting Prayer
                      </span>
                      <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200/80">
                        Hyderabad • DEVUNI SPARSHA
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 pt-2">
                    <a
                      href={featuredPlaylist.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-primary text-white font-bold text-sm hover:bg-primary-dark active:scale-[0.98] transition-[background-color,transform] duration-150 shadow-premium"
                    >
                      <PlayCircle size={18} aria-hidden="true" />
                      Watch Full Series
                    </a>
                    {featuredPlaylist.latestVideoUrl && (
                      <a
                        href={featuredPlaylist.latestVideoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-100 text-slate-900 font-bold text-sm hover:bg-red-600 hover:text-white active:scale-[0.98] transition-[background-color,color,transform] duration-150"
                      >
                        Latest Message
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </m.article>
          )}

          {/* Other Series & Playlists Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {otherPlaylists.map((playlist, index) => (
              <m.article
                key={playlist.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  delay: Math.min(index * 0.04, 0.24),
                  duration: 0.35,
                }}
                className="group relative flex flex-col bg-white rounded-[2.25rem] overflow-hidden shadow-premium border border-slate-200/70 hover:border-primary/25 hover:-translate-y-1 transition-[border-color,transform] duration-200"
              >
                <a
                  href={playlist.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative aspect-video overflow-hidden bg-slate-100 block"
                >
                  <PlaylistImage
                    src={playlist.thumbnailUrl}
                    fallbackSrc={playlist.fallbackThumbnailUrl}
                    alt={playlist.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <PlayCircle
                      size={56}
                      aria-hidden="true"
                      className="text-white transform scale-90 group-hover:scale-100 transition-transform duration-300"
                    />
                  </div>
                  {playlist.videoCount && (
                    <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-slate-950/75 backdrop-blur-sm text-white text-[10px] font-bold rounded-full flex items-center gap-1 border border-white/15">
                      <ListVideo size={11} aria-hidden="true" />
                      {playlist.videoCount}
                    </div>
                  )}
                  <div className="absolute top-3.5 right-3.5 px-3 py-1 bg-red-600 text-white text-[10px] font-black rounded-full flex items-center gap-1 shadow-lg">
                    <Youtube size={12} aria-hidden="true" />
                    PLAYLIST
                  </div>
                </a>

                <div className="p-7 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 text-primary text-[11px] font-bold uppercase tracking-[0.16em] mb-2.5">
                    <Tv size={13} aria-hidden="true" />
                    <span>{playlist.category}</span>
                  </div>
                  <h3 className="font-telugu-body text-xl font-black text-slate-900 mb-2.5 group-hover:text-primary transition-colors leading-snug">
                    {playlist.title}
                  </h3>
                  <p className="text-slate-600 font-normal text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
                    {playlist.description}
                  </p>
                  <a
                    href={playlist.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary font-black text-sm group-hover:gap-3 transition-[gap] duration-200 rounded-md w-fit"
                  >
                    Watch Series <ChevronRight size={18} aria-hidden="true" />
                  </a>
                </div>
              </m.article>
            ))}
          </div>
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
