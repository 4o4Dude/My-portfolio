export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const hasLocale = (l: string): l is Locale => (locales as readonly string[]).includes(l);

const fr = {
  htmlLang: "fr",
  meta: {
    title: "Jordan Egue, cybersécurité et infrastructure",
    description:
      "Jordan Egue, étudiant en cybersécurité : mes projets d'infrastructure et de sécurité, mes certifications, mes CTF et mon blog.",
  },
  skip: "Aller au contenu",
  nav: { parcours: "Parcours", projets: "Projets", ctf: "Certifs", blog: "Blog", contact: "Contact", main: "Principale" },
  lang: { switchTo: "EN", label: "Read in English" },
  theme: { toDark: "Passer en mode sombre", toLight: "Passer en mode clair", dark: "Mode sombre", light: "Mode clair" },
  hero: {
    alias: ", alias 404Dude",
    intro: "Étudiant en cybersécurité. Je monte des infrastructures réseau et j'écris des challenges CTF.",
    school: "Mastère cybersécurité, EPSI Paris",
    looking: "Je cherche une alternance en sécurité ou en infra",
    cta: "Voir les projets",
  },
  parcours: {
    title: "Parcours",
    sub: "Où j'ai étudié et où j'ai travaillé.",
    facts: [
      ["Basé à", "Paris, Le Bourget"],
      ["Langues", "Français, anglais B1"],
      ["Je cherche", "Alternance sécurité ou infra"],
    ],
    lead: "J'ai commencé par une licence en réseaux et télécoms, puis j'ai travaillé en DevOps et en support informatique. Aujourd'hui je fais un mastère en cybersécurité. J'aime comprendre un système en entier avant de chercher où il casse.",
    eduTitle: "Formations",
    jobsTitle: "Expériences",
    education: [
      { title: "Mastère Expert en cybersécurité", where: "EPSI Paris", when: "2026 à 2028" },
      { title: "MSc Pro, spécialité cybersécurité, première année", where: "Epitech", when: "2025 à 2026" },
      { title: "Licence Réseaux et Télécoms, option sécurité", where: "ESGIS", when: "2021 à 2024" },
    ],
    jobs: [
      { title: "Support IT, audit de sécurité", where: "Groupe SFP", when: "2026" },
      { title: "Assistant informatique", where: "ASK Assurance", when: "2025" },
      { title: "DevOps junior", where: "RightCom", when: "2024" },
    ],
  },
  projets: {
    title: "Mes projets",
    schema: "Schéma du projet",
  },
  ctf: {
    title: "Certifications et CTF",
    certs: "Certifications",
    passed: "Obtenue",
    inProgress: "En cours",
    ctfs: "CTF",
    rank: "3e place",
    teams: "par équipes de deux",
    tookPart: "Participation.",
    readPost: "Lire l'article sur The Last Edit",
    credly: "https://www.credly.com/badges/8dfbb247-cb64-4a09-9655-aaa7a324fa6f/public_url",
    badge: "Voir le badge Credly",
    mine: "Le CTF que j'ai écrit",
    text: "Hôtel Bellemouette, une enquête dans un hôtel en bord de mer où chaque flag fait avancer l'histoire.",
    seeProject: "Voir le projet",
    alt1: "Un carnet manuscrit, image d'un challenge de l'Hôtel Bellemouette",
    alt2: "L'hôtel plongé dans le noir, image du CTF Hôtel Bellemouette",
    figcaption: "Deux images du jeu Hôtel Bellemouette.",
  },
  blog: {
    title: "Blog",
    all: "Tous les articles",
    read: "Lire",
    pageSub: "Comment j'ai construit mes projets, et bientôt mes writeups de CTF.",
    published: "Publié le",
    allArrow: "Tous les articles →",
    related: "Projet lié",
    minutes: "min de lecture",
    tags: "Sujets",
    brief: "À propos de l'article",
  },
  contact: {
    title: "Contact",
    flagTitle: "Un flag est caché sur ce site",
    flagIntro: "Il n'est pas sur cette page. Si tu le trouves, colle-le ici.",
  },
  flag: {
    label: "Ton flag",
    submit: "Valider",
    ok: "Bien joué, c'est le bon.",
    mail: "Dis-le-moi par mail",
    mailSubject: "J'ai trouvé le flag",
    mailBody: "Salut Jordan, j'ai trouvé le flag de ton site.",
    bad: "Ce n'est pas celui-là. Cherche encore.",
    hint: "Tu cherches le flag ? Les robots savent où il ne faut pas aller.",
  },
  project: {
    frame: "Cadre",
    year: "Année",
    tools: "Outils",
    code: "Code",
    seeCode: "Voir le code sur GitHub",
    private: "Dépôt privé",
    all: "Tous les projets",
    next: "Projet suivant",
    brief: "En bref",
  },
  footer: {
    role: "Cybersécurité, infra et réseau",
    place: "Paris, Le Bourget",
    site: "Sur le site",
    elsewhere: "Ailleurs",
    write: "Écrire",
    contactFlag: "Contact et flag",
  },
  covers: {
    pointsWith: "pointe avec",
    ticket: ["date, heure", "arrivée ou départ", "user_id"],
    quizHead: "Série 7 · Question 23 sur 65",
    quizQ: ["Quel service enregistre les appels", "d'API faits dans un compte AWS ?"],
  },
};

