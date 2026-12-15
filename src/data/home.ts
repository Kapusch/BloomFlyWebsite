import type { Locale } from "./site";

// Home page copy. Facts follow the app (2.3+): « Ton moment », Parcours (7 days, Premium),
// free selection + Premium, 7-day trial for eligible new subscribers only. No prices,
// ratings, user counts or health claims.

export type MascotKey = "breaths" | "acupressures" | "mantras" | "mudras" | "journal" | "rituals" | "journeys" | "sounds";
export type NeedKey = "calm" | "stress-anxiety" | "sleep" | "energy" | "focus" | "letting-go";

// Free in the app catalog (checked against the LOCAL catalog export of 15 Dec 2026;
// re-check against PROD before each release of the site).
const freePractices: Record<Locale, [MascotKey, string, string][]> = {
  fr: [
    ["breaths", "Respiration", "Cohérence cardiaque"],
    ["acupressures", "Acupression", "Yin Tang"],
    ["mantras", "Mantras", "Retrouver mon élan"],
    ["mudras", "Mudra", "Kalesvara mudra"],
    ["rituals", "Rituel express", "Calmer un pic de stress"],
    ["breaths", "Respiration", "Respiration 4-6"],
    ["mudras", "Mudra", "Hridaya mudra"],
    ["acupressures", "Acupression", "He Gu"],
    ["mudras", "Mudra", "Prithvi mudra"],
  ],
  en: [
    ["breaths", "Breathing", "Heart coherence"],
    ["acupressures", "Acupressure", "Yin Tang"],
    ["mantras", "Mantras", "Find my momentum"],
    ["mudras", "Mudra", "Kalesvara mudra"],
    ["rituals", "Express ritual", "Calm a sudden stress wave"],
    ["breaths", "Breathing", "4-6 breathing"],
    ["mudras", "Mudra", "Hridaya mudra"],
    ["acupressures", "Acupressure", "He Gu"],
    ["mudras", "Mudra", "Prithvi mudra"],
  ],
};

