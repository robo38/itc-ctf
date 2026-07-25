export const brand = {
  logo: "/images/brand/itc-logo.webp",
  mark: "/images/brand/itc-mark-small.webp",
  markLarge: "/images/brand/itc-mark.webp",
  tag: "classified dossier",
};

export const navLinks = [
  { id: "top", label: "classified dossier" },
  { id: "case-file", label: "case file" },
  { id: "mission-brief", label: "mission brief" },
  { id: "timeline", label: "timeline" },
  { id: "location", label: "location" },
  { id: "recruitment", label: "recruitment" },
  { id: "allies", label: "allies" },
];

export const sectionIds = navLinks.map((link) => link.id);

export const hero = {
  badge: "TOP SECRET",
  title: ["the missing", "trophy"],
  operation: "Operation FLAGS",
  lines: ["an ecrypted city.", "hundreds of hidden flags ."],
  closing: "only one team leaves with ",
  closingAccent: "the trophy",
  primaryCta: { label: "ACCEPT MISSION", href: "#recruitment" },
  secondaryCta: { label: "READ CASE FILE", href: "#case-file" },
  meta: [
    { icon: "/images/hero/icon-time.svg", text: "30-31-01 /july-august/2026" },
    {
      icon: "/images/hero/icon-pin.svg",
      text: "Hostel - Bongamh Jilali neighborhood -blida-algeria",
    },
  ],
};

export const countdown = {
  title: "mission started",
  target: "2026-07-29T00:00:00+01:00",
  units: [
    { key: "days", label: "Days" },
    { key: "hours", label: "hours" },
    { key: "minutes", label: "minutes" },
    { key: "seconds", label: "seconds" },
  ] as const,
};

export const caseFile = {
  title: "case file",
  returnLabel: "return",
  continueLabel: "continue",
  finalLabel: "ACCEPT MISSION",
  entries: [
    {
      id: "FILE_001_THEFT.LOG",
      year: "1966",
      headline: "The trophy vanishes without a trace.",
      body: "The Jules Rimet Trophy vanishes without a trace. No alarms triggered, no witnesses found, no ransom demanded — only silence in the vault where the trophy once stood.",
      image: "/images/case-file/case-01.webp",
    },
    {
      id: "FILE_002_SILENCE.ARC",
      year: "1966 – 2026",
      headline: "Sixty Years of Silence",
      body: "Six decades of dead ends. Every lead investigators chased led back to the same unnamed, abandoned town a place that sealed itself off from the world and was never searched.",
      image: "/images/case-file/case-02.webp",
    },
    {
      id: "FILE_003_SIGNAL.TRC",
      year: "PRESENT DAY",
      headline: "A Signal Returns",
      body: "Satellite scans detect unexplained activity inside the ghost town. Security terminals once thought dead are still transmitting. Something — or someone — has been maintaining the system for years.",
      image: "/images/case-file/case-03.webp",
    },
    {
      id: "FILE_004_STADIUM.IMG",
      year: "RECON PHASE",
      headline: "THE FLAGS",
      body: 'Field agents confirm the syndicate left behind an elaborate defense grid — encrypted checkpoints scattered through the town, nicknamed "The Flags" by the original investigators.',
      image: "/images/case-file/case-04.webp",
    },
    {
      id: "FILE_005_ENTRY.KEY",
      year: "now",
      headline: "THE RECRUITMENT",
      body: "Command authorizes a full field operation. The gates are open. Recruits are needed to breach the town, capture the Flags, and reach the vault before rival crews do.",
      image: "/images/case-file/case-05.webp",
    },
  ],
};

