export interface WorshipLocation {
  id: number;
  name: string;
  role: string;
  address?: string;
  mapsUrl: string;
  quickSummary: string;
  image: string;
  livestreamNote?: string;
}

export interface PrayerSchedule {
  id: number;
  day: string;
  time: string;
  description: string;
  subtitle?: string;
  place: number;
}

export interface RegularService {
  title: string;
  teluguTitle: string;
  schedule: string;
  locations: string;
  description: string;
}

export interface MinistryEvent {
  title: string;
  date: string;
  location: string;
  description: string;
  youtubeUrl?: string;
  highlight?: string;
}

export interface RecentSermon {
  teluguTitle: string;
  englishTitle: string;
  serviceType: string;
  location: string;
  date: string;
  youtubeUrl?: string;
  videoId?: string;
}

export const MINISTRY_INFO = {
  name: "Epaphras Ministries",
  tagline: "A Life of Example",
  mission:
    "Spreading the love of Christ and transforming lives through faith and service.",
  newYear2027: {
    year: "2027",
    badge: "Welcome New Year 2027",
    theme: "A New Year • A New Hope • A New Beginning",
    greeting:
      "May the Lord guide you and your family with renewed grace, peace, and purpose throughout 2027.",
  },
  history:
    "Brother Epaphras began teaching the love of Christ to two individuals in 1998 and formally established Epaphras Ministries in 2004.",
  website: "https://www.epaphra.org/",
  address:
    "Plot number 1, Shanti Nagar, Bhagyalatha Colony, Hyderabad – 500070, Telangana, India",
  phoneDisplay: "+91 96666 66249",
  phoneHref: "tel:+919666666249",
  email: "mail2church@gmail.com",
  emailHref: "mailto:mail2church@gmail.com",
  publicationsNote:
    "Bi-Monthly Magazines (Devuni Sparsha) — available online and at the church resource stall.",
} as const;

export const SOCIAL_CHANNELS = {
  youtube: {
    name: "YouTube",
    handle: "DEVUNI SPARSHA",
    href: "https://www.youtube.com/@devunisparsha",
    label: "DEVUNI SPARSHA — Watch live & sermons",
  },
  facebook: {
    name: "Facebook",
    href: "https://www.facebook.com/Epaphrasministrieshyd/",
    label: "Join the conversation",
  },
  whatsapp: {
    name: "WhatsApp Channel",
    href: "https://whatsapp.com/channel/0029Va9abgn2phHNWwktr839",
    label: "Devuni Sparsha live updates • +91 96666 66249",
  },
  telegram: {
    name: "Telegram Channel",
    href: "https://t.me/devunisparsha",
    label: "Daily Promises on Telegram",
  },
  instagram: {
    name: "Instagram",
    href: "https://www.instagram.com/devunisparsha/",
    label: "Daily inspiration",
  },
} as const;

export const WORSHIP_LOCATIONS: WorshipLocation[] = [
  {
    id: 0,
    name: "Pedda Amberpet",
    role: "Main Worship Center",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Epaphras+Ministries+Pedda+Amberpet+Hyderabad",
    quickSummary: "Sun 9:30 AM",
    image: "/home/worshipPlace/peddaamberpet.webp",
    livestreamNote: "Sunday Worship live-streamed on DEVUNI SPARSHA YouTube",
  },
  {
    id: 1,
    name: "Bhagyalatha",
    role: "Main Office & Church",
    address:
      "Plot number 1, Shanti Nagar, Bhagyalatha Colony, Hyderabad – 500070, Telangana, India",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Epaphras+Ministries+Trust+Office+Bhagyalatha+Colony+Hyderabad",
    quickSummary: "Sun 8:00 & 10:00 AM • Sat 7:00 PM",
    image: "/home/worshipPlace/bhagyalatha.webp",
    livestreamNote:
      "Sunday Worship & Saturday Fasting Prayer live-streamed weekly",
  },
  {
    id: 2,
    name: "Chintal",
    role: "Branch Church",
    address:
      "8-316/2, Padma Nagar, Phase-II, Chintal, Bajpayee Nagar, Quthbullapur, Hyderabad, Telangana – 500054",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=8-316%2F2+Padma+Nagar+Phase+II+Chintal+Hyderabad+500054",
    quickSummary: "Sun 10:00 AM & 7:00 PM • Fri 7:00 PM",
    image: "/home/worshipPlace/chinthal.webp",
    livestreamNote: "Sunday Worship live-streamed on DEVUNI SPARSHA YouTube",
  },
  {
    id: 3,
    name: "Anajpur",
    role: "Branch Church",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Epaphras+Ministries+Anajpur+Hyderabad",
    quickSummary: "Sun 10:00 AM • Sat 7:00 PM",
    image: "/home/worshipPlace/anajpur.webp",
  },
];

