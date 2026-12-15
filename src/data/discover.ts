import type { Locale } from "./site";

// Discover page copy. The long practice texts come from the previous site and still wait
// for an editorial review (chakras, benefits); only the facts that changed in the app were
// updated: acupressure and the journal were added, guided journeys became programs.

export type DiscoverMascot =
  | "breaths"
  | "acupressures"
  | "mantras"
  | "mudras"
  | "journal"
  | "chakras"
  | "sounds"
  | "rituals"
  | "journeys";

export type DiscoverScreen = "breath" | "mudra" | "mantra" | "journal";

type Item = { mascot: DiscoverMascot; tint: [string, string]; title: string; text: string; premium?: boolean };

const tints: Record<DiscoverMascot, [string, string]> = {
  breaths: ["#CDEFF5", "#E6F4FD"],
  acupressures: ["#C6EDE3", "#E7F7F2"],
  mantras: ["#F9D3DE", "#F3E3F6"],
  mudras: ["#FFE0CB", "#FFF1E7"],
  journal: ["#FCE0EA", "#FFF0E6"],
  chakras: ["#E3DDF8", "#FDE7EF"],
  sounds: ["#E0E5FB", "#FCE2EA"],
  rituals: ["#FFD9BA", "#FCE6EF"],
  journeys: ["#D6DCF7", "#E5F1FD"],
};

const item = (mascot: DiscoverMascot, title: string, text: string, premium = false): Item => ({
  mascot,
  tint: tints[mascot],
  title,
  text,
  premium,
});

