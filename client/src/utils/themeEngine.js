const themes = [
  {
    keywords: [
      "rain",
      "sad",
      "lonely",
      "midnight",
      "cry",
      "empty",
    ],

    gradient:
      "from-blue-950 via-slate-900 to-black",

    image:
      "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=1200&auto=format&fit=crop",

    glow:
      "shadow-[0_0_40px_rgba(59,130,246,0.4)]",

    tags: ["#sad", "#rainy", "#midnight"],
  },

  {
    keywords: [
      "cyber",
      "neon",
      "energy",
      "party",
      "electric",
      "hyper",
    ],

    gradient:
      "from-fuchsia-900 via-purple-800 to-indigo-950",

    image:
      "https://images.unsplash.com/photo-1520034475321-cbe63696469a?q=80&w=1200&auto=format&fit=crop",

    glow:
      "shadow-[0_0_40px_rgba(217,70,239,0.5)]",

    tags: ["#neon", "#cyberpunk", "#energy"],
  },

  {
    keywords: [
      "peace",
      "calm",
      "sunrise",
      "soft",
      "warm",
      "gentle",
    ],

    gradient:
      "from-orange-400 via-pink-500 to-rose-500",

    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop",

    glow:
      "shadow-[0_0_40px_rgba(251,146,60,0.5)]",

    tags: ["#peaceful", "#warm", "#soft"],
  },

  {
    keywords: [
      "forest",
      "nature",
      "green",
      "earth",
      "mountain",
    ],

    gradient:
      "from-emerald-900 via-green-700 to-lime-900",

    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",

    glow:
      "shadow-[0_0_40px_rgba(34,197,94,0.4)]",

    tags: ["#nature", "#earth", "#forest"],
  },
  {
    keywords: [
      "cozy",
      "home",
      "blanket",
      "warmth",
      "journal",
      "comfort",
    ],

    gradient:
      "from-amber-900 via-orange-800 to-rose-900",

    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop",

    glow:
      "shadow-[0_0_40px_rgba(251,146,60,0.38)]",

    tags: ["#cozy", "#home", "#comfort"],
  },

  {
    keywords: [
      "moon",
      "night",
      "silence",
      "still",
      "alone",
      "quiet",
    ],

    gradient:
      "from-slate-950 via-indigo-950 to-blue-950",

    image:
      "https://images.unsplash.com/photo-1502134249126-9f3755a50d78?q=80&w=1200&auto=format&fit=crop",

    glow:
      "shadow-[0_0_40px_rgba(96,165,250,0.3)]",

    tags: ["#moonlight", "#silent", "#night"],
  },

  {
    keywords: [
      "dream",
      "lavender",
      "soft",
      "romantic",
      "floating",
      "haze",
    ],

    gradient:
      "from-violet-950 via-purple-800 to-pink-700",

    image:
      "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=1200&auto=format&fit=crop",

    glow:
      "shadow-[0_0_40px_rgba(168,85,247,0.42)]",

    tags: ["#dreamy", "#lavender", "#romantic"],
  },

  {
    keywords: [
      "city",
      "glass",
      "reflection",
      "urban",
      "night",
      "window",
    ],

    gradient:
      "from-slate-900 via-zinc-900 to-cyan-950",

    image:
      "https://images.unsplash.com/photo-1519501025264-65ba15a82390?q=80&w=1200&auto=format&fit=crop",

    glow:
      "shadow-[0_0_40px_rgba(34,211,238,0.3)]",

    tags: ["#urban", "#reflection", "#citylights"],
  },

  {
    keywords: [
      "nostalgia",
      "memory",
      "film",
      "past",
      "faded",
      "vintage",
    ],

    gradient:
      "from-stone-800 via-neutral-700 to-zinc-900",

    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200&auto=format&fit=crop",

    glow:
      "shadow-[0_0_40px_rgba(212,212,216,0.28)]",

    tags: ["#nostalgia", "#film", "#memory"],
  },

  {
    keywords: [
      "dramatic",
      "red",
      "heartbreak",
      "cinema",
      "longing",
      "theater",
    ],

    gradient:
      "from-red-950 via-rose-900 to-black",

    image:
      "https://images.unsplash.com/photo-1503095396549-807759245b35?q=80&w=1200&auto=format&fit=crop",

    glow:
      "shadow-[0_0_40px_rgba(244,63,94,0.4)]",

    tags: ["#dramatic", "#heartache", "#cinematic"],
  },

  {
    keywords: [
      "fog",
      "forest",
      "enchanted",
      "mystery",
      "path",
      "twilight",
    ],

    gradient:
      "from-green-950 via-emerald-900 to-teal-900",

    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=1200&auto=format&fit=crop",

    glow:
      "shadow-[0_0_40px_rgba(16,185,129,0.32)]",

    tags: ["#foggy", "#mystic", "#forest"],
  },

  {
    keywords: [
      "afterglow",
      "healing",
      "sunrise",
      "hope",
      "breathe",
      "light",
    ],

    gradient:
      "from-sky-900 via-orange-400 to-amber-200",

    image:
      "https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=1200&auto=format&fit=crop",

    glow:
      "shadow-[0_0_40px_rgba(253,224,71,0.34)]",

    tags: ["#healing", "#sunrise", "#hope"],
  },

  {
    keywords: [
      "pink",
      "neon",
      "heartbreak",
      "late-night",
      "echo",
      "static",
    ],

    gradient:
      "from-pink-950 via-rose-900 to-purple-950",

    image:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?q=80&w=1200&auto=format&fit=crop",

    glow:
      "shadow-[0_0_40px_rgba(244,114,182,0.4)]",

    tags: ["#pinkhaze", "#latenight", "#heartbreak"],
  },

  {
    keywords: [
      "street",
      "rainy",
      "motion",
      "blur",
      "wet",
      "nightdrive",
    ],

    gradient:
      "from-slate-950 via-sky-900 to-zinc-950",

    image:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=1200&auto=format&fit=crop",

    glow:
      "shadow-[0_0_40px_rgba(56,189,248,0.34)]",

    tags: ["#street", "#rain", "#motion"],
  },

  {
    keywords: [
      "art",
      "flowers",
      "vivid",
      "surreal",
      "bloom",
      "alive",
    ],

    gradient:
      "from-purple-900 via-fuchsia-700 to-pink-500",

    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=1200&auto=format&fit=crop",

    glow:
      "shadow-[0_0_40px_rgba(236,72,153,0.42)]",

    tags: ["#artistic", "#bloom", "#surreal"],
  },

  {
    keywords: [
      "room",
      "bedroom",
      "lamp",
      "soft-light",
      "rest",
      "night",
    ],

    gradient:
      "from-stone-900 via-amber-900 to-orange-950",

    image:
      "https://images.unsplash.com/photo-1484101403633-562f891dc89a?q=80&w=1200&auto=format&fit=crop",

    glow:
      "shadow-[0_0_40px_rgba(245,158,11,0.3)]",

    tags: ["#room", "#softlight", "#rest"],
  },
  
];

export const generateTheme = (text) => {

  const lower = text.toLowerCase();

  const fallbackTheme = {
    gradient:
      "from-[#0f172a] via-[#312e81] to-[#581c87]",

    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop",

    glow:
      "shadow-[0_0_40px_rgba(168,85,247,0.4)]",

    tags: ["#emotion", "#vibe", "#journal"],
  };

  let matchedTheme = fallbackTheme;

  let highestScore = 0;

  themes.forEach((theme) => {

    let score = 0;

    theme.keywords.forEach((keyword) => {

      if (lower.includes(keyword)) {
        score++;
      }

    });

    if (score > highestScore) {
      highestScore = score;
      matchedTheme = theme;
    }

  });

  return matchedTheme;
};