export const homeCopy = {
  fr: {
    meta: {
      title: "Bloom & Fly · Un moment pour toi, quand tu en as besoin",
      description:
        "Respirations guidées, acupression, mantras, mudras, journal, rituels express et parcours : des pratiques courtes pour souffler, te recentrer ou vider ta tête. Sur iPhone et Android.",
    },
    hero: {
      eyebrow: "L’app de bien-être pour iPhone et Android",
      title: "Un moment pour toi, quand tu en as besoin.",
      lede: "Respirations guidées, acupression, mantras, mudras, journal, rituels express et parcours : des pratiques courtes pour souffler, te recentrer ou vider ta tête, à ton rythme.",
      ledeShort: "Respirations, acupression, mantras, journal… des pratiques courtes pour souffler ou vider ta tête, à ton rythme.",
      free: "Gratuite à télécharger, avec une sélection de pratiques offertes.",
      phoneAlt:
        "Accueil de l’app : le mantra du jour, puis « Ton moment », où l’on indique comment on se sent, ce qu’on aimerait et le temps dont on dispose (3, 5 ou 10 minutes).",
      ribbonLabel: "Offertes dans l’app",
      ribbon: freePractices.fr,
    },
    needs: {
      eyebrow: "Pour commencer",
      title: "Pars de ton besoin",
      lede: "Dis à l’app comment tu te sens et ce dont tu as envie : « Ton moment » te compose une courte séance, adaptée au temps que tu as.",
      stepsLabel: "Comment fonctionne Ton moment",
      steps: ["Je me sens…", "J’aimerais…", "J’ai 3, 5 ou 10 min"],
      chipsLabel: "Quelques besoins proposés dans l’app",
      chips: [
        ["calm", "Me détendre"],
        ["stress-anxiety", "Apaiser mon stress"],
        ["sleep", "Me préparer à dormir"],
        ["energy", "Retrouver de l’énergie"],
        ["focus", "Mieux me concentrer"],
        ["letting-go", "Lâcher prise"],
      ] as [NeedKey, string][],
      cardAlt:
        "« Ton moment » composé pour « Stressé·e → Plus apaisé·e » en 5 minutes : le Kalesvara mudra (2 min) puis le mantra « Apaiser le stress » (3 min), avec l’ambiance « Vagues calmes ».",
    },
    practices: {
      eyebrow: "Explorer",
      title: "Ce que tu trouves dans l’app",
      lede: "Des pratiques courtes et guidées. Une sélection est offerte, Premium débloque le reste.",
      premium: "Premium",
      more: "Tout découvrir",
      items: [
        ["breaths", "#CDEFF5", "#E6F4FD", "Respirations guidées", "Un cercle qui guide ton souffle, à ton rythme.", false],
        ["acupressures", "#C6EDE3", "#E7F7F2", "Acupression", "Des points à presser du bout des doigts.", false],
        ["mantras", "#F9D3DE", "#F3E3F6", "Mantras et affirmations", "Des phrases à te répéter, ou à écrire toi-même.", false],
        ["mudras", "#FFE0CB", "#FFF1E7", "Mudras", "Des positions des mains, le temps de quelques respirations.", false],
        ["journal", "#FCE0EA", "#FFF0E6", "Journal", "Quelques lignes pour poser ta journée ou vider ta tête.", false],
        ["rituals", "#FFD9BA", "#FCE6EF", "Rituels express", "Environ 3 minutes qui enchaînent plusieurs pratiques.", false],
        ["journeys", "#D6DCF7", "#E5F1FD", "Parcours", "7 jours sur un besoin précis, une courte pratique par jour.", true],
        ["sounds", "#E0E5FB", "#FCE2EA", "Ambiances sonores", "Des sons pour accompagner ta pratique.", false],
      ] as [MascotKey, string, string, string, string, boolean][],
    },
    day: {
      eyebrow: "Du matin au soir",
      title: "Une journée avec Bloom & Fly",
      lede: "Quelques minutes suffisent, au moment qui te convient.",
      moments: [
        ["Matin", "Pose ton intention du jour", "Une question, quelques mots dans ton journal, ou un rituel express d’environ 3 minutes."],
        ["Pause", "Quelques respirations entre deux rendez-vous", "Une respiration carrée ou un point d’acupression, le temps d’une pause."],
        ["Soir", "Vide ta tête avant de dormir", "Écris ce qui te reste en tête, puis laisse place à une ambiance sonore."],
      ],
    },
    rhythm: {
      eyebrow: "Personnalisation",
      title: "À ton rythme",
      lede: "L’app s’adapte au temps que tu as et à ce qui te fait du bien.",
      features: [
        ["clock", "Choisis ta durée, de 1 à 60 min, sur certaines pratiques."],
        ["pen", "Crée tes propres respirations et affirmations."],
        ["heart", "Retrouve tes favoris dans « Mon espace »."],
        ["flame", "Suis ta série de jours de pratique."],
        ["bell", "Programme des rappels."],
      ],
      frontAlt: "Écran « Créer une respiration » : partir d’un modèle (cohérence, carrée, 4-6), puis régler inspire, rétention et expire.",
      backAlt: "« Mon espace » : les favoris rangés par type de pratique.",
    },
    pricing: {
      title: "Gratuit ou Premium",
      free: "Gratuit",
      freeText: "Télécharge l’app et profite d’une sélection de pratiques, sans abonnement.",
      freeList: ["Sur iPhone et Android", "En français et en anglais"],
      premium: "Premium",
      premiumText: "Débloque toute l’expérience, parcours compris. Formule mensuelle ou annuelle, résiliable depuis les réglages de ton store.",
      premiumList: ["Essai gratuit de 7 jours pour les nouveaux abonnés éligibles"],
      note: "Prix affichés dans l’App Store et Google Play.",
    },
    founders: {
      eyebrow: "Notre histoire",
      title: "Qui est derrière Bloom & Fly",
      text: "Bloom & Fly est née de l’envie de Pauline et Jean-Emmanuel de rendre les pratiques de bien-être plus accessibles et plus faciles à intégrer au quotidien.",
      photoAlt: "Pauline et Jean-Emmanuel, dans un jardin.",
      more: "Lire notre histoire",
    },
    faq: {
      title: "Questions fréquentes",
      items: [
        ["L’app est-elle gratuite ?", "Le téléchargement est gratuit. Une sélection de pratiques est accessible gratuitement ; Premium débloque toute l’expérience, en formule mensuelle ou annuelle. Les nouveaux abonnés éligibles profitent d’un essai gratuit de 7 jours."],
        ["Sur quels téléphones ?", "iPhone (iOS 15 ou plus) et Android 8 ou plus."],
        ["En quelles langues ?", "Français et anglais."],
        ["Remplace-t-elle un avis médical ?", "Non. Bloom & Fly est une application consacrée au bien-être et au développement personnel, et n’est pas un service médical. Ses contenus ne remplacent pas la consultation, les conseils ou le suivi d’un professionnel de santé."],
        ["Comment supprimer mon compte ?", "Tout est expliqué sur la page {accountDeletion}."],
      ],
      accountDeletionLabel: "Suppression de compte",
    },
    night: {
      title: "Ton moment t’attend",
      sub: "Télécharge l’app gratuitement sur iPhone ou Android.",
      qrAlt: "QR code de téléchargement de l’app",
      qrText: ["Scanne avec", "ton téléphone"],
    },
  },
  en: {
    meta: {
      title: "Bloom & Fly · A moment for you, whenever you need it",
      description:
        "Guided breathing, acupressure, mantras, mudras, journaling, express rituals and programs: short practices to breathe, refocus or clear your mind. On iPhone and Android.",
    },
    hero: {
      eyebrow: "The wellbeing app for iPhone and Android",
      title: "A moment for you, whenever you need it.",
      lede: "Guided breathing, acupressure, mantras, mudras, journaling, express rituals and programs: short practices to breathe, refocus or clear your mind, at your own pace.",
      ledeShort: "Breathing, acupressure, mantras, journaling… short practices to breathe or clear your mind, at your own pace.",
      free: "Free to download, with a selection of practices included.",
      phoneAlt: "The Breathing page of the app: create your own breathing exercise, then guided breathing such as 4-6 breathing and heart coherence.",
      ribbonLabel: "Free in the app",
      ribbon: freePractices.en,
    },
    needs: {
      eyebrow: "Getting started",
      title: "Start from what you need",
      lede: "Tell the app how you feel and what you would like: “Your moment” puts together a short session that fits the time you have.",
      stepsLabel: "How Your moment works",
      steps: ["I feel…", "I’d like…", "I have 3, 5 or 10 min"],
      chipsLabel: "Some of the needs offered in the app",
      chips: [
        ["calm", "Relax"],
        ["stress-anxiety", "Soothe my stress"],
        ["sleep", "Prepare for sleep"],
        ["energy", "Regain energy"],
        ["focus", "Focus better"],
        ["letting-go", "Let go"],
      ] as [NeedKey, string][],
      cardAlt: "“Explore by need” in the app: stress & anxiety, sleep, focus, calm, energy and emotional balance.",
    },
    practices: {
      eyebrow: "Explore",
      title: "What you’ll find in the app",
      lede: "Short, guided practices. A selection is free; Premium unlocks the rest.",
      premium: "Premium",
      more: "Discover everything",
      items: [
        ["breaths", "#CDEFF5", "#E6F4FD", "Guided breathing", "A circle that guides your breath, at your pace.", false],
        ["acupressures", "#C6EDE3", "#E7F7F2", "Acupressure", "Points to press with your fingertips.", false],
        ["mantras", "#F9D3DE", "#F3E3F6", "Mantras and affirmations", "Phrases to repeat to yourself, or to write your own.", false],
        ["mudras", "#FFE0CB", "#FFF1E7", "Mudras", "Hand positions, held for a few breaths.", false],
        ["journal", "#FCE0EA", "#FFF0E6", "Journal", "A few lines to set your day or clear your mind.", false],
        ["rituals", "#FFD9BA", "#FCE6EF", "Express rituals", "About 3 minutes that string several practices together.", false],
        ["journeys", "#D6DCF7", "#E5F1FD", "Programs", "7 days on a specific need, one short practice a day.", true],
        ["sounds", "#E0E5FB", "#FCE2EA", "Soundscapes", "Sounds to accompany your practice.", false],
      ] as [MascotKey, string, string, string, string, boolean][],
    },
    day: {
      eyebrow: "From morning to night",
      title: "A day with Bloom & Fly",
      lede: "A few minutes are enough, whenever suits you.",
      moments: [
        ["Morning", "Set your intention for the day", "A question, a few words in your journal, or an express ritual of about 3 minutes."],
        ["Break", "A few breaths between two meetings", "Box breathing or an acupressure point, for the length of a break."],
        ["Evening", "Clear your mind before sleep", "Write down what’s still on your mind, then let a soundscape take over."],
      ],
    },
    rhythm: {
      eyebrow: "Personalization",
      title: "At your own pace",
      lede: "The app adapts to the time you have and to what does you good.",
      features: [
        ["clock", "Choose your duration, from 1 to 60 min, on some practices."],
        ["pen", "Create your own breathing exercises and affirmations."],
        ["heart", "Keep your favorites in “My space”."],
        ["flame", "Follow your streak of practice days."],
        ["bell", "Set reminders."],
      ],
      frontAlt: "“Create an affirmation” screen, with suggestions such as “I am…”, “I allow myself…” and “I choose…”.",
      backAlt: "Profile screen: the current streak and a calendar of practice days.",
    },
    pricing: {
      title: "Free or Premium",
      free: "Free",
      freeText: "Download the app and enjoy a selection of practices, with no subscription.",
      freeList: ["On iPhone and Android", "In English and French"],
      premium: "Premium",
      premiumText: "Unlock the full experience, programs included. Monthly or yearly plan, cancel anytime from your store settings.",
      premiumList: ["7-day free trial for eligible new subscribers"],
      note: "Prices shown in the App Store and Google Play.",
    },
    founders: {
      eyebrow: "Our story",
      title: "Who is behind Bloom & Fly",
      text: "Bloom & Fly was born from Pauline and Jean-Emmanuel’s wish to make wellness practices more accessible and easier to fit into everyday life.",
      photoAlt: "Pauline and Jean-Emmanuel, in a garden.",
      more: "Read our story",
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        ["Is the app free?", "The download is free. A selection of practices is available for free; Premium unlocks the full experience, with a monthly or yearly plan. Eligible new subscribers get a 7-day free trial."],
        ["Which phones?", "iPhone (iOS 15 or later) and Android 8 or later."],
        ["Which languages?", "English and French."],
        ["Does it replace medical advice?", "No. Bloom & Fly is an app dedicated to wellbeing and personal development, and is not a medical service. Its content does not replace the consultation, advice or follow-up of a healthcare professional."],
        ["How do I delete my account?", "Everything is explained on the {accountDeletion} page."],
      ],
      accountDeletionLabel: "Account deletion",
    },
    night: {
      title: "Your moment is waiting",
      sub: "Download the app for free on iPhone or Android.",
      qrAlt: "QR code to download the app",
      qrText: ["Scan with", "your phone"],
    },
  },
} as const;
