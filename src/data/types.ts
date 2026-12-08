export type IconName = 'baby' | 'zap' | 'shield' | 'heart' | 'music' | 'flame' | 'globe';

export type Church = {
  name: string;
  tagline: string;
  description: string;
  location: string;
  address: string;
  phone: string;
  email: string;
  mapEmbedUrl: string;
  social: { facebook: string; youtube: string; instagram: string; whatsapp: string };
};

export type Home = {
  heroTitle: string;
  heroText: string;
  welcomeTitle: string;
  welcomeText: string;
  servicesTitle: string;
  servicesText: string;
  scriptureNote: string;
  ctaTitle: string;
  ctaText: string;
};

export type Images = { hero: string; welcome: string; about: string; scripture: string; banner: string };
export type About = { who1: string; who2: string; story: string; vision: string; mission: string };
export type Service = { id: string; name: string; day: string; time: string; note: string };
export type Ministry = {
  id: string;
  name: string;
  icon: IconName;
  blurb: string;
  detail: string;
  image: string;
};
export type Sermon = {
  id: string;
  title: string;
  speaker: string;
  date: string;
  series: string;
  youtubeId: string;
  watchUrl: string;
  image: string;
};
export type ChurchEvent = {
  id: string;
  title: string;
  category: string;
  date: string;
  time: string;
  description: string;
  image: string;
};
export type Value = { id: string; title: string; text: string };
export type Leader = { id: string; name: string; role: string; bio: string; image: string };
export type Giving = {
  mpesaLabel: string;
  mpesaNumber: string;
  mpesaAccount: string;
  bankName: string;
  bankAccountName: string;
  bankAccountNumber: string;
  bankBranch: string;
  other: string;
};
export type Verse = { text: string; ref: string };

export type Content = {
  church: Church;
  home: Home;
  images: Images;
  about: About;
  services: Service[];
  ministries: Ministry[];
  sermons: Sermon[];
  events: ChurchEvent[];
  values: Value[];
  leaders: Leader[];
  giving: Giving;
  verse: Verse;
};

export type ContentKey = keyof Content;
