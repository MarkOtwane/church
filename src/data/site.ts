/**
 * EDIT ME — all church content lives here.
 * Anything marked "[...]" is a placeholder to replace with real information.
 * To use real photos: drop files into /public/images and set the `image` fields
 * (e.g. image: '/images/worship.jpg'). Without a path, a branded artwork panel is shown.
 */

export const church = {
  name: 'Deliverance Church Ndagani',
  short: 'DC Ndagani',
  tagline: 'Delivered to Worship. Called to Transform.',
  location: 'Ndagani, Chuka, Tharaka Nithi County, Kenya',
  phone: '[Church phone number]',
  email: '[Church email address]',
  address: 'Ndagani, Chuka, Tharaka Nithi County, Kenya',
  mapEmbedUrl: '', // paste a Google Maps "Embed a map" src URL here
  social: {
    facebook: '#',
    youtube: '#',
    instagram: '#',
    whatsapp: '#',
  },
};

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Ministries', to: '/ministries' },
  { label: 'Sermons', to: '/sermons' },
  { label: 'Events', to: '/events' },
  { label: 'Give', to: '/give' },
  { label: 'Contact Us', to: '/contact' },
];

export const images: Record<string, string | undefined> = {
  hero: undefined,
  welcome: undefined,
  about: undefined,
  visit: undefined,
};

export const services = [
  { name: 'Sunday Worship Service', day: '[Day]', time: '[Time]', note: 'Main gathering for worship and the Word' },
  { name: 'Midweek Prayer Meeting', day: '[Day]', time: '[Time]', note: 'Come and seek the Lord together' },
  { name: 'Youth & Children Fellowship', day: '[Day]', time: '[Time]', note: 'Age-appropriate teaching and fun' },
];

export type Ministry = {
  slug: string;
  name: string;
  icon: 'baby' | 'zap' | 'shield' | 'heart' | 'music' | 'flame' | 'globe';
  blurb: string;
  detail: string;
  image?: string;
};

export const ministries: Ministry[] = [
  {
    slug: 'children',
    name: "Children's Ministry",
    icon: 'baby',
    blurb: 'Nurturing little hearts to know and love Jesus from the very start.',
    detail: 'Bible stories, songs and activities that help children grow in faith in a safe, joyful environment.',
  },
  {
    slug: 'youth',
    name: 'Youth Ministry',
    icon: 'zap',
    blurb: 'Raising a bold generation that stands firm in Christ.',
    detail: 'Fellowship, mentorship and teaching that equips young people for life, purpose and leadership.',
  },
  {
    slug: 'men',
    name: "Men's Ministry",
    icon: 'shield',
    blurb: 'Men growing as spiritual leaders in their homes and communities.',
    detail: 'Brotherhood, accountability and discipleship for men at every stage of life.',
  },
  {
    slug: 'women',
    name: "Women's Ministry",
    icon: 'heart',
    blurb: 'Women strengthened in faith, fellowship and purpose.',
    detail: 'A community of prayer, encouragement and service where women grow together in Christ.',
  },
  {
    slug: 'worship',
    name: 'Worship & Praise',
    icon: 'music',
    blurb: 'Lifting up the name of Jesus in spirit and in truth.',
    detail: 'Choir, instrumentalists and praise teams leading the congregation into the presence of God.',
  },
  {
    slug: 'prayer',
    name: 'Prayer Ministry',
    icon: 'flame',
    blurb: 'A house of prayer for every need and every nation.',
    detail: 'Intercession, prayer meetings and care for those who need someone to stand with them.',
  },
  {
    slug: 'evangelism',
    name: 'Evangelism & Outreach',
    icon: 'globe',
    blurb: 'Taking the gospel and the love of Christ to our community.',
    detail: 'Outreaches, visitation and community service that bring hope to Chuka and beyond.',
  },
];

export type Sermon = {
  id: string;
  title: string;
  speaker: string;
  date: string;
  series: string;
  youtubeId?: string; // e.g. 'dQw4w9WgXcQ' — enables embedded playback
  watchUrl?: string;
};

export const sermons: Sermon[] = [
  { id: 's1', title: '[Sermon title]', speaker: '[Preacher name]', date: '2026-11-30', series: 'Faith' },
  { id: 's2', title: '[Sermon title]', speaker: '[Preacher name]', date: '2026-11-23', series: 'Prayer' },
  { id: 's3', title: '[Sermon title]', speaker: '[Preacher name]', date: '2026-11-16', series: 'Faith' },
  { id: 's4', title: '[Sermon title]', speaker: '[Preacher name]', date: '2026-11-09', series: 'Deliverance' },
  { id: 's5', title: '[Sermon title]', speaker: '[Preacher name]', date: '2026-11-02', series: 'Worship' },
  { id: 's6', title: '[Sermon title]', speaker: '[Preacher name]', date: '2026-10-26', series: 'Deliverance' },
];

export type ChurchEvent = {
  id: string;
  title: string;
  category: string;
  date: string; // ISO date, or '' for TBC
  time: string;
  description: string;
};

export const events: ChurchEvent[] = [
  { id: 'e1', title: 'Annual Church Conference', category: 'Conference', date: '', time: '[Time]', description: 'Days of worship, the Word and fellowship. Details and dates to be announced.' },
  { id: 'e2', title: 'Prayer & Fasting Gathering', category: 'Prayer', date: '', time: '[Time]', description: 'Come together to seek God for our church, families and nation.' },
  { id: 'e3', title: 'Youth Gathering', category: 'Youth', date: '', time: '[Time]', description: 'An energising time of worship, teaching and community for young people.' },
  { id: 'e4', title: 'Special Thanksgiving Service', category: 'Special Service', date: '', time: '[Time]', description: 'A service of gratitude for what God has done among us.' },
  { id: 'e5', title: 'Community Outreach Day', category: 'Outreach', date: '', time: '[Time]', description: 'Serving our neighbours in Ndagani and Chuka with the love of Christ.' },
];

export const values = [
  { title: 'The Word of God', text: 'We build our lives on the Scriptures as the final authority for faith and living.' },
  { title: 'Worship & Prayer', text: 'We honour God with wholehearted worship and persistent prayer.' },
  { title: 'Fellowship', text: 'We are a family — we love, serve and carry one another.' },
  { title: 'Evangelism', text: 'We share the good news of Jesus with courage and compassion.' },
  { title: 'Discipleship', text: 'We help every believer grow into spiritual maturity.' },
  { title: 'Community Transformation', text: 'We seek the good of Ndagani, Chuka and the surrounding region.' },
];

export const leaders = [
  { name: '[Senior Pastor name]', role: 'Senior Pastor', bio: '[Short biography to be added.]' },
  { name: '[Pastor name]', role: 'Associate Pastor', bio: '[Short biography to be added.]' },
  { name: '[Leader name]', role: 'Elder / Church Leader', bio: '[Short biography to be added.]' },
];

export const giving = {
  mpesaLabel: 'M-Pesa Paybill / Till Number',
  mpesaNumber: '[Paybill or Till number]',
  mpesaAccount: '[Account name / reference]',
  bankName: '[Bank name]',
  bankAccountName: '[Account name]',
  bankAccountNumber: '[Account number]',
  bankBranch: '[Branch]',
  other: '[Other giving instructions, e.g. cash offerings during service.]',
};

export const verse = {
  text: 'So if the Son sets you free, you will be free indeed.',
  ref: 'John 8:36',
};
