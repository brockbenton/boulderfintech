/*
 * ALL EDITABLE SITE CONTENT LIVES HERE.
 * Officers: change text and links in this file and save. No other file needs touching.
 * Anything marked TODO is a placeholder to replace.
 */

export interface Company { name: string; url: string; logo: string | null; height?: number } // height in px, tuned so logos look equal in size
export interface Conference { name: string; detail: string; url: string }
export interface Partner { name: string; url: string; detail?: string }
export interface Team { name: string; description: string; members: Member[] }
export interface Member { name: string; role: string; linkedin?: string; x?: string; website?: string; photo?: string }
export interface Photo { src: string; alt: string }
export interface Social { name: string; url: string; icon: string }

// Photos. To swap one, drop a new JPG in public/assets/photos/ and change src. Keep alt text honest.
const photos = {
  group: { src: "/assets/photos/group-banner.jpg", alt: "Eight club members holding the CU Blockchain banner and a painted Ethereum logo in a meeting room" },
  fireside: { src: "/assets/photos/fireside.jpg", alt: "A Coinbase fireside chat with a panel of speakers at the front of a classroom full of students" },
  philly: { src: "/assets/photos/philly.jpg", alt: "Twelve members posing on a rooftop with the Philadelphia skyline behind them" },
  dabl: { src: "/assets/photos/dabl-club.jpg", alt: "Members holding up matching white club T-shirts in front of a projector screen" },
  hall: { src: "/assets/photos/lecture-hall.jpg", alt: "A full lecture hall of members at a club meeting" },
} satisfies Record<string, Photo>;

// Partnerships. Add a name per organization.
const partners: Partner[] = [
  { name: "Coinbase", url: "https://www.coinbase.com" },
  { name: "Polymarket", url: "https://polymarket.com" },
  { name: "Ethereum Foundation", url: "https://ethereum.foundation" },
  { name: "Stand With Crypto", url: "https://www.standwithcrypto.org" },
];

// Conferences we've attended. Newest first. More to come: add a line per event.
const conferences: Conference[] = [
  { name: "Rare Evo", detail: "2026", url: "https://rareevo.io" },
  { name: "University Blockchain Conference", detail: "2025 to 2026", url: "https://www.universityblockchain.org" },
  { name: "Pennsylvania Blockchain Conference", detail: "2026", url: "https://pennblockchain.com" },
  { name: "ETHDenver", detail: "2024 to 2026", url: "https://ethdenver.com" },
  { name: "Devconnect Argentina", detail: "2025", url: "https://devconnect.org" },
  { name: "ETHGlobal San Francisco", detail: "2024", url: "https://ethglobal.com" },
];


