export interface StackCategory {
  n: string;
  t: string;
  items: string[];
}

export interface StatItem {
  v: string;
  l: string;
}

export interface CasItem {
  n: string;
  t: string;
  d: string;
  cta: string;
}

export interface SkillItem {
  n: string;
  w: string;
}

export interface FormationItem {
  y: string;
  t: string;
  o: string;
}

export interface CertifItem {
  t: string;
  o: string;
}

export interface LangueItem {
  n: string;
  l: string;
}

export interface MotivItem {
  t: string;
  d: string;
}

export interface CoursItem {
  n: string;
  org: string;
  role: string;
  t: string;
  d: string;
  themes: string[];
}

export interface FormatItem {
  tag: string;
  t: string;
  d: string;
  items: string[];
}

export interface EtapeItem {
  n: string;
  t: string;
  d: string;
}

export interface IdentitySection {
  name: string;
  title: string;
  phone: string;
  email: string;
  location: string;
  cvUrl: string;
  photoUrl?: string;
}

export interface HomeSection {
  kicker: string;
  heroTitleLine1: string;
  heroTitleHighlight: string;
  heroDescription: string;
  ctaPrimary: string;
  ctaSecondary: string;
  badgeLine1: string;
  badgeLine2: string;
  stackKicker: string;
  stackTitle: string;
  parOuKicker: string;
  parOuTitle: string;
  parOuDescription: string;
  parOuCta: string;
  ensKicker: string;
  ensTitle: string;
  ensCta: string;
  projKicker: string;
  projTitle: string;
  projCta: string;
  positionnementQuote: string;
  positionnementCta: string;
  ctaBannerTitle: string;
  ctaBannerButton: string;
}

export interface AProposSection {
  kicker: string;
  subtitle: string;
  secondText: string;
  ctaPrimary: string;
  ctaSecondary: string;
  motivKicker: string;
  motivTitle: string;
  skillsKicker: string;
  formationKicker: string;
  certifsKicker: string;
  languesKicker: string;
}

export interface ParcoursSection {
  kicker: string;
  title: string;
  cvLinkLabel: string;
}

export interface EnseignementSection {
  kicker: string;
  title: string;
  description: string;
  ctaBannerTitle: string;
  ctaBannerButton: string;
}

export interface ProjetsPageSection {
  kicker: string;
  title: string;
  labelPerso: string;
  labelPro: string;
}

export interface TravaillerSection {
  kicker: string;
  title: string;
  description: string;
  cta: string;
  formatsKicker: string;
  formatsTitle: string;
  methodeKicker: string;
  methodeTitle: string;
  crossPromoTitle: string;
  crossPromoText: string;
  crossPromoLinkLabel: string;
  crossPromoButton: string;
}

export interface ContactPageSection {
  kicker: string;
  title: string;
}

export interface FooterSection {
  bio: string;
  copyright: string;
  tagline: string;
}

export interface PortfolioContent {
  profil: string;
  identity: IdentitySection;
  home: HomeSection;
  aPropos: AProposSection;
  parcours: ParcoursSection;
  enseignement: EnseignementSection;
  projetsPage: ProjetsPageSection;
  travailler: TravaillerSection;
  contactPage: ContactPageSection;
  footer: FooterSection;
  stack: StackCategory[];
  stats: StatItem[];
  cas: CasItem[];
  skills: SkillItem[];
  formations: FormationItem[];
  certifs: CertifItem[];
  langues: LangueItem[];
  motiv: MotivItem[];
  cours: CoursItem[];
  formats: FormatItem[];
  etapes: EtapeItem[];
}

export type PortfolioProjectKind = "pro" | "perso";

export interface PortfolioProject {
  _id: string;
  slug: string;
  kind: PortfolioProjectKind;
  name: string;
  org: string;
  role: string;
  period: string;
  ctx: string;
  tech: string[];
  bullets: string[];
  link?: string;
  href?: string;
  img?: string;
  order: number;
}