export type Dict = typeof fr;

const en: Dict = {
  htmlLang: "en",
  meta: {
    title: "Jordan Egue, cybersecurity and infrastructure",
    description:
      "Jordan Egue, cybersecurity student: my infrastructure and security projects, certifications, CTFs and blog.",
  },
  skip: "Skip to content",
  nav: { parcours: "Background", projets: "Projects", ctf: "Certs", blog: "Blog", contact: "Contact", main: "Main" },
  lang: { switchTo: "FR", label: "Lire en français" },
  theme: { toDark: "Switch to dark mode", toLight: "Switch to light mode", dark: "Dark mode", light: "Light mode" },
  hero: {
    alias: ", aka 404Dude",
    intro: "Cybersecurity student. I build network infrastructure and write CTF challenges.",
    school: "Master's in cybersecurity, EPSI Paris",
    looking: "Looking for a work-study position in security or infrastructure",
    cta: "See the projects",
  },
  parcours: {
    title: "Background",
    sub: "Where I studied and where I worked.",
    facts: [
      ["Based in", "Paris, Le Bourget"],
      ["Languages", "French, English B1"],
      ["Looking for", "Work-study in security or infra"],
    ],
    lead: "I started with a bachelor's in networks and telecoms, then worked in DevOps and IT support. I'm now doing a master's in cybersecurity. I like to understand a whole system before I look for where it breaks.",
    eduTitle: "Education",
    jobsTitle: "Experience",
    education: [
      { title: "Master's, cybersecurity expert", where: "EPSI Paris", when: "2026 to 2028" },
      { title: "MSc Pro, cybersecurity track, first year", where: "Epitech", when: "2025 to 2026" },
      { title: "Bachelor's in networks and telecoms, security track", where: "ESGIS", when: "2021 to 2024" },
    ],
    jobs: [
      { title: "IT support, security audit", where: "Groupe SFP", when: "2026" },
      { title: "IT assistant", where: "ASK Assurance", when: "2025" },
      { title: "Junior DevOps", where: "RightCom", when: "2024" },
    ],
  },
  projets: {
    title: "My projects",
    schema: "Diagram of the project",
  },
  ctf: {
    title: "Certifications and CTFs",
    certs: "Certifications",
    passed: "Passed",
    inProgress: "In progress",
    ctfs: "CTFs",
    rank: "3rd place",
    teams: "in teams of two",
    tookPart: "Took part.",
    readPost: "Read the post on The Last Edit",
    credly: "https://www.credly.com/badges/8dfbb247-cb64-4a09-9655-aaa7a324fa6f/public_url",
    badge: "See the Credly badge",
    mine: "The CTF I wrote",
    text: "Hôtel Bellemouette, an investigation in a seaside hotel where each flag moves the story forward.",
    seeProject: "See the project",
    alt1: "A handwritten notebook, picture from a Hôtel Bellemouette challenge",
    alt2: "The hotel in the dark, picture from the Hôtel Bellemouette CTF",
    figcaption: "Two pictures from the Hôtel Bellemouette game.",
  },
  blog: {
    title: "Blog",
    all: "All posts",
    read: "Read",
    pageSub: "How I built my projects, and soon my CTF writeups.",
    published: "Published",
    allArrow: "All posts →",
    related: "Related project",
    minutes: "min read",
    tags: "Topics",
    brief: "About this post",
  },
  contact: {
    title: "Contact",
    flagTitle: "A flag is hidden on this site",
    flagIntro: "It isn't on this page. If you find it, paste it here.",
  },
  flag: {
    label: "Your flag",
    submit: "Submit",
    ok: "Nice, that's the one.",
    mail: "Tell me by email",
    mailSubject: "I found the flag",
    mailBody: "Hi Jordan, I found the flag on your site.",
    bad: "Not that one. Keep looking.",
    hint: "Looking for the flag? Robots know where not to go.",
  },
  project: {
    frame: "Context",
    year: "Year",
    tools: "Tools",
    code: "Code",
    seeCode: "See the code on GitHub",
    private: "Private repository",
    all: "All projects",
    next: "Next project",
    brief: "At a glance",
  },
  footer: {
    role: "Cybersecurity, infrastructure and networks",
    place: "Paris, Le Bourget",
    site: "On this site",
    elsewhere: "Elsewhere",
    write: "Write",
    contactFlag: "Contact and flag",
  },
  covers: {
    pointsWith: "clocks in with",
    ticket: ["date, time", "arrival or departure", "user_id"],
    quizHead: "Set 7 · Question 23 of 65",
    quizQ: ["Which service records the API", "calls made in an AWS account?"],
  },
};

const dicts: Record<Locale, Dict> = { fr, en };
export const getDict = (l: Locale) => dicts[l];

export function pickLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return defaultLocale;
  const prefs = acceptLanguage
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().toLowerCase().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      return { base: tag.split("-")[0], q: q ? Number(q.slice(2)) || 0 : 1 };
    })
    .filter((p) => p.q > 0)
    .sort((a, b) => b.q - a.q);
  const hit = prefs.find((p) => hasLocale(p.base));
  return hit ? (hit.base as Locale) : defaultLocale;
}