export const PRAYER_SCHEDULES: PrayerSchedule[] = [
  {
    id: 0,
    day: "Sunday",
    time: "9:30 AM",
    description: "పునరుత్థానపు ఆరాధన",
    subtitle: "Sunday Worship (Live-streamed)",
    place: 0,
  },
  {
    id: 1,
    day: "Sunday",
    time: "8:00 AM",
    description: "పునరుత్థానపు ఆరాధన",
    subtitle: "Sunday Worship (Live-streamed)",
    place: 1,
  },
  {
    id: 2,
    day: "Sunday",
    time: "10:00 AM",
    description: "పునరుత్థానపు ఆరాధన",
    subtitle: "Sunday Worship (Live-streamed)",
    place: 1,
  },
  {
    id: 3,
    day: "Saturday",
    time: "7:00 PM",
    description: "శనివారం ఉపవాస ప్రార్థన",
    subtitle: "Saturday Fasting Prayer (Live-streamed)",
    place: 1,
  },
  {
    id: 4,
    day: "1st Wednesday",
    time: "7:00 PM",
    description: "స్త్రీల కూడిక",
    subtitle: "Women's Fellowship",
    place: 1,
  },
  {
    id: 5,
    day: "2nd Wednesday",
    time: "7:00 PM",
    description: "Youth Meeting",
    subtitle: "Youth Fellowship",
    place: 1,
  },
  {
    id: 6,
    day: "Sunday",
    time: "10:00 AM",
    description: "పునరుత్థానపు ఆరాధన",
    subtitle: "Sunday Worship (Live-streamed)",
    place: 2,
  },
  {
    id: 7,
    day: "Sunday",
    time: "7:00 PM",
    description: "పునరుత్థానపు ఆరాధన",
    subtitle: "Sunday Evening Worship",
    place: 2,
  },
  {
    id: 8,
    day: "Friday",
    time: "7:00 PM",
    description: "Friday Worship",
    place: 2,
  },
  {
    id: 9,
    day: "Sunday",
    time: "10:00 AM",
    description: "పునరుత్థానపు ఆరాధన",
    subtitle: "Sunday Worship",
    place: 3,
  },
  {
    id: 10,
    day: "Saturday",
    time: "7:00 PM",
    description: "శనివారం ఉపవాస ప్రార్థన",
    subtitle: "Saturday Fasting Prayer",
    place: 3,
  },
];

export const REGULAR_WEEKLY_SERVICES: RegularService[] = [
  {
    title: "Sunday Worship",
    teluguTitle: "పునరుత్థానపు ఆరాధన",
    schedule: "Every Sunday",
    locations: "Pedda Amberpet, Bhagyalatha & Chintal Churches",
    description:
      "Held and live-streamed every Sunday across Pedda Amberpet, Bhagyalatha, and Chintal churches on the DEVUNI SPARSHA YouTube channel.",
  },
  {
    title: "Saturday Fasting Prayer",
    teluguTitle: "శనివారం ఉపవాస ప్రార్థన",
    schedule: "Every Saturday",
    locations: "Bhagyalatha & Main Live Feed",
    description:
      "Held and live-streamed every Saturday from Bhagyalatha and the main DEVUNI SPARSHA live feed for intercession and spiritual renewal.",
  },
];