export const briefing = {
  title: "Mission Briefing",
  spotlight: "/images/briefing/briefing-spotlight.svg",
  entries: [
    {
      step: "01",
      heading: "Mission objectives",
      body: "Infiltrate the town.\nBreach every defense system protecting the Flags.\nThe crew that captures the most Flags by the end of the operation will uncover the secret location of the vault ...\nand with it, the lost Jules Rimet Trophy.",
      photo: "/images/briefing/brief-01.webp",
    },
    {
      step: "02",
      heading: "Competition rules",
      body: "The main CTF track never fully pauses with one exception  (see Challenge 5). Teams must manage their members carefully: while some stay locked on the main track to hold ground on the scoreboard, others may break off to engage in parallel special challenges. Pressure never lets up for the full duration of the operation.",
      photo: "/images/briefing/brief-02.webp",
    },
    {
      step: "03",
      heading: "What is a Flag",
      body: "Flags are encrypted clues, puzzles, and cryptographic codes hidden throughout the town by the syndicate designed as a security system to protect the vault. Every Flag is guarded behind a system that must be hacked and breached before it can be claimed.",
      photo: "/images/briefing/brief-03.webp",
    },
    {
      step: "04",
      heading: "Scoring system",
      body: "Every Flag captured earns your crew points on the main scoreboard. Progress is tracked continuously throughout the operation — every breach counts, every second matters.",
      photo: "/images/briefing/brief-04.webp",
    },
    {
      step: "05",
      heading: "COINS",
      body: "Coins are the currency of the special challenges. Each team starts the operation with a fixed balance. Coins are staked, won, and lost during 1v1v1 confrontations\nmanage them wisely, they can run out.",
      photo: "/images/briefing/brief-05.webp",
    },
    {
      step: "06",
      heading: "Special challenges",
      body: "Direct 1v1v1 confrontations between rival crews, running in parallel to the main CTF track. These require dedicated agents willing to step away from the main mission to compete head-to-head for coins and standing.",
      photo: "/images/briefing/brief-06.webp",
    },
    {
      step: "07",
      heading: "Tournament",
      body: "The main operation pauses for this the highlight of the event. Teams select their preferred games from a shortlist presented by Command. The most requested games are chosen, and an elimination bracket is revealed: Round of 16, Quarterfinals, Semifinals, Final. Single elimination. One champion is crowned and earns the points allocated to this stage.",
      photo: "/images/briefing/brief-07.webp",
    },
    {
      step: "08",
      heading: "Bankruptcy mechanic",
      body: "The highest risk rule in the system. Before each special challenge, Command announces a fixed entry cost every team in that round must stake it. The winner takes the full pot. Any team whose coin balance reaches zero is permanently eliminated from all remaining special challenges though they may still fight on in the main CTF track. Every mistake carries a real cost.",
      photo: "/images/briefing/brief-08.webp",
    },
    {
      step: "09",
      heading: "Winning conditions",
      body: "Victory is earned two ways: capturing the most Flags to reveal the vault's location, and dominating the Tournament bracket to claim its points. The crew with the strongest combined standing walks away with the lost World Cup.",
      photo: "/images/briefing/brief-09.webp",
    },
  ],
};

export const venue = {
  name: "Hostel - Bongamh Jilali neighborhood",
  area: "Blida, Algeria",
  lat: 36.4858341,
  lng: 2.8155673,
  link: "https://maps.app.goo.gl/hpMbHMTnTatfUfqA9",
};

export const location = {
  title: "LOCATION",
  badge: "Operation Zone  - Coordinates Classified",
  address: "Hostel - Bongamh Jilali neighborhood , blida , Algeria",
  body: "Sixty years off the map. No satellite footage, no official records — until now. This blueprint was recovered from archived military surveys and cross-referenced with current recon. Every marker on this map represents a zone under active operation. Study it. Memorize it. Once inside, there's no printed copy to guide you.",
  photos: ["/images/location/location-photo-a.webp", "/images/location/location-photo-b.webp"],
  paper: "/images/location/location-paper.webp",
  pin: "/images/location/icon-location-big.svg",
  marker: "/images/location/pin-marker.svg",
  link: "/images/location/location-link.svg",
};

export const LOCATION_CANVAS = { width: 1495, height: 1115, top: 7543 };

export const allies = {
  title: "Allied Organizations",
  organizations: [
    { name: "Partner", tone: "sand", logo: "/images/allies/ally-1.webp" },
    { name: "Silver Sponsor", tone: "silver", logo: "/images/allies/ally-2.webp" },
    { name: "Tech Partner", tone: "signal", logo: "/images/allies/ally-3.webp" },
    { name: "Bronze Sponsor", tone: "sand", logo: "/images/allies/ally-4.webp" },
    { name: "Partner", tone: "sand", logo: "/images/allies/ally-5.webp" },
    { name: "Silver Sponsor", tone: "silver", logo: "/images/allies/ally-6.webp" },
    { name: "Silver Sponsor", tone: "silver", logo: "/images/allies/ally-7.webp" },
  ],
  card: "/images/allies/ally-card.webp",
};

export const recruitment = {
  title: "MISSION RECRUITMENT",
  headline: "YOUR CLEARANCE HAS BEEN APPROVED",
  subline: "The operation needs more hands on the ground",
  subline2: "We need 4 members in every team",
  body: "Every recruit who steps through the gate becomes part of Operation FLAGS. There's no going back to being a spectator — once you sign, you're on the ground, hunting Flags alongside every other crew in the town.",
  photo: "/images/recruitment/recruit-photo.webp",
  note: "",
  cta: { label: "Recruit Now", href: "https://tripetto.app/run/ET6K8T7G4F" },
};

export const footer = {
  about:
    "Operation FLAGS is organized by ITC Club, a student club from the University of Blida 1, dedicated to bringing hands-on cybersecurity experiences to the community.",
  followLabel: "follow us",
  unitsLabel: "allied field units",
  socials: [
    {
      name: "Email",
      icon: "/images/footer/icon-email.svg",
      href: "mailto:contact.itc.blida@gamil.com",
    },
    { name: "LinkedIn", icon: "/images/footer/icon-linkedin.svg", href: "https://tr.ee/of_jSHf3hW" },
    { name: "Discord", icon: "/images/footer/icon-discord.svg", href: "https://discord.gg/tbxcWsfgYR" },
    { name: "Instagram", icon: "/images/footer/icon-instagram.svg", href: "https://www.instagram.com/it_community/" },
  ],
  units: [null, null, null],
};

export const bootMessages = [
  "ACCESSING ARCHIVES...",
  "Decrypting Case Files...",
  "Verifying Security Clearance...",
  "Loading Intelligence...",
];
