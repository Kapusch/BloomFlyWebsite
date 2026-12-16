export const site = {
  baseUrl: "https://bloomandflyapp.com",
  appStoreUrl: "https://apps.apple.com/us/app/bloom-fly/id6759394532",
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.bloomyapps.bloomandfly",
  smartDownload: {
    fr: "https://go.bloomandflyapp.com/download/?lang=fr",
    en: "https://go.bloomandflyapp.com/download/?lang=en",
  },
  contactEmail: "contact@bloomandflyapp.com",
  socials: {
    fr: {
      instagram: "https://www.instagram.com/bloomandfly_app/",
      facebook: "https://www.facebook.com/bloomandflyapp",
      tiktok: "https://www.tiktok.com/@bloomandfly_app",
    },
    en: {
      instagram: "https://www.instagram.com/bloomandfly_en/",
      facebook: "https://www.facebook.com/bloomandflyappen",
      tiktok: "https://www.tiktok.com/@bloomandfly_en",
    },
  },
} as const;

export const routes = {
  fr: {
    home: "/",
    discover: "/discover-bloom-and-fly/",
    about: "/about/",
    contact: "/contact/",
    accountDeletion: "/account-deletion/",
    legalNotices: "/legal-notices/",
    privacyPolicy: "/privacy-policy/",
    termsOfService: "/terms-of-service/",
    termsOfSale: "/terms-of-sale/",
  },
  en: {
    home: "/en/",
    discover: "/en/discover-bloom-and-fly/",
    about: "/en/about/",
    contact: "/en/contact/",
    accountDeletion: "/en/account-deletion/",
    legalNotices: "/en/legal-notices/",
    privacyPolicy: "/en/privacy-policy/",
    termsOfService: "/en/terms-of-service/",
    termsOfSale: "/en/terms-of-sale/",
  },
} as const;

export type Locale = "fr" | "en";

export const labels = {
  fr: {
    switchLabel: "English",
    switchLabelLong: "English version",
    homeLabel: "Bloom & Fly, accueil",
    mainNav: "Navigation principale",
    mobileNav: "Menu mobile",
    languageGroup: "Langue",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    nav: {
      home: "Accueil",
      discover: "Découvrir",
      about: "À propos",
      contact: "Contact",
    },
    cta: {
      primary: "Essayer gratuitement",
      download: "Télécharger",
      downloadApp: "Télécharger l’app",
      stores: "Télécharger sur les stores",
    },
    footerLegal: "Informations légales",
    follow: "Suivre Bloom & Fly",
  },
  en: {
    switchLabel: "Français",
    switchLabelLong: "Version française",
    homeLabel: "Bloom & Fly, home",
    mainNav: "Main navigation",
    mobileNav: "Mobile menu",
    languageGroup: "Language",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    nav: {
      home: "Home",
      discover: "Discover",
      about: "About",
      contact: "Contact",
    },
    cta: {
      primary: "Try for free",
      download: "Download",
      downloadApp: "Get the app",
      stores: "Download from the stores",
    },
    footerLegal: "Legal",
    follow: "Follow Bloom & Fly",
  },
} as const;

export const pageMeta = {
  fr: {
    home: {
      title: "Bloom & Fly · Un moment pour toi, quand tu en as besoin",
      description:
        "Respirations guidées, acupression, mantras, mudras, journal, rituels express et parcours : des pratiques courtes pour souffler, te recentrer ou vider ta tête. Sur iPhone et Android.",
      path: routes.fr.home,
      alternate: routes.en.home,
    },
    discover: {
      title: "Découvrir les pratiques Bloom & Fly",
      description:
        "Explore les respirations, l’acupression, les mantras, les mudras, le journal, les rituels express, les parcours et les ambiances sonores de l’application Bloom & Fly.",
      path: routes.fr.discover,
      alternate: routes.en.discover,
    },
    about: {
      title: "À propos de Bloom & Fly",
      description:
        "Découvre l’histoire de Bloom & Fly, l’application de bien-être créée pour rendre les pratiques guidées plus accessibles.",
      path: routes.fr.about,
      alternate: routes.en.about,
    },
    contact: {
      title: "Contact Bloom & Fly",
      description: "Contacte l’équipe Bloom & Fly pour une question, une demande presse, un partenariat ou un besoin de support.",
      path: routes.fr.contact,
      alternate: routes.en.contact,
    },
    accountDeletion: {
      title: "Supprimer un compte Bloom & Fly",
      description: "Découvre comment supprimer définitivement ton compte Bloom & Fly et les données qui lui sont associées.",
      path: routes.fr.accountDeletion,
      alternate: routes.en.accountDeletion,
    },
  },
  en: {
    home: {
      title: "Bloom & Fly · A moment for you, whenever you need it",
      description:
        "Guided breathing, acupressure, mantras, mudras, journaling, express rituals and programs: short practices to breathe, refocus or clear your mind. On iPhone and Android.",
      path: routes.en.home,
      alternate: routes.fr.home,
    },
    discover: {
      title: "Discover Bloom & Fly Practices",
      description:
        "Explore breathing, acupressure, mantras, mudras, journaling, express rituals, programs and soundscapes in the Bloom & Fly app.",
      path: routes.en.discover,
      alternate: routes.fr.discover,
    },
    about: {
      title: "About Bloom & Fly",
      description: "Discover the story behind Bloom & Fly, the wellbeing app designed to make guided practices easier to use.",
      path: routes.en.about,
      alternate: routes.fr.about,
    },
    contact: {
      title: "Contact Bloom & Fly",
      description: "Contact the Bloom & Fly team for support, partnerships, press, or general questions.",
      path: routes.en.contact,
      alternate: routes.fr.contact,
    },
    accountDeletion: {
      title: "Delete a Bloom & Fly Account",
      description: "Learn how to permanently delete your Bloom & Fly account and its associated data.",
      path: routes.en.accountDeletion,
      alternate: routes.fr.accountDeletion,
    },
  },
} as const;
