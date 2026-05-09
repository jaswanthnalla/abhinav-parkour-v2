export type ProgramSlug = "gymnastics" | "parkour" | "calisthenics" | "boxing" | "strength-training";

export type ProgramGalleryImage = {
  src: string;
  alt: string;
};

export type Program = {
  slug: ProgramSlug;
  title: string;
  tagline: string;
  summary: string;
  heroImage: ProgramGalleryImage;
  gallery: ProgramGalleryImage[];
  highlights: string[];
  includes: string[];
  suitableFor: string[];
};

const premium = {
  heroMovement: { src: "/images/hero-bg.webp", alt: "Premium training environment" },
  heroPower: { src: "/images/hero-bg.png", alt: "Premium training session" },
  gallery1: { src: "/images/trainer.jpeg", alt: "Coach-led training" },
  gallery2: { src: "/images/hero-image.png", alt: "Athlete training" },
};

export const programs: Program[] = [
  {
    slug: "gymnastics",
    title: "Gymnastics",
    tagline: "Build control, flexibility, and fearless body awareness.",
    summary:
      "Progressive gymnastics fundamentals for strength, mobility, and clean movement patterns.",
    heroImage: premium.heroMovement,
    gallery: [
      premium.gallery1,
    ],
    highlights: [
      "Technique-first progressions",
      "Core strength and stability",
      "Mobility, balance, and coordination",
    ],
    includes: [
      "Warm-ups and joint prep",
      "Skill drills + strength blocks",
      "Mobility and cool-down",
    ],
    suitableFor: ["Beginners to advanced", "Adults and teens", "Athletes building foundations"],
  },
  {
    slug: "parkour",
    title: "Parkour",
    tagline: "Move efficiently. Land safely. Build real-world agility.",
    summary:
      "Learn safe landings, vaults, precisions, and flow with structured coaching and progressions.",
    heroImage: premium.heroMovement,
    gallery: [
      premium.gallery2,
    ],
    highlights: ["Landing mechanics", "Vault progressions", "Flow building and creativity"],
    includes: ["Warm-up + impact prep", "Technique drills", "Progressive challenges"],
    suitableFor: ["Beginners", "Intermediate athletes", "Anyone who wants agility"],
  },
  {
    slug: "calisthenics",
    title: "Calisthenics",
    tagline: "Master your bodyweight—strength, stamina, and skill.",
    summary:
      "Build functional strength with bodyweight skills, smart progressions, and clean form.",
    heroImage: premium.heroMovement,
    gallery: [
      premium.gallery1,
    ],
    highlights: ["Pull-ups, dips, push strength", "Core control", "Skill progressions"],
    includes: ["Strength progressions", "Accessory work", "Mobility and recovery"],
    suitableFor: ["All levels", "Strength-building goals", "Skill-focused training"],
  },
  {
    slug: "boxing",
    title: "Boxing",
    tagline: "Confidence, conditioning, and clean striking technique.",
    summary:
      "Learn footwork, combinations, and conditioning with structured, coach-led sessions.",
    heroImage: premium.heroPower,
    gallery: [
      premium.gallery2,
    ],
    highlights: ["Footwork and stance", "Combinations and defense", "Conditioning"],
    includes: ["Technique + pads", "Intervals and conditioning", "Skill progressions"],
    suitableFor: ["Beginners welcome", "Fitness + confidence", "Skill-based cardio"],
  },
  {
    slug: "strength-training",
    title: "Strength Training",
    tagline: "Get stronger with smart programming and great technique.",
    summary:
      "Build full-body strength and resilience with coach-supervised training and progression.",
    heroImage: premium.heroPower,
    gallery: [
      premium.gallery1,
    ],
    highlights: ["Foundational strength", "Injury prevention", "Progressive overload"],
    includes: ["Warm-up and activation", "Strength blocks", "Accessory + mobility"],
    suitableFor: ["All levels", "Athletic performance", "General fitness"],
  },
];

export function getProgramBySlug(slug: string | undefined): Program | undefined {
  if (!slug) return undefined;
  return programs.find((p) => p.slug === slug);
}

export function getPrevNext(slug: ProgramSlug) {
  const index = programs.findIndex((p) => p.slug === slug);
  const safeIndex = Math.max(0, index);
  const prev = programs[(safeIndex - 1 + programs.length) % programs.length];
  const next = programs[(safeIndex + 1) % programs.length];
  return { prev, next };
}
