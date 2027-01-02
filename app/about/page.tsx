"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SkeletonImage } from "../Skeleton";
import { m } from "framer-motion";
import {
  MapPin,
  Sparkles,
  BookOpen,
  Heart,
  Users,
  Radio,
  Calendar,
  ExternalLink,
  Youtube,
  Quote,
  ArrowRight,
  Compass,
  Languages,
} from "lucide-react";
import {
  MINISTRY_INFO,
  WORSHIP_LOCATIONS,
  REGULAR_WEEKLY_SERVICES,
  SOCIAL_CHANNELS,
} from "../ministryData";

type Language = "en" | "te";

const PILLAR_ICONS = [BookOpen, Compass, Heart, Radio] as const;

const CONTENT = {
  en: {
    badge: MINISTRY_INFO.featuredBanner.theme,
    heroTitleStart: "About",
    heroTitleHighlight: "Epaphras",
    heroTitleEnd: "Ministries",
    heroSubtitle: `“${MINISTRY_INFO.tagline}” — ${MINISTRY_INFO.mission}`,
    stats: [
      { value: "1990", label: "Personal Calling", accent: "text-primary" },
      { value: "1998", label: "Teaching Began", accent: "text-secondary" },
      { value: "2004", label: "Formally Established", accent: "text-primary" },
      { value: "25+", label: "Years in Ministry", accent: "text-secondary" },
    ],
    speakerRoleBadge: "Founder & Speaker",
    speakerName: "Brother Epaphras",
    speakerSub: "Epaphras Ministries • Hyderabad",
    meetSpeakerBadge: "Meet the Speaker",
    spotlightTitleStart: "Preaching Christ Through",
    spotlightTitleHighlight: "A Life of Example",
    storyParagraphs: [
      "Brother Epaphras came to know the Lord personally in 1990. The truth and love he experienced through the Lord Jesus Christ inspired him to begin teaching the love of Christ to two individuals in 1998. By the will of God, he formally established Epaphras Ministries in 2004 and entered full-time ministry in and around Hyderabad.",
      "Through regular Sunday worship services, Saturday fasting prayers, outreach gatherings, and our Bi-Monthly Devuni Sparsha magazines, countless lives have turned toward a vibrant, Christ-centered walk. The ministry also stands alongside orphans, widows, and the unloved, encouraging every believer to have the mind of Christ.",
      "Serving faithfully for over two decades across Hyderabad and surrounding communities, the elders and members remain committed to teaching God's Word clearly and practically, without partiality or worldly compromise.",
    ],
    quote:
      "It is not enough merely to proclaim the Gospel — we must live by what we preach so that a life of example draws many to the living Christ.",
    quoteAuthor: "— Brother Epaphras • Founder, Epaphras Ministries",
    watchSermons: "Watch Sermons",
    connectWithUs: "Connect With Us",
    journeyBadge: "Our Journey",
    journeyTitleStart: "Decades of",
    journeyTitleHighlight: "Faithfulness",
    journeySubtitle:
      "From teaching two individuals in 1998 to a thriving fellowship of churches and online believers.",
    milestones: [
      {
        year: "1990",
        title: "A Personal Calling",
        description:
          "Brother Epaphras came to know the Lord Jesus Christ personally, experiencing His transforming truth and grace.",
      },
      {
        year: "1998",
        title: "Faithful Beginnings",
        description:
          "Inspired by Christ's love, he began teaching the Word of God to two individuals, laying the foundation for discipleship.",
      },
      {
        year: "2004",
        title: "Epaphras Ministries Established",
        description:
          "By God's will, Epaphras Ministries was formally established for full-time ministry in and around Hyderabad.",
      },
      {
        year: "Today",
        title: "Growing Churches & Digital Outreach",
        description:
          "Serving across Hyderabad worship centers and reaching believers worldwide through DEVUNI SPARSHA live streams and magazines.",
      },
    ],
    pillarsBadge: "What Guides Us",
    pillarsTitleStart: "Core",
    pillarsTitleHighlight: "Ministry Pillars",
    pillarsSubtitle:
      "Every service, prayer gathering, and publication is anchored in Scripture and dedicated to building Christ-like lives.",
    pillars: [
      {
        title: "Sound Biblical Teaching",
        description:
          "Teaching God's Word clearly and practically without partiality or worldly compromise, guiding believers into spiritual maturity.",
      },
      {
        title: "A Life of Example",
        description:
          "Living out the Gospel we proclaim so that Christ-centered character, humility, and obedience draw many to the living Savior.",
      },
      {
        title: "Compassion & Care",
        description:
          "Encouraging orphans, widows, and the unloved through the Word of God and practical Christian fellowship.",
      },
      {
        title: "Global Digital Ministry",
        description:
          "Sharing Sunday Worship, Saturday Fasting Prayers, and Bi-Monthly Devuni Sparsha magazines with families near and far.",
      },
    ],
    locationsTitle: "Worship Locations",
    locationsSubtitle: "Join us in person across Hyderabad every week.",
    locationsBadge: "Hyderabad",
    directionsLabel: "Directions",
    servicesTitle: "Regular Weekly Services",
    servicesSubtitlePrefix: "Held in person and live-streamed on ",
    magazineTitle: "Devuni Sparsha Magazine",
    magazineNote: MINISTRY_INFO.publicationsNote,
    exploreLibrary: "Explore Library",
    watchLive: "Watch Live",
  },
  te: {
    badge: "విశ్వాసం • సహవాసం • క్రీస్తులో సేవ",
    heroTitleStart: "ఎపఫ్రా",
    heroTitleHighlight: "మినిస్ట్రీస్",
    heroTitleEnd: "గురించి",
    heroSubtitle:
      "“మాదిరికరమైన జీవితం” — విశ్వాసం మరియు సేవ ద్వారా క్రీస్తు ప్రేమను పంచుతూ, జీవితాలను రూపాంతరపరచడమే మా పరిచర్య లక్ష్యం.",
    stats: [
      { value: "1990", label: "వ్యక్తిగత పిలుపు", accent: "text-primary" },
      { value: "1998", label: "బోధన ఆరంభం", accent: "text-secondary" },
      { value: "2004", label: "పరిచర్య స్థాపన", accent: "text-primary" },
      { value: "25+", label: "సంవత్సరాల సేవ", accent: "text-secondary" },
    ],
    speakerRoleBadge: "వ్యవస్థాపకులు & బోధకులు",
    speakerName: "బ్రదర్ ఎపఫ్రా",
    speakerSub: "ఎపఫ్రా మినిస్ట్రీస్ • హైదరాబాద్",
    meetSpeakerBadge: "దైవజనుని పరిచయం",
    spotlightTitleStart: "మాదిరికరమైన జీవితం ద్వారా",
    spotlightTitleHighlight: "క్రీస్తు సువార్త ప్రకటన",
    storyParagraphs: [
      "బ్రదర్ ఎపఫ్రా గారు 1990లో ప్రభువైన యేసుక్రీస్తును వ్యక్తిగతంగా తెలుసుకున్నారు. క్రీస్తులో తాను అనుభవించిన సత్యం మరియు ప్రేమ ఆయనను 1998లో ఇద్దరు వ్యక్తులకు క్రీస్తు ప్రేమను బోధించడానికి ప్రేరేపించింది. దేవుని చిత్తానుసారంగా 2004లో ఎపఫ్రా మినిస్ట్రీస్‌ను స్థాపించి, హైదరాబాద్ మరియు పరిసర ప్రాంతాలలో పూర్తికాల దైవసేవను ప్రారంభించారు.",
      "ప్రతి వారం జరిగే ఆదివారపు ఆరాధనలు, శనివారపు ఉపవాస ప్రార్థనలు, ప్రత్యేక కూడికలు మరియు ద్వైమాసిక ‘దేవుని స్పర్శ’ పత్రికల ద్వారా ఎంతోమంది పాపపు మార్గాలను విడిచి క్రీస్తు కేంద్రమైన నూతన జీవితంలోకి నడిపించబడ్డారు. అనాథలు, వితంతువులు మరియు ఆదరణ లేనివారిని దేవుని వాక్యంతో ప్రోత్సహిస్తూ, ప్రతి విశ్వాసి క్రీస్తు మనస్సును కలిగి ఉండాలని ఈ పరిచర్య పిలుపునిస్తోంది.",
      "రెండు దశాబ్దాలకు పైగా హైదరాబాద్ మరియు చుట్టుపక్కల ప్రాంతాలలో నమ్మకంగా సేవ చేస్తూ, ఎటువంటి పక్షపాతం లేదా లోకపు రాజీ లేకుండా దేవుని వాక్యాన్ని స్పష్టంగా మరియు ఆచరణాత్మకంగా బోధించడానికి సంఘ పెద్దలు మరియు సభ్యులు కట్టుబడి ఉన్నారు.",
    ],
    quote:
      "సువార్తను కేవలం మాటలతో ప్రకటించడం మాత్రమే సరిపోదు — మనం బోధించే దానిని జీవితంలో ఆచరించి చూపాలి, తద్వారా మాదిరికరమైన జీవితం అనేకులను జీవముగల క్రీస్తు వైపు ఆకర్షిస్తుంది.",
    quoteAuthor: "— బ్రదర్ ఎపఫ్రా • వ్యవస్థాపకులు, ఎపఫ్రా మినిస్ట్రీస్",
    watchSermons: "ప్రసంగాలు చూడండి",
    connectWithUs: "మమ్మల్ని సంప్రదించండి",
    journeyBadge: "మా పరిచర్య ప్రస్థానం",
    journeyTitleStart: "దశాబ్దాల",
    journeyTitleHighlight: "నమ్మకమైన సేవ",
    journeySubtitle:
      "1998లో ఇద్దరు వ్యక్తులతో ప్రారంభమైన వాక్య బోధన, నేడు విస్తృత సంఘ సహవాసంగా మరియు ఆన్‌లైన్ పరిచర్యగా ఎదిగింది.",
    milestones: [
      {
        year: "1990",
        title: "వ్యక్తిగత పిలుపు",
        description:
          "బ్రదర్ ఎపఫ్రా గారు ప్రభువైన యేసుక్రీస్తును వ్యక్తిగతంగా తెలుసుకొని, ఆయన రూపాంతరపరచే సత్యం మరియు కృపను అనుభవించారు.",
      },
      {
        year: "1998",
        title: "నమ్మకమైన ఆరంభం",
        description:
          "క్రీస్తు ప్రేమతో ప్రేరేపించబడి, ఇద్దరు వ్యక్తులకు దేవుని వాక్యాన్ని బోధించడం ద్వారా శిష్యరికపు పునాది వేశారు.",
      },
      {
        year: "2004",
        title: "ఎపఫ్రా మినిస్ట్రీస్ స్థాపన",
        description:
          "దేవుని చిత్తానుసారంగా ఎపఫ్రా మినిస్ట్రీస్ అధికారికంగా స్థాపించబడి, హైదరాబాద్ మరియు పరిసర ప్రాంతాలలో పూర్తికాల సేవ ప్రారంభమైంది.",
      },
      {
        year: "నేడు",
        title: "సంఘ సేవ & డిజిటల్ పరిచర్య",
        description:
          "హైదరాబాద్‌లోని ఆరాధన కేంద్రాలతో పాటు, దేవుని స్పర్శ (DEVUNI SPARSHA) ప్రత్యక్ష ప్రసారాలు మరియు పత్రికల ద్వారా ప్రపంచవ్యాప్తంగా ఉన్న విశ్వాసులకు చేరువవుతోంది.",
      },
    ],
    pillarsBadge: "మమ్మల్ని నడిపించే విలువలు",
    pillarsTitleStart: "పరిచర్య",
    pillarsTitleHighlight: "మూల స్తంభాలు",
    pillarsSubtitle:
      "ప్రతి ఆరాధన, ప్రార్థన కూడిక మరియు ప్రచురణ పరిశుద్ధ గ్రంథంపై ఆధారపడి క్రీస్తు వంటి జీవితాలను నిర్మించడానికి అంకితమైంది.",
    pillars: [
      {
        title: "స్వచ్ఛమైన బైబిల్ బోధన",
        description:
          "పక్షపాతం లేదా లోకపు రాజీ లేకుండా దేవుని వాక్యాన్ని స్పష్టంగా, ఆచరణాత్మకంగా బోధిస్తూ విశ్వాసులను ఆత్మీయ పరిపక్వతలోకి నడిపించడం.",
      },
      {
        title: "మాదిరికరమైన జీవితం",
        description:
          "ప్రకటించే సువార్తను జీవితంలో ఆచరిస్తూ, క్రీస్తు వంటి నడవడిక, వినయం మరియు విధేయతతో అనేకులను రక్షకుని వైపు నడిపించడం.",
      },
      {
        title: "కరుణ మరియు ఆదరణ",
        description:
          "అనాథలు, వితంతువులు మరియు ఆదరణ లేనివారిని దేవుని వాక్యం మరియు క్రైస్తవ సహవాసంతో ప్రోత్సహించడం.",
      },
      {
        title: "ప్రపంచవ్యాప్త డిజిటల్ పరిచర్య",
        description:
          "ఆదివారపు ఆరాధనలు, శనివారపు ఉపవాస ప్రార్థనలు మరియు ‘దేవుని స్పర్శ’ పత్రికలను దూరప్రాంత కుటుంబాలకు సైతం అందించడం.",
      },
    ],
    locationsTitle: "ఆరాధన స్థలాలు",
    locationsSubtitle: "ప్రతి వారం హైదరాబాద్‌లో మాతో కలిసి ఆరాధించండి.",
    locationsBadge: "హైదరాబాద్",
    directionsLabel: "దారి చూడండి",
    servicesTitle: "వారపు ఆరాధనలు & ప్రార్థనలు",
    servicesSubtitlePrefix: "ప్రత్యక్షంగా మరియు ఆన్‌లైన్ ప్రసారం: ",
    magazineTitle: "దేవుని స్పర్శ పత్రిక",
    magazineNote:
      "ద్వైమాసిక ‘దేవుని స్పర్శ’ ఆత్మీయ పత్రికలు — ఆన్‌లైన్‌లో మరియు చర్చి పుస్తక స్టాల్ వద్ద అందుబాటులో ఉంటాయి.",
    exploreLibrary: "లైబ్రరీ చూడండి",
    watchLive: "లైవ్ చూడండి",
  },
} as const;