export const site = {
  photos,
  partners,
  conferences,

  name: "Boulder Fintech",
  formerName: "CU Blockchain",
  founded: 2014,
  rebranded: "January 2027",
  year: 2027, // copyright year shown in the footer

  email: "cublockchain@colorado.edu",

  ocpUrl: "https://onchain-attendance-blue.vercel.app/",

  // Set a url to "" to hide its icon.
  socials: [
    { name: "X", url: "https://x.com/boulderfintech", icon: "/assets/icons/x.svg" },
    { name: "Instagram", url: "https://instagram.com/boulderfintech", icon: "/assets/icons/instagram.svg" },
    { name: "LinkedIn", url: "https://www.linkedin.com/company/boulderfintech", icon: "/assets/icons/linkedin.svg" },
    { name: "Telegram", url: "https://t.me/cublockchain", icon: "/assets/icons/telegram.svg" },
  ] as Social[],


  // Marquee. `logo` is an SVG or PNG (transparent background) under public/. With no logo, the name shows as a text wordmark.
  // To add an official logo: drop the SVG in public/assets/logos/ and set the path.
  companies: [
    { name: "Coinbase", url: "https://www.coinbase.com", logo: "/assets/logos/coinbase.png", height: 20 },
    { name: "Gemini", url: "https://www.gemini.com", logo: "/assets/logos/gemini.png", height: 24 },
    { name: "Microsoft", url: "https://www.microsoft.com", logo: "/assets/logos/microsoft.svg", height: 20 },
    { name: "Amazon", url: "https://www.amazon.com", logo: "/assets/logos/amazon.png", height: 28 },
    { name: "Circle", url: "https://www.circle.com", logo: "/assets/logos/circle.svg", height: 28 },
    { name: "Binance", url: "https://www.binance.us/", logo: "/assets/logos/binance.png", height: 24 },
    { name: "Galaxy", url: "https://www.galaxy.com", logo: "/assets/logos/galaxy.png", height: 28 },
    { name: "Pantera", url: "https://panteracapital.com", logo: "/assets/logos/pantera.png", height: 16 },
    { name: "Optiver", url: "https://optiver.com", logo: "/assets/logos/optiver.svg", height: 22 },
  ] as Company[],



  // Exec. Add `photo: "/assets/team/jane.jpg"` (file in public/assets/team/) to show a photo.
  // Without one, a grey circle with initials is shown. `linkedin`, `x` and `website` are optional.
  exec: [
    { name: "Jack Brehmer", photo: "/assets/team/jack-brehmer.jpg", linkedin: "https://www.linkedin.com/in/jack-brehmer/", role: "President" },
    { name: "Brock Benton", photo: "/assets/team/brock-benton.jpg", linkedin: "https://www.linkedin.com/in/brockbenton", x: "https://x.com/brock4bc", website: "https://brockbenton.com", role: "Head of Strategy" },
    { name: "Pelle Krabbenhöft", photo: "/assets/team/pelle-krabbenhoft.jpg", linkedin: "https://www.linkedin.com/in/pellekrab/", x: "https://x.com/pellekrab", role: "Alumni Relations" },
    { name: "Tyler Martin", photo: "/assets/team/tyler-martin.jpg", linkedin: "https://www.linkedin.com/in/tyler-martin3/", role: "Treasurer" },
  ] as Member[],

  // Page copy. Headings and text for each page.
  belt: { heading: "Where our members have gone", sub: "Crypto firms, exchanges, trading firms, and big tech." },

  home: {
    lede: "The CU Boulder club for payments, trading, and crypto. Speakers, workshops, and conference trips. Any major, any year.",
    whatWeDo: "What we do",
    rows: [
      { title: "Guest speakers & partnerships", text: "We host speakers from across the industry and partner with organizations including:", photo: photos.fireside, list: partners, label: "Our partners" },
      { title: "Education events", text: "Hands-on workshops, open to beginners and experienced members alike.", photo: photos.dabl },
      { title: "Conference trips", text: "We take members to blockchain conferences across the country.", photo: photos.philly, list: conferences, label: "Conferences we've attended" },
    ] as { title: string; text: string; photo: Photo; list?: Partner[]; label?: string }[],
    story: "Crypto is still a big part of what we do. The new name covers the rest of finance too: payments, trading, and more.",
  },

  teamPage: {
    description: "The students who lead Boulder Fintech.",
    heading: "The people behind Boulder Fintech",
    execHeading: "Executive Team",
    committeesHeading: "Committees",
  },

  // Teams. TODO: add each team's lead and members (same shape as exec).
  teams: [
    { name: "Smart Contracts", description: "Write and study smart contracts.", members: [] },
    { name: "Research", description: "Research markets and protocols and present what you find.", members: [] },
    { name: "Marketing", description: "Run our social channels and promote events.", members: [] },
  ] as Team[],

  join: {
    description: "Any major, any year can join Boulder Fintech.",
    heading: "Any major. Any year.",
    whenHeading: "Where and when",
    loopHeading: "Stay in the loop",
    intro: "No finance, crypto, or coding experience needed. Come to a meeting and see.",
    when: "Wednesdays at 6 PM",
    where: "Koelbel", // add a room number when you have one
    formUrl: "https://t.me/cublockchain", // where the Join button goes. Empty falls back to emailing the club.
    formLabel: "Join on Telegram",
    community: [
      // TODO: add real links. Entries with an empty url are hidden.
      { name: "Telegram", url: "" },
      { name: "Discord", url: "" },
      { name: "Mailing list", url: "" },
    ],
  },
};
