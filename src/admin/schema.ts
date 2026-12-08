import {
  BookOpen,
  CalendarDays,
  Clock,
  HandCoins,
  Heart,
  House,
  Image as ImageIcon,
  Info,
  Quote,
  Settings,
  Users,
  Video,
  type LucideIcon,
} from 'lucide-react';
import type { ContentKey } from '../data/types';

export type Field = {
  key: string;
  label: string;
  type?: 'text' | 'textarea' | 'date' | 'image' | 'select' | 'youtube' | 'url';
  options?: { value: string; label: string }[];
  help?: string;
  placeholder?: string;
  rows?: number;
  /** occupy a full row instead of half */
  wide?: boolean;
};

export type SectionCfg = {
  id: string;
  label: string;
  group: string;
  icon: LucideIcon;
  contentKey: ContentKey;
  title: string;
  description: string;
  kind: 'object' | 'list';
  fields: Field[];
  viewPath: string;
  /** lists only */
  itemName?: string;
  titleKey?: string;
  subtitleKey?: string;
  addToTop?: boolean;
  blank?: Record<string, string>;
};

const iconOptions = [
  { value: 'baby', label: 'Child' },
  { value: 'zap', label: 'Lightning (youth)' },
  { value: 'shield', label: 'Shield (men)' },
  { value: 'heart', label: 'Heart (women)' },
  { value: 'music', label: 'Music note (worship)' },
  { value: 'flame', label: 'Flame (prayer)' },
  { value: 'globe', label: 'Globe (outreach)' },
];

const categoryOptions = ['Conference', 'Prayer', 'Youth', 'Special Service', 'Outreach', 'Fellowship', 'Other'].map(
  (v) => ({ value: v, label: v }),
);