const TELUGU_LOCATION_META: Record<
  number,
  { name: string; role: string; quickSummary: string }
> = {
  0: {
    name: "పెద్ద అంబర్‌పేట",
    role: "ప్రధాన ఆరాధన కేంద్రం",
    quickSummary: "ఆదివారం ఉదయం 9:30",
  },
  1: {
    name: "భాగ్యలత",
    role: "ప్రధాన కార్యాలయం & చర్చి",
    quickSummary: "ఆదివారం ఉదయం 8:00 & 10:00 • శనివారం రాత్రి 7:00",
  },
  2: {
    name: "చింతల్",
    role: "స్థానిక సంఘం",
    quickSummary: "ఆదివారం ఉదయం 10:00 & రాత్రి 7:00 • శుక్రవారం రాత్రి 7:00",
  },
  3: {
    name: "అనాజ్‌పూర్",
    role: "స్థానిక సంఘం",
    quickSummary: "ఆదివారం ఉదయం 10:00 • శనివారం రాత్రి 7:00",
  },
};

const TELUGU_SERVICE_DESCRIPTIONS: Record<
  string,
  { schedule: string; description: string }
> = {
  "Sunday Worship": {
    schedule: "ప్రతి ఆదివారం",
    description:
      "ప్రతి ఆదివారం పెద్ద అంబర్‌పేట, భాగ్యలత మరియు చింతల్ సంఘాలలో నిర్వహించబడి, DEVUNI SPARSHA యూట్యూబ్ ఛానల్‌లో ప్రత్యక్ష ప్రసారం చేయబడుతుంది.",
  },
  "Saturday Fasting Prayer": {
    schedule: "ప్రతి శనివారం",
    description:
      "విజ్ఞాపన మరియు ఆత్మీయ నూతనత్వం కోసం ప్రతి శనివారం భాగ్యలత నుండి మరియు DEVUNI SPARSHA లైవ్ ద్వారా ప్రత్యక్ష ప్రసారం చేయబడుతుంది.",
  },
};

