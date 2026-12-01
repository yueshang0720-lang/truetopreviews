export type Locale = "en" | "fr";

export interface UIStrings {
  heroTitle: (name: string) => string;
  productsTested: (count: number) => string;
  pros: string;
  cons: string;
  overallRating: string;
  visitSite: string;
  readFullReview: string;
  rankBestOverall: string;
  rankRunnerUp: string;
  rankAlsoGreat: string;
  rankN: (n: number) => string;
  topPicks: string;
  topPickLabels: string[];
  bestValue: string;
  scoreLabel: string;
  compareTop3: string;
  alsoReviewed: string;
  howWeRate: string;
  rateLabels: string[];
  rateDescriptions: string[];
  fullMethodology: string;
  atAGlance: string;
  tested: string;
  topScore: string;
  avgPrice: string;
  updated: string;
  currency: string;
  overallScore: string;
  ratingBreakdown: string;
  ratingLabels: Record<string, string>;
  keyFeatures: string;
  faqTitle: string;
  finalVerdict: string;
  tryNow: (name: string) => string;
  visitName: (name: string) => string;
  moneyBack: (days: number) => string;
  freeTrial: string;
  about: (name: string) => string;
  technicalSpecs: string;
  compareCompetitors: string;
  feature: string;
  fullComparison: string;
  whatWeLike: string;
  whatWeDontLike: string;
  reviewTitle: (name: string) => string;
  reviewShort: (name: string) => string;
  home: string;
  ratingLabel: (score: number) => string;
}

const en: UIStrings = {
  heroTitle: (name) => `Best ${name} of 2026`,
  productsTested: (count) => `${count} products tested • Expert reviews`,
  pros: "Pros",
  cons: "Cons",
  overallRating: "Overall Rating",
  visitSite: "Visit Site",
  readFullReview: "Read Full Review",
  rankBestOverall: "Best Overall",
  rankRunnerUp: "Runner Up",
  rankAlsoGreat: "Also Great",
  rankN: (n) => `Rank #${n}`,
  topPicks: "Top Picks",
  topPickLabels: ["Best Overall", "Runner Up", "Great Value"],
  bestValue: "Best Value",
  scoreLabel: "Score",
  compareTop3: "Compare Top 3 Side-by-Side",
  alsoReviewed: "Also Reviewed",
  howWeRate: "How We Rate",
  rateLabels: ["Features", "Ease of Use", "Value", "Support", "Reliability"],
  rateDescriptions: [
    "Capabilities and extras",
    "Setup and daily experience",
    "Cost vs what you get",
    "Help when you need it",
    "Consistency and durability",
  ],
  fullMethodology: "Full testing methodology",
  atAGlance: "At a Glance",
  tested: "Tested",
  topScore: "Top Score",
  avgPrice: "Avg Price",
  updated: "Updated",
  currency: "$",
  overallScore: "Overall Score",
  ratingBreakdown: "Rating Breakdown",
  ratingLabels: {
    overall: "Overall",
    features: "Features",
    easeOfUse: "Ease of Use",
    pricing: "Value for Money",
    support: "Customer Support",
    reliability: "Reliability",
  },
  keyFeatures: "Key Features",
  faqTitle: "Frequently Asked Questions",
  finalVerdict: "Final Verdict",
  tryNow: (name) => `Try ${name} Now`,
  visitName: (name) => `Visit ${name}`,
  moneyBack: (days) => `${days}-day money-back guarantee`,
  freeTrial: "Free trial available",
  about: (name) => `About ${name}`,
  technicalSpecs: "Technical Specifications",
  compareCompetitors: "Compare with Competitors",
  feature: "Feature",
  fullComparison: "Full Comparison",
  whatWeLike: "What We Like",
  whatWeDontLike: "What We Don't Like",
  reviewTitle: (name) => `${name} Review 2026`,
  reviewShort: (name) => `${name} Review`,
  home: "Home",
  ratingLabel: (score) =>
    score >= 9 ? "Outstanding" : score >= 8 ? "Excellent" : score >= 7 ? "Very Good" : "Good",
};

const fr: UIStrings = {
  heroTitle: (name) => `Meilleures offres ${name} 2026`,
  productsTested: (count) => `${count} produits testés • Avis d'experts`,
  pros: "Avantages",
  cons: "Inconvénients",
  overallRating: "Note globale",
  visitSite: "Voir l'offre",
  readFullReview: "Lire l'avis complet",
  rankBestOverall: "Meilleur choix",
  rankRunnerUp: "Second choix",
  rankAlsoGreat: "Aussi recommandé",
  rankN: (n) => `Rang #${n}`,
  topPicks: "Meilleurs choix",
  topPickLabels: ["Meilleur choix", "Second choix", "Bon rapport qualité-prix"],
  bestValue: "Meilleur rapport qualité-prix",
  scoreLabel: "Note",
  compareTop3: "Comparer le Top 3",
  alsoReviewed: "Aussi testés",
  howWeRate: "Notre notation",
  rateLabels: ["Fonctionnalités", "Facilité d'utilisation", "Rapport qualité-prix", "Support", "Fiabilité"],
  rateDescriptions: [
    "Fonctions et extras",
    "Installation et usage quotidien",
    "Coût vs prestations",
    "Aide quand vous en avez besoin",
    "Constance et durabilité",
  ],
  fullMethodology: "Méthodologie complète",
  atAGlance: "En bref",
  tested: "Testés",
  topScore: "Meilleure note",
  avgPrice: "Prix moyen",
  updated: "Mise à jour",
  currency: "€",
  overallScore: "Note globale",
  ratingBreakdown: "Détail des notes",
  ratingLabels: {
    overall: "Note globale",
    features: "Fonctionnalités",
    easeOfUse: "Facilité d'utilisation",
    pricing: "Rapport qualité-prix",
    support: "Support client",
    reliability: "Fiabilité",
  },
  keyFeatures: "Caractéristiques clés",
  faqTitle: "Questions fréquentes",
  finalVerdict: "Verdict final",
  tryNow: (name) => `Essayer ${name} maintenant`,
  visitName: (name) => `Voir ${name}`,
  moneyBack: (days) => `Retours sous ${days} jours`,
  freeTrial: "Essai gratuit disponible",
  about: (name) => `À propos du ${name}`,
  technicalSpecs: "Caractéristiques techniques",
  compareCompetitors: "Comparer avec les concurrents",
  feature: "Caractéristique",
  fullComparison: "Comparaison complète",
  whatWeLike: "Ce qu'on aime",
  whatWeDontLike: "Ce qu'on aime moins",
  reviewTitle: (name) => `Avis ${name} 2026`,
  reviewShort: (name) => `Avis ${name}`,
  home: "Accueil",
  ratingLabel: (score) =>
    score >= 9 ? "Exceptionnel" : score >= 8 ? "Excellent" : score >= 7 ? "Très bien" : "Bien",
};

export function getUi(locale?: Locale | string | null): UIStrings {
  return locale === "fr" ? fr : en;
}
