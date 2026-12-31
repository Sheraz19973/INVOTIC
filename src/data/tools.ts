import {
  Calculator,
  Gauge,
  Coins,
  Type,
  Mic,
  Video,
  type LucideIcon,
} from 'lucide-react';

export interface ToolMeta {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  seoTitle: string;
  seoDescription: string;
}

export const tools: ToolMeta[] = [
  {
    slug: 'youtube-revenue-calculator',
    name: 'YouTube Revenue Calculator',
    tagline: 'Estimate ad earnings from your views',
    description:
      'Estimate what your YouTube views can earn from ads, by audience country (US, India, Pakistan, Bangladesh) or with your own RPM from YouTube Studio. Long-form and Shorts.',
    icon: Calculator,
    seoTitle: 'YouTube Revenue Calculator — Earnings by Country | INVOTIC',
    seoDescription:
      'Free YouTube revenue calculator: estimate ad earnings by audience country or your own RPM, for long-form and Shorts, using sourced CPM data.',
  },
  {
    slug: 'youtube-monetization-calculator',
    name: 'YouTube Monetization Calculator',
    tagline: 'How far are you from YPP?',
    description:
      'Track your progress toward the YouTube Partner Program under today’s rules or the new 1 February 2027 rules (8,000 watch hours or 20M Shorts views), and see roughly how long it could take.',
    icon: Gauge,
    seoTitle: 'YouTube Monetization Calculator (2027 YPP Rules) | INVOTIC',
    seoDescription:
      'Free YouTube monetization calculator for today’s and the 1 Feb 2027 YPP rules: 1,000 subs plus 4,000 or 8,000 watch hours. Estimate your time to monetize.',
  },
  {
    slug: 'youtube-cpm-by-niche',
    name: 'YouTube CPM & RPM by Niche',
    tagline: 'Measured 2025–26 data, side by side with advertiser rates',
    description:
      'Pick your niche to see the real median RPM measured across 300 monetized channels, the advertiser CPM range, and what your monthly views could earn.',
    icon: Coins,
    seoTitle: 'YouTube CPM & RPM by Niche (2026 Data) | INVOTIC',
    seoDescription:
      'YouTube RPM and CPM by niche from measured 2025–26 channel data and advertiser ranges: education, tech, gaming, finance, music. Estimate your earnings.',
  },
  {
    slug: 'youtube-title-generator',
    name: 'Video Title Generator',
    tagline: 'Clickable title ideas in seconds',
    description:
      'Type your video topic and get title ideas built on proven patterns — curiosity gaps, how-tos, lists, comparisons — ready to copy.',
    icon: Type,
    seoTitle: 'YouTube Title Generator — Free Video Title Ideas | INVOTIC',
    seoDescription:
      'Free YouTube title generator. Enter your topic and get clickable video title ideas based on proven headline patterns.',
  },
  {
    slug: 'speak-translate',
    name: 'Speak & Translate',
    tagline: 'Urdu voice → English text, in one window',
    description:
      'Free Chrome extension for anyone who can’t type in English: speak or type in Urdu / Roman Urdu and get live English translation inserted straight into ChatGPT or any website’s text box.',
    icon: Mic,
    seoTitle: 'Speak & Translate — Free Urdu Voice to English Chrome Extension | INVOTIC',
    seoDescription:
      'Download Speak & Translate free: speak or type in Urdu / Roman Urdu and get live English translation in any website. Setup guide included.',
  },
  {
    slug: 'amazon-video-downloader',
    name: 'Amazon Video Downloader',
    tagline: 'Bulk-download any Amazon creator’s videos',
    description:
      'Free Chrome extension: scan any Amazon creator storefront (amazon.com/shop/...), pick the videos and images you want, and download them in bulk with metadata.',
    icon: Video,
    seoTitle: 'Amazon Video Downloader — Free Chrome Extension for Creator Profiles | INVOTIC',
    seoDescription:
      'Download Amazon Video Downloader free: scan Amazon creator profiles, select videos and images, and bulk-download them with metadata. Setup guide included.',
  },
];

export function getTool(slug: string | undefined): ToolMeta | undefined {
  return tools.find((t) => t.slug === slug);
}

/**
 * YouTube RPM/CPM by niche from two public sources (checked 30 Dec 2026):
 * - measured: AIR Media-Tech, 300 channels, May 2025 to May 2026, medians from YouTube Studio
 * - advertiser: vidIQ "most profitable niches" CPM ranges (Apr 2026, reviewed 21 Dec 2026)
 * Values are copied from the sources, never estimated by us.
 */
export interface NicheCpm {
  niche: string;
  /** AIR measured median RPM (after YouTube's share). */
  rpm: number;
  /** AIR 25th to 75th percentile RPM. */
  rpmLow: number;
  rpmHigh: number;
  /** AIR median Studio CPM. */
  studioCpm: number;
  /** vidIQ advertiser CPM range label, or null when vidIQ has no matching niche. */
  advertiserCpm: string | null;
  /** AIR measured fewer than 10 channels in this niche. */
  smallSample?: boolean;
}

export const nicheCpms: NicheCpm[] = [
  { niche: 'Education & Science', rpm: 10.22, rpmLow: 2.31, rpmHigh: 19.5, studioCpm: 5.91, advertiserCpm: '$8–20' },
  { niche: 'Lifestyle', rpm: 2.98, rpmLow: 1.77, rpmHigh: 5.24, studioCpm: 5.32, advertiserCpm: '$4–12 (beauty / fashion)' },
  { niche: 'Entertainment', rpm: 2.43, rpmLow: 0.88, rpmHigh: 5.02, studioCpm: 3.98, advertiserCpm: '$2–8 (entertainment / vlogs)' },
  { niche: 'Gadgets & Tech', rpm: 2.33, rpmLow: 0.7, rpmHigh: 3.71, studioCpm: 5.73, advertiserCpm: '$5–12 (consumer tech)' },
  { niche: 'Music', rpm: 2.28, rpmLow: 1.35, rpmHigh: 4.16, studioCpm: 4.05, advertiserCpm: 'about $1–3' },
  { niche: 'Gaming', rpm: 2.05, rpmLow: 0.7, rpmHigh: 3.62, studioCpm: 4.05, advertiserCpm: '$4–15' },
  { niche: 'Business & Finance', rpm: 2.01, rpmLow: 0.73, rpmHigh: 5.17, studioCpm: 4.84, advertiserCpm: '$15–50 (personal finance)', smallSample: true },
  { niche: 'Health & Sport', rpm: 1.23, rpmLow: 0.72, rpmHigh: 1.53, studioCpm: 3.54, advertiserCpm: '$7–20 (wellness)' },
  { niche: 'Kids & Teens', rpm: 0.33, rpmLow: 0.16, rpmHigh: 0.88, studioCpm: 1.59, advertiserCpm: null },
];

/** Ad CPM by audience country (USD). Source: AIR Media-Tech, June 2025, 3,000+ channels. */
export const countryCpms: { country: string; cpm: number }[] = [
  { country: 'United States', cpm: 14.67 },
  { country: 'India', cpm: 0.74 },
  { country: 'Pakistan', cpm: 0.53 },
  { country: 'Bangladesh', cpm: 0.53 },
];