const AboutUs: React.FC = () => {
  const [lang, setLang] = useState<Language>("en");
  const isTelugu = lang === "te";
  const t = CONTENT[lang];

  return (
    <main
      lang={lang}
      className={`pt-24 sm:pt-28 md:pt-32 pb-20 md:pb-24 bg-white overflow-hidden ${
        isTelugu ? "font-telugu-body" : ""
      }`}
    >
      {/* Hero Header */}
      <section className="relative pb-14 md:pb-20">
        <div
          className="absolute top-0 inset-x-0 h-[28rem] bg-gradient-to-b from-fourth/80 via-fourth/30 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <m.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="text-center max-w-4xl mx-auto"
          >
            {/* Theme Badge + Language Switcher */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-5">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                <Sparkles size={14} aria-hidden="true" />
                <span>{t.badge}</span>
              </div>

              <div
                role="group"
                aria-label="Choose language"
                className="inline-flex items-center gap-1 p-1 rounded-full bg-white border border-primary/20 shadow-sm"
              >
                <Languages
                  size={14}
                  className="text-primary ml-2 mr-0.5"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  aria-pressed={lang === "en"}
                  className={`min-h-[36px] px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${
                    lang === "en"
                      ? "bg-primary text-white shadow-sm"
                      : "text-slate-600 hover:text-primary"
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLang("te")}
                  aria-pressed={lang === "te"}
                  className={`min-h-[36px] px-4 py-1.5 rounded-full text-xs font-bold font-telugu-body transition-colors ${
                    lang === "te"
                      ? "bg-primary text-white shadow-sm"
                      : "text-slate-600 hover:text-primary"
                  }`}
                >
                  తెలుగు
                </button>
              </div>
            </div>

            <h1
              className={`font-black tracking-tight text-primary mb-5 ${
                isTelugu
                  ? "text-3xl sm:text-5xl md:text-6xl leading-tight"
                  : "text-4xl sm:text-5xl md:text-7xl tracking-tighter leading-[1.06]"
              }`}
            >
              {t.heroTitleStart}{" "}
              <span className="text-secondary">{t.heroTitleHighlight}</span>{" "}
              {t.heroTitleEnd}
            </h1>
            <p className="text-lg md:text-xl text-slate-600 font-light max-w-2xl mx-auto leading-relaxed">
              {t.heroSubtitle}
            </p>
          </m.div>

          {/* Key Ministry Stats Bar */}
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="mt-10 md:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto"
          >
            {t.stats.map((stat) => (
              <div
                key={stat.label}
                className="glass rounded-3xl p-5 md:p-6 border border-primary/10 shadow-premium text-center"
              >
                <p
                  className={`text-3xl md:text-4xl font-black tracking-tight ${stat.accent}`}
                >
                  {stat.value}
                </p>
                <p className="text-slate-600 text-xs md:text-sm font-bold uppercase tracking-wider mt-1.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </m.div>
        </div>
      </section>

      {/* Founder & Speaker Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mb-20 md:mb-28">
        <div className="relative rounded-[2.5rem] md:rounded-[3rem] bg-gradient-to-br from-fourth via-white to-blue-50/70 border border-primary/12 shadow-premium p-6 sm:p-8 md:p-12 lg:p-14 overflow-hidden">
          <div
            className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-primary/10 blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-secondary/10 blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Latest Speaker Portrait */}
            <m.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="lg:col-span-5"
            >
              <div className="relative max-w-md mx-auto lg:max-w-none">
                <div
                  className="absolute -inset-3 bg-gradient-to-tr from-primary/30 via-secondary/25 to-accent/20 rounded-[2.25rem] blur-2xl opacity-60 pointer-events-none"
                  aria-hidden="true"
                />
                <div className="relative aspect-[4/5] rounded-[2rem] md:rounded-[2.25rem] overflow-hidden shadow-premium border-4 border-white bg-slate-900">
                  <SkeletonImage
                    src="/aboutus/speaker.webp"
                    alt="Brother Epaphras — Founder and Speaker of Epaphras Ministries"
                    tone="dark"
                    width={900}
                    height={1125}
                    loading="eager"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 z-[2] bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent p-5 sm:p-6 pt-16">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-[11px] font-bold uppercase tracking-wider mb-2">
                      {t.speakerRoleBadge}
                    </span>
                    <p className="text-xl sm:text-2xl font-black text-white leading-tight">
                      {t.speakerName}
                    </p>
                    <p className="text-xs sm:text-sm text-blue-100/90 mt-0.5">
                      {t.speakerSub}
                    </p>
                  </div>
                </div>
              </div>
            </m.div>

            {/* Founder Story & Calling */}
            <m.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: 0.06, ease: "easeOut" }}
              className="lg:col-span-7 space-y-6"
            >
              <div>
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-4">
                  <Users size={13} aria-hidden="true" />
                  {t.meetSpeakerBadge}
                </span>
                <h2
                  className={`font-black tracking-tight text-slate-900 ${
                    isTelugu
                      ? "text-2xl sm:text-3xl md:text-4xl leading-snug"
                      : "text-3xl sm:text-4xl md:text-5xl leading-tight"
                  }`}
                >
                  {t.spotlightTitleStart}{" "}
                  <span className="text-primary">
                    {t.spotlightTitleHighlight}
                  </span>
                </h2>
              </div>

              <div className="space-y-4 text-slate-700 text-base md:text-lg leading-relaxed">
                {t.storyParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Highlighted Exhortation Quote */}
              <blockquote className="relative rounded-2xl bg-white/90 border border-primary/15 p-5 sm:p-6 shadow-sm">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
                    <Quote size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-slate-800 font-medium italic text-sm sm:text-base leading-relaxed">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <footer className="mt-2 text-xs font-bold uppercase tracking-wider text-primary">
                      {t.quoteAuthor}
                    </footer>
                  </div>
                </div>
              </blockquote>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/message"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-primary text-white font-bold text-sm hover:bg-primary-dark active:scale-[0.98] transition-[background-color,transform] duration-150 shadow-premium"
                  prefetch={true}
                >
                  <Youtube size={17} aria-hidden="true" />
                  {t.watchSermons}
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-primary font-bold text-sm border border-primary/20 hover:bg-primary/5 active:scale-[0.98] transition-[background-color,transform] duration-150"
                  prefetch={true}
                >
                  {t.connectWithUs}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </m.div>
          </div>
        </div>
      </section>

      {/* Ministry Journey Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mb-20 md:mb-28 cv-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-14">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-3">
            <Calendar size={13} aria-hidden="true" />
            {t.journeyBadge}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-primary">
            {t.journeyTitleStart}{" "}
            <span className="text-secondary">{t.journeyTitleHighlight}</span>
          </h2>
          <p className="text-slate-600 mt-3 text-base md:text-lg font-light">
            {t.journeySubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.milestones.map((item, idx) => (
            <m.article
              key={item.year}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: idx * 0.06, duration: 0.4 }}
              className="relative bg-white rounded-[2rem] p-6 md:p-7 border border-slate-200/80 shadow-premium hover:border-primary/30 hover:-translate-y-1 transition-[border-color,transform] duration-200 flex flex-col"
            >
              <div className="inline-flex items-center justify-center self-start px-3.5 py-1.5 rounded-full bg-gradient-premium text-white text-xs font-black tracking-wider mb-4 shadow-sm">
                {item.year}
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-2">
                {item.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {item.description}
              </p>
            </m.article>
          ))}
        </div>
      </section>

      {/* Core Pillars */}
      <section className="py-16 md:py-20 bg-slate-50 border-y border-slate-200/70 mb-20 md:mb-24 cv-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-3">
                {t.pillarsBadge}
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-primary">
                {t.pillarsTitleStart}{" "}
                <span className="text-secondary">
                  {t.pillarsTitleHighlight}
                </span>
              </h2>
            </div>
            <p className="text-slate-600 max-w-md text-sm md:text-base leading-relaxed">
              {t.pillarsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx];
              return (
                <m.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: idx * 0.06, duration: 0.4 }}
                  className="bg-white rounded-[2rem] p-6 md:p-7 border border-slate-200/70 shadow-premium hover:border-primary/25 transition-colors"
                >
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-black text-slate-900 mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {pillar.description}
                  </p>
                </m.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Worship Locations & Regular Weekly Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 cv-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Worship Locations */}
          <div className="lg:col-span-7 glass p-6 sm:p-8 rounded-[2.25rem] border border-primary/10 shadow-premium">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-black text-primary">
                  {t.locationsTitle}
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  {t.locationsSubtitle}
                </p>
              </div>
              <span className="inline-flex items-center self-start sm:self-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold">
                {t.locationsBadge}
              </span>
            </div>

            <ul className="space-y-4">
              {WORSHIP_LOCATIONS.map((loc) => {
                const teLoc = TELUGU_LOCATION_META[loc.id];
                const locName = isTelugu && teLoc ? teLoc.name : loc.name;
                const locRole = isTelugu && teLoc ? teLoc.role : loc.role;
                const locSummary =
                  isTelugu && teLoc ? teLoc.quickSummary : loc.quickSummary;

                return (
                  <li
                    key={loc.id}
                    className="p-4 sm:p-5 rounded-2xl bg-slate-50/90 border border-slate-200/80 hover:border-primary/25 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0 mt-0.5">
                        <MapPin size={18} aria-hidden="true" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-black text-slate-900 text-base">
                            {locName}
                          </p>
                          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary">
                            {locRole}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-secondary mt-1">
                          {locSummary}
                        </p>
                        {loc.address && (
                          <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                            {loc.address}
                          </p>
                        )}
                      </div>
                    </div>
                    <a
                      href={loc.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-200 text-primary font-bold text-xs hover:border-primary/40 hover:bg-primary/5 transition-colors shrink-0"
                    >
                      {t.directionsLabel}
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Weekly Services + Devuni Sparsha Magazine */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass p-6 sm:p-8 rounded-[2.25rem] border border-primary/10 shadow-premium">
              <h2 className="text-2xl md:text-3xl font-black text-primary mb-2">
                {t.servicesTitle}
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                {t.servicesSubtitlePrefix}
                <a
                  href={SOCIAL_CHANNELS.youtube.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-primary hover:underline"
                >
                  DEVUNI SPARSHA
                </a>
                .
              </p>

              <div className="space-y-4">
                {REGULAR_WEEKLY_SERVICES.map((service) => {
                  const teService = TELUGU_SERVICE_DESCRIPTIONS[service.title];
                  const scheduleLabel =
                    isTelugu && teService
                      ? teService.schedule
                      : service.schedule;
                  const description =
                    isTelugu && teService
                      ? teService.description
                      : service.description;

                  return (
                    <div
                      key={service.title}
                      className="p-5 rounded-2xl bg-slate-50/90 border border-slate-200/80"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <p className="font-black text-slate-900">
                          {isTelugu ? service.teluguTitle : service.title}
                        </p>
                        <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-secondary/10 text-secondary">
                          {scheduleLabel}
                        </span>
                      </div>
                      {!isTelugu && (
                        <p className="font-telugu text-primary text-lg leading-snug mb-1.5">
                          {service.teluguTitle}
                        </p>
                      )}
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="relative rounded-[2.25rem] bg-gradient-premium p-6 sm:p-8 text-white shadow-premium overflow-hidden">
              <div
                className="absolute -right-12 -bottom-12 w-40 h-40 rounded-full bg-white/10 blur-2xl pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative z-10 flex flex-col gap-5">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-white/15 backdrop-blur-sm shrink-0">
                    <BookOpen size={22} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black mb-1">
                      {t.magazineTitle}
                    </h3>
                    <p className="text-sm text-blue-50/90 leading-relaxed">
                      {t.magazineNote}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/library"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-primary font-bold text-sm hover:bg-blue-50 active:scale-[0.98] transition-[background-color,transform] duration-150"
                    prefetch={true}
                  >
                    {t.exploreLibrary}
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                  <a
                    href={SOCIAL_CHANNELS.youtube.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/15 text-white border border-white/25 font-bold text-sm hover:bg-white/25 active:scale-[0.98] transition-[background-color,transform] duration-150"
                  >
                    <Youtube size={16} aria-hidden="true" />
                    {t.watchLive}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutUs;