export const discoverCopy = {
  fr: {
    hero: {
      eyebrow: "Découvrir",
      title: "Découvrir Bloom & Fly",
      lines: [
        "Bloom & Fly t’invite à respirer, ralentir et te reconnecter à toi.",
        "À travers des pratiques simples et guidées, l’application t’accompagne vers un bien-être plus profond, jour après jour.",
      ],
    },
    practices: {
      eyebrow: "Pratiques",
      title: "Les pratiques au cœur de Bloom & Fly",
      lede: "Bloom & Fly réunit des pratiques complémentaires, chacune ayant son propre rôle dans ton bien-être. Découvre comment ces approches fonctionnent et se complètent pour t’accompagner au quotidien.",
      items: [
        item(
          "breaths",
          "Respirations",
          "Les respirations t’aident à apaiser ton mental, réduire le stress, retrouver ton équilibre intérieur et favoriser un meilleur sommeil. Dans Bloom & Fly, tu peux pratiquer des respirations guidées, ou créer ta propre respiration en choisissant ton rythme, ta durée et l’ambiance sonore qui t’apaise. Chaque pratique est accompagnée d’explications simples et d’animations visuelles.",
        ),
        item(
          "acupressures",
          "Acupression",
          "L’acupression consiste à presser doucement certains points du corps du bout des doigts. Dans Bloom & Fly, chaque point est montré sur une illustration, avec l’endroit où le trouver, la façon de le presser et le moment où le pratiquer.",
        ),
        item(
          "mantras",
          "Mantras & affirmations positives",
          "Les mots ont le pouvoir d’apaiser, de réconforter et de transformer ton état d’esprit. Répétés régulièrement, ils t’aident à renforcer la confiance, à alléger le mental et à cultiver une énergie plus stable et positive au quotidien. Dans Bloom & Fly, les mantras sont organisés par besoins ou associés aux chakras, afin de t’accompagner selon ton état du moment. Tu peux également créer tes propres mantras pour exprimer ce dont tu as le plus besoin.",
        ),
        item(
          "mudras",
          "Mudras",
          "Les mudras sont des gestes des mains qui invitent au calme, à la présence et à l’équilibre. Pratiqués avec attention, ils t’aident à relâcher les tensions, apaiser le mental et te recentrer. Dans Bloom & Fly, chaque mudra est présenté avec une explication claire, une illustration, ses bienfaits principaux et son lien avec les chakras, pour t’accompagner pas à pas.",
        ),
        item(
          "journal",
          "Journal",
          "Le journal t’invite à poser quelques lignes : ton intention du jour, tes gratitudes, tes victoires, ou simplement ce qui t’occupe l’esprit, pour vider ta tête. Tu retrouves ensuite tes écrits quand tu le souhaites.",
        ),
        item(
          "chakras",
          "Chakras",
          "Les chakras représentent la circulation de l’énergie dans le corps et influencent nos émotions, notre équilibre et notre vitalité. En explorant les sept chakras, tu découvriras leurs fonctions, leurs couleurs et les signes d’équilibre ou de déséquilibre. Tu apprendras à harmoniser chaque centre énergétique grâce aux mudras, mantras et pratiques associées.",
        ),
        item(
          "sounds",
          "Sons & ambiances",
          "Écoute des sons et ambiances conçus pour accompagner tes moments de bien-être. Laisse la musique adoucir ton esprit, t’envelopper pendant une pratique, ou simplement t’apaiser au fil de ta journée, pour te recentrer, t’endormir plus sereinement ou créer une bulle de calme, où que tu sois.",
        ),
      ],
    },
    guided: {
      eyebrow: "Séances guidées",
      title: "Rituels express et parcours",
      lede: "Des séances qui enchaînent plusieurs pratiques : quelques minutes pour faire une pause, ou sept jours pour avancer sur un besoin précis.",
      premium: "Premium",
      items: [
        item(
          "rituals",
          "Rituels express",
          "Offre-toi une pause de 3 minutes avec des pratiques guidées qui combinent plusieurs approches pour retrouver le calme, l’énergie ou préparer le sommeil. Idéal pour faire une pause, relâcher la pression ou retrouver un peu de sérénité au cœur de ta journée.",
        ),
        item(
          "journeys",
          "Parcours",
          "Pour aller plus loin : 7 jours d’accompagnement sur un besoin précis, avec une courte pratique guidée chaque jour. Les parcours sont inclus dans Premium.",
          true,
        ),
      ],
    },
    personal: {
      eyebrow: "Personnalisation",
      title: "Une application qui s’adapte à toi",
      text: "Bloom & Fly s’adapte à toi, à ton humeur et à ton temps disponible. Tu peux créer tes propres pratiques de respiration ou de mantra, ajouter tes favoris pour les retrouver facilement, et recevoir des rappels bienveillants pour garder ton élan. Tu peux aussi retrouver ton historique de pratiques et suivre ton activité au fil du temps.",
      screenAlt: "« Mon espace » : les favoris rangés par type de pratique.",
    },
    preview: {
      eyebrow: "Aperçu",
      title: "Les pratiques dans l’application",
      lede: "Explore les pratiques qui te font du bien, à ton rythme.",
      screens: [
        ["breath", "Respiration guidée", "Fiche de la respiration « Cohérence cardiaque » : durée de 5 minutes, ambiance sonore et bouton Commencer."],
        ["mudra", "Mudras", "Fiche du « Kalesvara mudra » : illustration des mains, durée de 2 minutes et bouton Commencer."],
        ["mantra", "Mantras", "Mantra « Je m’encourage avec bienveillance », de la série « Gagner en confiance »."],
        ["journal", "Journal", "Page Journal : « Écris pour toi », puis les pages Mon intention du jour et Mes gratitudes du jour."],
      ] as [DiscoverScreen, string, string][],
    },
    cta: { title: "Prêt·e à retrouver calme et joie au quotidien ?" },
  },
  en: {
    hero: {
      eyebrow: "Discover",
      title: "Discover Bloom & Fly",
      lines: [
        "Bloom & Fly invites you to breathe, slow down, and reconnect with yourself.",
        "Through simple, guided practices, the app supports you in cultivating deeper well-being, day after day.",
      ],
    },
    practices: {
      eyebrow: "Practices",
      title: "The practices at the heart of Bloom & Fly",
      lede: "Bloom & Fly brings together complementary practices, each playing its own role in your well-being. Discover how these approaches work and complement one another to support you in your daily life.",
      items: [
        item(
          "breaths",
          "Breathing practices",
          "Breathing exercises help you calm your mind, reduce stress, restore your inner balance, and support better sleep. In Bloom & Fly, you can follow guided breathing exercises or create your own by choosing your rhythm, duration, and the soundscape that helps you relax. Each practice is accompanied by clear explanations and visual animations.",
        ),
        item(
          "acupressures",
          "Acupressure",
          "Acupressure means gently pressing specific points on the body with your fingertips. In Bloom & Fly, each point is shown on an illustration, with where to find it, how to press it and when to practice.",
        ),
        item(
          "mantras",
          "Mantras & positive affirmations",
          "Words have the power to soothe, comfort, and transform your state of mind. When repeated regularly, they help strengthen confidence, lighten the mental load, and cultivate a more stable, positive energy in everyday life. In Bloom & Fly, mantras are organized by needs or associated with chakras, so they can support you according to how you’re feeling in the moment. You can also create your own mantras to express what you need most.",
        ),
        item(
          "mudras",
          "Mudras",
          "Mudras are hand gestures that invite calm, presence, and balance. Practiced mindfully, they help release tension, soothe the mind, and bring you back to center. In Bloom & Fly, each mudra is presented with a clear explanation, an illustration, its main benefits, and its connection to the chakras, to guide you step by step.",
        ),
        item(
          "journal",
          "Journal",
          "The journal invites you to write a few lines: your intention for the day, what you’re grateful for, your wins, or simply what’s on your mind, to clear your head. You can read back what you wrote whenever you like.",
        ),
        item(
          "chakras",
          "Chakras",
          "Chakras represent the flow of energy within the body and influence our emotions, balance, and vitality. By exploring the seven chakras, you will discover their functions, colors, and the signs of balance or imbalance. You will learn how to harmonize each energy center through the mudras, mantras, and associated practices.",
        ),
        item(
          "sounds",
          "Sounds & ambiences",
          "Listen to sounds and ambiences designed to support your moments of well-being. Let the music soften your mind, envelop you during a practice, or calm you throughout your day, helping you recenter, fall asleep more peacefully, or create a bubble of quiet wherever you are.",
        ),
      ],
    },
    guided: {
      eyebrow: "Guided sessions",
      title: "Express rituals and programs",
      lede: "Sessions that string several practices together: a few minutes for a break, or seven days to work on a specific need.",
      premium: "Premium",
      items: [
        item(
          "rituals",
          "Express rituals",
          "Take a 3-minute break with guided practices that combine different approaches to help you find calm, restore your energy, or prepare for sleep. Perfect for taking a break, releasing tension, or bringing a little more calm to your day.",
        ),
        item(
          "journeys",
          "Programs",
          "To go further: 7 days of support for a specific need, with a short guided practice each day. Programs are included in Premium.",
          true,
        ),
      ],
    },
    personal: {
      eyebrow: "Personalization",
      title: "An app that adapts to you",
      text: "Bloom & Fly adapts to you, to your mood and the time you have. You can create your own breathing or mantra practices, add favorites to find them easily, and receive gentle reminders to help you keep your momentum. You can also revisit your practice history and track your activity over time.",
      screenAlt: "Profile screen: current streak, best streak, number of practices, time practiced and a calendar of practice days.",
    },
    preview: {
      eyebrow: "Preview",
      title: "Practices inside the app",
      lede: "Explore the practices that help you feel good, at your own pace.",
      screens: [
        ["breath", "Guided breathing", "The “Heart coherence” breathing page: 5-minute duration, soundscape and Start button."],
        ["mudra", "Mudras", "The “Kalesvara mudra” page: an illustration of the hands, a 3-minute duration and the Start button."],
        ["mantra", "Mantras", "The mantra “I am strong, resilient and determined”, from the “Build confidence” series."],
        ["journal", "Journal", "The Journal page: “Write for yourself”, then “My intention for today” and “My gratitudes for today”."],
      ] as [DiscoverScreen, string, string][],
    },
    cta: { title: "Ready to rediscover calm and joy in your daily life?" },
  },
} satisfies Record<Locale, unknown>;