export const MAJOR_2026_EVENTS: MinistryEvent[] = [
  {
    title: "Watch Night Service",
    date: "31-12-2026",
    location: "Pedda Amberpet Church",
    description:
      "Live-streamed from Pedda Amberpet Church welcoming 2027 with thanksgiving, worship, and prayer.",
    highlight: "Welcoming 2027",
  },
  {
    title: "Christmas Celebrations – Pedda Amberpet",
    date: "25-12-2026",
    location: "Pedda Amberpet Church",
    description:
      "Live Christmas service celebrating the birth of our Savior at our Main Worship Center.",
    youtubeUrl: "https://www.youtube.com/watch?v=h2Vm6uRPy8A",
    highlight: "Christmas Live",
  },
  {
    title: "Christmas Celebrations – Chintal",
    date: "25-12-2026",
    location: "Chintal Church",
    description:
      "Live Christmas service filled with carols, worship, and the Christmas message from Chintal.",
    youtubeUrl: "https://www.youtube.com/watch?v=UFri1EM1oRI",
    highlight: "Christmas Live",
  },
  {
    title: "Maytri Kuteer Semi-Christmas",
    date: "20-12-2026",
    location: "Maytri Kuteer",
    description:
      "Special live Semi-Christmas outreach event held at Maytri Kuteer sharing the joy of Christ.",
    highlight: "Outreach Event",
  },
  {
    title: "Youth Meeting Live",
    date: "08-04-2026",
    location: "Epaphras Ministries Live",
    description:
      "Special live youth gathering inspiring young believers to live a life of example in Christ.",
    youtubeUrl: "https://www.youtube.com/watch?v=lnxJn1RyBFY",
    highlight: "Youth Live",
  },
];

export const RECENT_SERMONS_DEC_2026: RecentSermon[] = [
  {
    teluguTitle: "కృతజ్ఞులై యుండుట",
    englishTitle: "Being Thankful",
    serviceType: "Sunday Worship",
    location: "Chintal",
    date: "27-12-2026",
    youtubeUrl: "https://www.youtube.com/watch?v=r-0_uLvVkxY",
    videoId: "r-0_uLvVkxY",
  },
  {
    teluguTitle: "కృతజ్ఞత",
    englishTitle: "Gratitude",
    serviceType: "Sunday Worship",
    location: "Pedda Amberpet",
    date: "27-12-2026",
  },
  {
    teluguTitle: "అత్యంత ప్రాచీన వ్యాధి",
    englishTitle: "The Most Ancient Disease",
    serviceType: "Sunday Worship",
    location: "Bhagyalatha",
    date: "13-12-2026 & 27-12-2026",
  },
  {
    teluguTitle: "ప్రాచీన స్వభావం",
    englishTitle: "Ancient Nature",
    serviceType: "Fasting Prayer",
    location: "Bhagyalatha",
    date: "26-12-2026",
    youtubeUrl: "https://www.youtube.com/watch?v=8-Q5mtur0HY",
    videoId: "8-Q5mtur0HY",
  },
  {
    teluguTitle: "మర్యాద",
    englishTitle: "Respect / Decorum",
    serviceType: "Sunday Worship",
    location: "Pedda Amberpet",
    date: "20-12-2026",
  },
  {
    teluguTitle: "స్వప్రయోజనము",
    englishTitle: "Self-Interest",
    serviceType: "Sunday Worship",
    location: "Chintal",
    date: "20-12-2026",
    youtubeUrl: "https://www.youtube.com/watch?v=LDfzyfnsx5U",
    videoId: "LDfzyfnsx5U",
  },
];
