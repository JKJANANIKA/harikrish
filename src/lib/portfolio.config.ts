/**
 * Personalize the portfolio by editing this single file.
 * All routes, the frame, and meta tags read from these values.
 */

export const PORTFOLIO = {
  name: {
    first: "Hari",
    last: "Krishna",
    full: "Harikrishna",
    display: "Hari" + "Krishna".replace(/^/, "\n"), // visual split used in the hero
  },

  role: {
    title: "Graphic Designer",
    subtitle: "& Video Editor",
    short: "Graphic Designer & Video Editor",
  },

  location: {
    city: "Tiruppur",
    country: "IN",
    postcode: "641602",
    full: "Tiruppur, IN - 641602",
    short: "Tiruppur, IN",
  },

  contact: {
    email: "siddarthsidhu352@gmail.com",
    phone: "+91 96776 14330",
    whatsapp: "+919677614330",
  },

  social: {
    // Add links here and the footer/contact will render them.
    // Leave empty strings to hide a link.
    behance: "",
    dribbble: "",
    instagram: "",
    linkedin: "https://www.linkedin.com/in/hari-krishna-077132308",
    twitter: "",
  },

  meta: {
    siteTitle: "Harikrishna - Graphic Designer & Video Editor",
    description:
      "Portfolio of Harikrishna - graphic designer and video editor with 5+ years of experience in brand, social, and motion.",
    ogImage:
      "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/eb174df7-f4d1-4523-8448-aad283dac9c0/id-preview-0c90474d--03df0e01-3e8b-4bac-a4c0-7b9f5ba68595.lovable.app-1778655688248.png",
  },

  hero: {
    tagline: "PORTFOLIO - 2026 / VOL. 01",
    intro:
      "5+ years crafting visual systems for brands - bridging design strategy, motion, and digital storytelling across campaigns that move.",
    disciplines: "GRAPHIC DESIGN · MOTION · BRAND IDENTITY",
    stats: [
      ["05+", "YEARS"],
      ["30+", "PROJECTS"],
      ["02", "AWARDS"],
      ["∞", "ITERATIONS"],
    ],
  },

  about: {
    headline: "About me",
    bio: "Creative graphic designer and video editor with {years} producing visual content for digital marketing and brand communication - fluent in Adobe Creative Suite, motion editing, and visual storytelling for fast-paced teams.",
    years: "5+ years",
    imageAlt: "Harikrishna portrait",
  },

  experience: [
    {
      company: "Wepix Digital Media",
      role: "Graphic Designer / Video Editor",
      range: "2023 - 2026",
      bullets: [
        "Designed website banners, logos, and digital marketing creatives reinforcing brand identity across web and online campaigns.",
        "Created social media creatives and video content for multiple brands - optimizing for Instagram, Facebook, and other channels.",
        "Produced and edited promotional videos and ad creatives used across paid social and digital marketing initiatives.",
        "Collaborated with the marketing team on visual assets for social and Google Ads, contributing to brand awareness and engagement.",
      ],
    },
    {
      company: "Spictex",
      role: "Graphic Designer",
      range: "2021 - 2023",
      bullets: [
        "Conceptualized branding materials - logos, brochures, social assets - using Photoshop, Illustrator, and CorelDraw.",
        "Collaborated cross-functionally on client-focused designs, increasing customer acquisition by ~15%.",
        "Led presentations and design reviews aligning creative strategy with marketing and business goals.",
        "Applied user-centered principles and responsive layouts that supported company growth and retention.",
      ],
    },
  ],

  skills: {
    technical: ["Photoshop", "Illustrator", "CorelDraw", "Premiere Pro", "CapCut", "Adobe XD", "Figma", "Canva"],
    soft: ["Collaboration", "Creativity", "Empathy", "Flexibility"],
  },

  education: {
    school: "Dr. N.G.P. Arts and Science College",
    degree: "B.Com - Banking and Insurance",
    range: "2016 - 2019",
  },

  awards: [
    { title: "Employee of the Year", source: "WEPIX DIGITAL MEDIA" },
    { title: "Best Graphic Designer & Video Editor", source: "WEPIX DIGITAL MEDIA" },
  ],
} as const;

export const CONTACT_LINKS = [
  {
    label: "EMAIL",
    href: `mailto:${PORTFOLIO.contact.email}`,
    value: PORTFOLIO.contact.email,
    icon: "Mail" as const,
  },
  {
    label: "PHONE",
    href: `tel:${PORTFOLIO.contact.phone.replace(/\s/g, "")}`,
    value: PORTFOLIO.contact.phone,
    icon: "Phone" as const,
  },
  {
    label: "WHATSAPP",
    href: `https://wa.me/${PORTFOLIO.contact.whatsapp}`,
    value: PORTFOLIO.contact.phone,
    icon: "MessageCircle" as const,
  },
  {
    label: "LINKEDIN",
    href: PORTFOLIO.social.linkedin,
    value: "linkedin.com/in/hari-krishna-077132308",
    icon: "Linkedin" as const,
  },
  {
    label: "LOCATION",
    href: null,
    value: PORTFOLIO.location.full,
    icon: "MapPin" as const,
  },
] as const;