export const SECTIONS: SectionCfg[] = [
  {
    id: 'site',
    label: 'Site Settings',
    group: 'Website',
    icon: Settings,
    contentKey: 'church',
    title: 'Site Settings',
    description: 'Church name, contact details, location, map and social media links shown across the site.',
    kind: 'object',
    viewPath: '/contact',
    fields: [
      { key: 'name', label: 'Church name' },
      { key: 'tagline', label: 'Tagline' },
      { key: 'description', label: 'Short description (footer)', type: 'textarea', wide: true, rows: 3 },
      { key: 'location', label: 'Location (one line)' },
      { key: 'address', label: 'Full address' },
      { key: 'phone', label: 'Phone number' },
      { key: 'email', label: 'Email address' },
      {
        key: 'mapEmbedUrl',
        label: 'Google Maps embed',
        wide: true,
        placeholder: 'Paste the embed code or link from Google Maps',
        help: 'On Google Maps: Share → Embed a map → Copy HTML. Paste the whole thing here.',
      },
      { key: 'social.facebook', label: 'Facebook link', type: 'url', placeholder: 'https://facebook.com/…' },
      { key: 'social.youtube', label: 'YouTube link', type: 'url', placeholder: 'https://youtube.com/…' },
      { key: 'social.instagram', label: 'Instagram link', type: 'url', placeholder: 'https://instagram.com/…' },
      { key: 'social.whatsapp', label: 'WhatsApp link', type: 'url', placeholder: 'https://wa.me/2547…' },
    ],
  },
  {
    id: 'photos',
    label: 'Photos & Banners',
    group: 'Website',
    icon: ImageIcon,
    contentKey: 'images',
    title: 'Photos & Banners',
    description: 'Large photos used on the site. Wide, bright photos of real church life look best.',
    kind: 'object',
    viewPath: '/',
    fields: [
      { key: 'hero', label: 'Homepage hero photo', type: 'image', help: 'Large landscape photo, at least 1600px wide.' },
      { key: 'welcome', label: 'Homepage welcome photo', type: 'image', help: 'Portrait or square photo works best.' },
      { key: 'about', label: 'About page photo', type: 'image' },
      { key: 'scripture', label: 'Scripture section background', type: 'image' },
      { key: 'banner', label: 'Inner page banner background', type: 'image', help: 'Shown behind the title on About, Ministries, Events, etc.' },
    ],
  },
  {
    id: 'home',
    label: 'Home Page Text',
    group: 'Website',
    icon: House,
    contentKey: 'home',
    title: 'Home Page Text',
    description: 'Headlines and messages on the homepage. Put *asterisks* around words you want shown in gold italic.',
    kind: 'object',
    viewPath: '/',
    fields: [
      { key: 'heroTitle', label: 'Hero headline', wide: true, help: 'Example: You are *welcome* here. Come as you are.' },
      { key: 'heroText', label: 'Hero message', type: 'textarea', wide: true, rows: 3 },
      { key: 'welcomeTitle', label: 'Welcome section heading', wide: true },
      { key: 'welcomeText', label: 'Welcome section text', type: 'textarea', wide: true, rows: 4 },
      { key: 'servicesTitle', label: 'Service times heading' },
      { key: 'servicesText', label: 'Service times intro', type: 'textarea', rows: 2 },
      { key: 'scriptureNote', label: 'Text under the Bible verse', type: 'textarea', wide: true, rows: 3 },
      { key: 'ctaTitle', label: 'Bottom call-to-action heading', wide: true },
      { key: 'ctaText', label: 'Bottom call-to-action text', type: 'textarea', wide: true, rows: 2 },
    ],
  },
  {
    id: 'about',
    label: 'About Page',
    group: 'Website',
    icon: Info,
    contentKey: 'about',
    title: 'About Page',
    description: 'Who we are, our story, vision and mission.',
    kind: 'object',
    viewPath: '/about',
    fields: [
      { key: 'who1', label: 'Who we are — paragraph 1', type: 'textarea', wide: true, rows: 4 },
      { key: 'who2', label: 'Who we are — paragraph 2', type: 'textarea', wide: true, rows: 3 },
      { key: 'story', label: 'Our story', type: 'textarea', wide: true, rows: 6 },
      { key: 'vision', label: 'Our vision', type: 'textarea', rows: 3 },
      { key: 'mission', label: 'Our mission', type: 'textarea', rows: 3 },
    ],
  },
  {
    id: 'verse',
    label: 'Scripture Verse',
    group: 'Website',
    icon: Quote,
    contentKey: 'verse',
    title: 'Scripture Verse',
    description: 'The verse featured on the homepage.',
    kind: 'object',
    viewPath: '/',
    fields: [
      { key: 'text', label: 'Verse text', type: 'textarea', wide: true, rows: 3 },
      { key: 'ref', label: 'Reference', placeholder: 'John 8:36' },
    ],
  },
  {
    id: 'services',
    label: 'Service Times',
    group: 'Church Life',
    icon: Clock,
    contentKey: 'services',
    title: 'Service Times',
    description: 'When the church meets. Shown on the homepage and Contact page.',
    kind: 'list',
    viewPath: '/',
    itemName: 'service',
    titleKey: 'name',
    subtitleKey: 'time',
    fields: [
      { key: 'name', label: 'Service name', wide: true },
      { key: 'day', label: 'Day', placeholder: 'Sunday' },
      { key: 'time', label: 'Time', placeholder: '9:00 AM' },
      { key: 'note', label: 'Short note', wide: true },
    ],
  },
  {
    id: 'ministries',
    label: 'Ministries',
    group: 'Church Life',
    icon: Heart,
    contentKey: 'ministries',
    title: 'Ministries',
    description: 'Departments and groups of the church.',
    kind: 'list',
    viewPath: '/ministries',
    itemName: 'ministry',
    titleKey: 'name',
    subtitleKey: 'blurb',
    blank: { icon: 'heart' },
    fields: [
      { key: 'name', label: 'Ministry name' },
      { key: 'icon', label: 'Icon', type: 'select', options: iconOptions },
      { key: 'blurb', label: 'One-line summary', type: 'textarea', wide: true, rows: 2 },
      { key: 'detail', label: 'Description', type: 'textarea', wide: true, rows: 4 },
      { key: 'image', label: 'Photo', type: 'image', wide: true },
    ],
  },
  {
    id: 'sermons',
    label: 'Sermons',
    group: 'Church Life',
    icon: Video,
    contentKey: 'sermons',
    title: 'Sermons',
    description: 'Add sermons with a YouTube link so people can watch them on the site. The newest sermon is featured.',
    kind: 'list',
    viewPath: '/sermons',
    itemName: 'sermon',
    titleKey: 'title',
    subtitleKey: 'speaker',
    addToTop: true,
    fields: [
      { key: 'title', label: 'Sermon title', wide: true },
      { key: 'speaker', label: 'Preacher' },
      { key: 'date', label: 'Date', type: 'date' },
      { key: 'series', label: 'Series / topic', placeholder: 'Faith' },
      {
        key: 'youtubeId',
        label: 'YouTube link',
        type: 'youtube',
        placeholder: 'Paste the YouTube link',
        help: 'Any YouTube link works. The thumbnail and player are set up automatically.',
      },
      { key: 'watchUrl', label: 'Other link (optional)', type: 'url', help: 'For Facebook, podcast or audio links.' },
      { key: 'image', label: 'Custom thumbnail (optional)', type: 'image', wide: true },
    ],
  },
  {
    id: 'events',
    label: 'Events',
    group: 'Church Life',
    icon: CalendarDays,
    contentKey: 'events',
    title: 'Events',
    description: 'Conferences, prayer meetings, youth gatherings and more. Leave the date empty for "to be announced".',
    kind: 'list',
    viewPath: '/events',
    itemName: 'event',
    titleKey: 'title',
    subtitleKey: 'date',
    addToTop: true,
    blank: { category: 'Other' },
    fields: [
      { key: 'title', label: 'Event title', wide: true },
      { key: 'category', label: 'Type', type: 'select', options: categoryOptions },
      { key: 'date', label: 'Date', type: 'date' },
      { key: 'time', label: 'Time', placeholder: '9:00 AM' },
      { key: 'description', label: 'Description', type: 'textarea', wide: true, rows: 3 },
      { key: 'image', label: 'Event banner (optional)', type: 'image', wide: true },
    ],
  },
  {
    id: 'leaders',
    label: 'Leadership',
    group: 'People & Giving',
    icon: Users,
    contentKey: 'leaders',
    title: 'Leadership',
    description: 'Pastors and church leaders shown on the About page.',
    kind: 'list',
    viewPath: '/about',
    itemName: 'leader',
    titleKey: 'name',
    subtitleKey: 'role',
    fields: [
      { key: 'name', label: 'Name' },
      { key: 'role', label: 'Role', placeholder: 'Senior Pastor' },
      { key: 'bio', label: 'Short biography', type: 'textarea', wide: true, rows: 4 },
      { key: 'image', label: 'Photo', type: 'image', wide: true, help: 'Portrait photo, ideally 4:5.' },
    ],
  },
  {
    id: 'values',
    label: 'Core Values',
    group: 'People & Giving',
    icon: BookOpen,
    contentKey: 'values',
    title: 'Core Values',
    description: 'What the church holds dear. Shown on the About page.',
    kind: 'list',
    viewPath: '/about',
    itemName: 'value',
    titleKey: 'title',
    subtitleKey: 'text',
    fields: [
      { key: 'title', label: 'Value', wide: true },
      { key: 'text', label: 'Short explanation', type: 'textarea', wide: true, rows: 2 },
    ],
  },
  {
    id: 'giving',
    label: 'Giving Details',
    group: 'People & Giving',
    icon: HandCoins,
    contentKey: 'giving',
    title: 'Giving Details',
    description: 'Payment details shown on the Give page. Only enter details confirmed by church leadership.',
    kind: 'object',
    viewPath: '/give',
    fields: [
      { key: 'mpesaLabel', label: 'M-Pesa label', placeholder: 'M-Pesa Paybill' },
      { key: 'mpesaNumber', label: 'Paybill / Till number' },
      { key: 'mpesaAccount', label: 'Account name / reference', wide: true },
      { key: 'bankName', label: 'Bank name' },
      { key: 'bankAccountName', label: 'Bank account name' },
      { key: 'bankAccountNumber', label: 'Bank account number' },
      { key: 'bankBranch', label: 'Branch' },
      { key: 'other', label: 'Other giving instructions', type: 'textarea', wide: true, rows: 3 },
    ],
  },
];

export const GROUPS = ['Website', 'Church Life', 'People & Giving'];
