/**
 * Long-form help shown under tool pages. Every number here is copied from the cited
 * sources (checked 30 Dec 2026) or calculated from them with the formula shown.
 */
export interface ToolGuide {
  sections: {
    heading: string;
    paragraphs: string[];
    list?: string[];
    table?: { head: string[]; rows: string[][] };
  }[];
  faq: { q: string; a: string }[];
  related: { label: string; href: string }[];
  sources: { label: string; url: string }[];
  checked: string;
}

export const SRC = {
  ytMetrics: { label: 'YouTube Help — Revenue metrics: RPM, CPM and playback-based CPM', url: 'https://support.google.com/youtube/answer/9314357' },
  ytEarnings: { label: 'YouTube Help — YouTube partner earnings overview (55% Watch Page ad share)', url: 'https://support.google.com/youtube/answer/72902' },
  ytChanges: { label: 'YouTube Help — Changes to the YouTube Partner Program (from 1 Feb 2027)', url: 'https://support.google.com/youtube/answer/12843009' },
  ytMidroll: { label: 'YouTube Help — Manage mid-roll ad breaks (videos 8 minutes or longer)', url: 'https://support.google.com/youtube/answer/6175006' },
  ytBlog2027: { label: 'YouTube Blog — YouTube Partner Program updates for 2027 (10 Aug 2026)', url: 'https://blog.youtube/news-and-events/youtube-partner-program-updates-2027-new-opportunities-earn/' },
  ytShorts: { label: 'YouTube Help — Shorts monetization policies', url: 'https://support.google.com/youtube/answer/12504220' },
  ytYpp: { label: 'YouTube Help — YouTube Partner Program overview and eligibility', url: 'https://support.google.com/youtube/answer/72851' },
  ytExpanded: { label: 'YouTube Help — Expanded YPP availability (500-subscriber tier)', url: 'https://support.google.com/youtube/answer/13429240' },
  airCountry: { label: 'AIR Media-Tech — YouTube CPM by country (June 2025, 3,000+ channels)', url: 'https://air.io/en/monetization/how-much-can-creators-make-with-adsense' },
  diw: { label: 'Digital Information World — YouTube CPM rates by location (11 Aug 2025; data: IsThisChannelMonetized, 2024 uploads)', url: 'https://www.digitalinformationworld.com/2025/08/youtube-cpm-rates-in-2025-how-location.html' },
  airNiche: { label: 'AIR Media-Tech — YouTube niches ranked by real RPM and CPM (updated 1 Jul 2026)', url: 'https://air.io/en/air-data-findings/which-youtube-niche-makes-the-most-money-in-2026-ranked-by-real-rpm-and-cpm' },
  vidiqNiche: { label: 'vidIQ — Most profitable YouTube niches (Apr 2026, reviewed 21 Dec 2026)', url: 'https://www.vidiq.com/blog/post/most-profitable-youtube-niches' },
  oneOf10: { label: '1of10 — YouTube CPM and RPM by niche, incl. Shorts RPM (27 Dec 2026)', url: 'https://www.1of10.com/blog/youtube-cpm-rpm-by-niche/' },
};

export const countryTable = {
  head: ['Audience country', 'CPM — AIR (June 2025)', 'CPM — DIW (Aug 2025)'],
  rows: [
    ['United States', '$14.67', '$11.95'],
    ['India', '$0.74', '$0.96'],
    ['Pakistan', '$0.53', '$0.42'],
    ['Bangladesh', '$0.53', '$0.52'],
  ],
};

const yppList = [
  'Until 31 January 2027: 1,000 subscribers plus either 4,000 qualified watch hours in the last 12 months or 10 million qualified Shorts views in the last 90 days.',
  'From 1 February 2027, new applicants need 1,000 subscribers plus either 8,000 qualified watch hours in the last 365 days or 20 million qualified Shorts views in the last 90 days. Channels already in the program keep their status, but must accept the updated YPP terms in YouTube Studio by 31 January 2027 to keep fully monetizing.',
  'From 1 February 2027, to earn each month from the Shorts Creator Pool you must maintain 10 million qualified Shorts views over the last 90 days.',
  'The lower tier (500 subscribers, for fan funding and Shopping) does not change, but as of 30 Dec 2026 YouTube’s list of countries for it includes India and does not include Pakistan or Bangladesh.',
];

const relatedTools = [
  { label: 'YouTube Revenue Calculator', href: '/tools/youtube-revenue-calculator' },
  { label: 'YouTube CPM & RPM by Niche', href: '/tools/youtube-cpm-by-niche' },
  { label: 'YouTube Monetization Calculator', href: '/tools/youtube-monetization-calculator' },
  { label: 'YouTube Title Generator', href: '/tools/youtube-title-generator' },
];
const relatedGuides = [
  { label: 'YouTube earnings in Pakistan (per 1,000 views)', href: '/youtube-earnings/pakistan' },
  { label: 'YouTube automation mistakes to avoid', href: '/blog/youtube-automation-mistakes-to-avoid' },
  { label: 'YouTube Shorts original content update', href: '/blog/youtube-shorts-original-content-update-october-2026' },
  { label: 'AI script writer for YouTube videos', href: '/blog/ai-script-writer-for-youtube-videos' },
  { label: 'Talk to INVOTIC about growing your channel', href: '/contact' },
];

export const toolGuides: Record<string, ToolGuide> = {
  'youtube-revenue-calculator': {
    checked: '30 December 2026',
    sections: [
      {
        heading: 'CPM, RPM and playback-based CPM: what each number means',
        paragraphs: [
          'YouTube Studio shows three different money numbers, and mixing them up is the most common reason earnings estimates go wrong.',
        ],
        list: [
          'CPM is what advertisers pay for 1,000 ad impressions, before YouTube takes its share.',
          'Playback-based CPM is what advertisers pay for 1,000 video playbacks that showed at least one ad. It is usually higher than CPM.',
          'RPM is what you actually earn per 1,000 views, after YouTube’s share, counting all views (with or without ads) and all revenue types: ads, Premium, memberships, Super Chat and Super Stickers.',
        ],
      },
      {
        heading: 'How much of the ad money creators keep',
        paragraphs: [
          'For long-form videos, YouTube pays partners 55% of the net revenue from ads shown on their public videos on the Watch Page, so YouTube keeps 45%. For Shorts, ad revenue from the Shorts feed is pooled every month and shared by engaged views; creators keep 45% of what is allocated to them, whether or not the Short uses music.',
          'That is why the country mode of this calculator multiplies CPM by 55%, and why Shorts earnings are best estimated with your own Shorts RPM from YouTube Studio.',
        ],
      },
      {
        heading: 'Why audience country changes everything',
        paragraphs: [
          'Advertisers pay very different prices depending on where the viewer lives. Two independent data sets put Pakistan, India and Bangladesh CPMs at under $1, against about $12–15 for the United States.',
        ],
        table: countryTable,
      },
      {
        heading: 'Worked example: 100,000 monthly views',
        paragraphs: [
          'Pakistani audience: 100,000 ÷ 1,000 × $0.53 CPM × 55% ≈ $29 a month. United States audience: 100,000 ÷ 1,000 × $14.67 × 55% ≈ $807 a month.',
          'Both figures assume roughly one ad impression per view. Many views show no ad, so real earnings are often lower — the RPM in your own YouTube Studio is always the most accurate number to use.',
        ],
      },
      {
        heading: 'Monetization requirements, now and from February 2027',
        paragraphs: ['You only earn ad revenue once your channel is in the YouTube Partner Program (YPP).'],
        list: yppList,
      },
      {
        heading: 'How to raise your RPM',
        paragraphs: [],
        list: [
          'Grow viewers in higher-paying countries, for example with English-language content or dubbed versions of your videos.',
          'Pick topics advertisers pay more for — compare niches in the CPM & RPM by Niche tool.',
          'Make long-form videos of 8 minutes or more, where you can place mid-roll ads.',
          'Add income that RPM counts too: channel memberships, Super Chat, Super Stickers and Premium watch time.',
        ],
      },
    ],
    faq: [
      {
        q: 'How much does YouTube pay per 1,000 views?',
        a: 'There is no fixed rate. Your RPM is what you earn per 1,000 views after YouTube’s share. In AIR Media-Tech’s measured data (300 channels, 2025–26), median RPM ranged from $0.33 for kids content to $10.22 for education and science. Audience country matters even more: US CPMs are about $12–15 ($11.95–$14.67 in the two data sets), while Pakistan, India and Bangladesh are under $1.',
      },
      {
        q: 'How much does YouTube pay for 1,000 views in Pakistan?',
        a: 'Public data puts the ad CPM for Pakistani viewers at about $0.42–$0.53 (Digital Information World, Aug 2025; AIR Media-Tech, June 2025). After YouTube’s 45% share that is roughly $0.23–$0.29 per 1,000 views if every view showed an ad, and usually less in practice. If your audience is outside Pakistan, your earnings follow their country, not yours.',
      },
      {
        q: 'What is the difference between CPM and RPM?',
        a: 'CPM is what advertisers pay per 1,000 ad impressions before YouTube’s share. RPM is what you earn per 1,000 views after YouTube’s share, including views without ads and all revenue types. RPM is lower than CPM and is the better number for estimating income.',
      },
      {
        q: 'How are YouTube Shorts earnings calculated?',
        a: 'Shorts feed ad revenue is pooled each month and divided by each creator’s share of engaged views in each country. Creators keep 45% of their allocated revenue. Use your Shorts RPM from YouTube Studio in the “I know my RPM” mode to estimate Shorts earnings.',
      },
      {
        q: 'What do I need to start earning money on YouTube?',
        a: 'Today: 1,000 subscribers and 4,000 public watch hours in 12 months, or 10 million Shorts views in 90 days. From 1 February 2027 new applicants need 8,000 watch hours in 365 days or 20 million Shorts views in 90 days, plus 1,000 subscribers.',
      },
      {
        q: 'Can channels in Pakistan use the 500-subscriber monetization tier?',
        a: 'As of 30 December 2026, YouTube’s official list of countries for the expanded (500-subscriber) tier includes India but not Pakistan or Bangladesh. Pakistani channels follow the standard 1,000-subscriber requirements. Check YouTube’s page for updates.',
      },
      {
        q: 'Is this calculator accurate?',
        a: 'It gives a planning range, not a promise. The country mode uses published CPM averages and assumes about one ad per view; the RPM mode is as accurate as the RPM you enter. Your YouTube Studio revenue report is the only exact figure.',
      },
    ],
    related: [...relatedTools.filter((t) => t.href !== '/tools/youtube-revenue-calculator'), ...relatedGuides],
    sources: [SRC.ytEarnings, SRC.ytMetrics, SRC.ytShorts, SRC.ytYpp, SRC.ytChanges, SRC.ytBlog2027, SRC.ytExpanded, SRC.ytMidroll, SRC.airCountry, SRC.diw, SRC.airNiche],
  },

  'youtube-cpm-by-niche': {
    checked: '30 December 2026',
    sections: [
      {
        heading: 'Measured RPM vs advertiser CPM: why the numbers differ',
        paragraphs: [
          'This page shows two kinds of data side by side. The measured columns come from AIR Media-Tech, which read YouTube Studio data from 300 monetized channels (3,595 channel-months, May 2025 to May 2026) and reports medians. The advertiser column comes from vidIQ’s directional CPM ranges, which are built from Google Ads benchmarks, public creator disclosures and vidIQ data, and describe what advertisers bid.',
          'Measured figures are usually lower, likely because they mix audiences from every country and RPM counts views that showed no ad. Advertiser ranges are closer to the ceiling a niche can reach. Use the measured median for realistic planning and the advertiser range to see the upside.',
        ],
      },
      {
        heading: 'What the 2025–26 data shows',
        paragraphs: [],
        list: [
          'Education & Science had the highest measured median RPM: $10.22, with the middle half of channels between $2.31 and $19.50.',
          'Lifestyle ($2.98), Entertainment ($2.43), Gadgets & Tech ($2.33), Music ($2.28) and Gaming ($2.05) sit close together in the middle.',
          'Gadgets & Tech has a high Studio CPM ($5.73) but a median RPM of only $2.33 — a high CPM does not guarantee high earnings.',
          'Finance has the highest advertiser range of the niches in this table ($15–50 per vidIQ), but AIR measured only 3 finance channels (median RPM $2.01), so the measured figure is directional.',
          'Kids & Teens content earned the least: a median RPM of $0.33.',
        ],
      },
      {
        heading: 'Audience country matters as much as niche',
        paragraphs: [
          'The same niche earns very different amounts depending on where viewers live. If most of your audience is in Pakistan, India or Bangladesh, expect RPMs well below the medians above.',
        ],
        table: countryTable,
      },
      {
        heading: 'How to use this when choosing a niche',
        paragraphs: [],
        list: [
          'Pick a niche you can publish in consistently — views matter more than rate.',
          'Check who the audience is: English-language topics can reach higher-paying countries.',
          'Compare the measured median, not just the best-case advertiser CPM.',
          'Plan extra income (sponsors, products, memberships) for low-RPM niches such as kids or music.',
        ],
      },
    ],
    faq: [
      {
        q: 'Which YouTube niche pays the most in 2026?',
        a: 'In AIR Media-Tech’s measured data, Education & Science had the highest median RPM ($10.22). By advertiser bids, finance and insurance rank highest (vidIQ: $15–50 CPM for personal finance), but measured earnings depend heavily on audience country.',
      },
      {
        q: 'Can I make good money in a low-CPM niche?',
        a: 'Yes, if you get enough views or add other income. RPM × views is what matters: 1 million views at a $2 RPM earns about $2,000, more than 100,000 views at a $10 RPM. Sponsors, memberships and products also add to low-RPM niches.',
      },
      {
        q: 'Does my audience’s country affect my earnings?',
        a: 'Yes, strongly. Published CPMs are about $12–15 ($11.95–$14.67) for US viewers and under $1 for viewers in Pakistan, India and Bangladesh (AIR Media-Tech, June 2025; Digital Information World, Aug 2025).',
      },
      {
        q: 'What is the RPM for YouTube Shorts by niche?',
        a: 'Shorts RPMs are much lower than long-form. Measured Shorts RPMs published by 1of10 (Dec 2026, based on AIR data) were $0.97–1.48 for music, $0.16–0.20 for lifestyle and $0.02–0.05 for kids content.',
      },
      {
        q: 'Which CPM should I trust: Studio CPM or advertiser CPM?',
        a: 'For planning your income, use your own RPM in YouTube Studio, then the measured medians on this page. Advertiser CPM ranges show what advertisers bid and are useful for comparing niches, not for predicting your payout.',
      },
      {
        q: 'Does RPM change during the year?',
        a: 'Yes. Advertiser demand rises and falls through the year, so CPM and RPM move from month to month. Compare months in your YouTube Studio revenue report before judging a niche.',
      },
    ],
    related: [...relatedTools.filter((t) => t.href !== '/tools/youtube-cpm-by-niche'), ...relatedGuides],
    sources: [SRC.airNiche, SRC.vidiqNiche, SRC.oneOf10, SRC.airCountry, SRC.diw, SRC.ytMetrics],
  },
  'youtube-monetization-calculator': {
    checked: '30 December 2026',
    sections: [
      {
        heading: 'YouTube Partner Program requirements: today and from 1 February 2027',
        paragraphs: [
          'YouTube is raising the bar for new channels. The current thresholds apply until 31 January 2027; from 1 February 2027 new applicants need twice the watch hours or twice the Shorts views. Pick the rules in the calculator that match when you expect to apply.',
        ],
        table: {
          head: ['Requirement', 'Until 31 Jan 2027', 'From 1 Feb 2027'],
          rows: [
            ['Subscribers', '1,000', '1,000'],
            ['Long-form path', '4,000 public watch hours in the last 12 months', '8,000 qualified watch hours in the last 365 days'],
            ['Shorts path', '10 million Shorts views in the last 90 days', '20 million Shorts views in the last 90 days'],
          ],
        },
        list: yppList,
      },
      {
        heading: 'What this means if you are close to 4,000 hours',
        paragraphs: [
          'Channels already in the program keep their status, so the change only affects channels that are not yet accepted. If you already meet 1,000 subscribers and 4,000 public watch hours, you can apply while the current thresholds are in place. YouTube does not say how applications still under review on 1 February 2027 will be handled.',
          'If you are far from 4,000 hours, plan for 8,000. At 1,000 watch hours a month, for example, the long-form path takes about 8 months instead of 4 (8,000 ÷ 1,000 against 4,000 ÷ 1,000).',
        ],
      },
      {
        heading: 'How the calculator works',
        paragraphs: [
          'Monthly watch hours are estimated as long videos per month × average views per video × average view duration in minutes ÷ 60. The calculator projects how many months you need to reach the subscriber and watch-hour thresholds at that pace and shows the slower of the two, because you need both.',
          'It is an estimate. Real growth is uneven, and the watch-hour window is rolling, so hours from more than 12 months (or 365 days) ago drop out. Use your real numbers from YouTube Studio for the inputs.',
        ],
      },
      {
        heading: 'Meeting the numbers is not the only check',
        paragraphs: [
          'After you apply, YouTube reviews your channel against its monetization policies. YouTube’s monetization policies include rules on repetitious and reused content, so a channel can be turned down even when the numbers are met.',
        ],
      },
    ],
    faq: [
      {
        q: 'How many watch hours do I need to monetize on YouTube in 2027?',
        a: 'New applicants from 1 February 2027 need 1,000 subscribers plus 8,000 qualified watch hours in the last 365 days, or 20 million Shorts views in the last 90 days. Before that date the requirement is 4,000 public watch hours in 12 months or 10 million Shorts views in 90 days.',
      },
      {
        q: 'Will my channel lose monetization because of the 2027 change?',
        a: 'No. YouTube says that if you are already in the YouTube Partner Program, your status is not impacted. The higher thresholds apply to new applicants from 1 February 2027.',
      },
      {
        q: 'Do Shorts views count toward the watch hours?',
        a: 'No. Shorts views are a separate path: you qualify either with watch hours from long videos or with Shorts views in the last 90 days, plus 1,000 subscribers in both cases.',
      },
      {
        q: 'Can channels in Pakistan use the 500-subscriber tier?',
        a: 'As of 30 December 2026, YouTube’s list of countries for the expanded (500-subscriber) tier includes India but not Pakistan or Bangladesh. Pakistani channels follow the standard 1,000-subscriber requirements.',
      },
      {
        q: 'How long does it take to get monetized?',
        a: 'It depends on your pace. Enter your current subscribers, new subscribers per month, uploads, views and view duration in the calculator to see an estimate in months for the rules that apply on your application date.',
      },
    ],
    related: [...relatedTools.filter((t) => t.href !== '/tools/youtube-monetization-calculator'), ...relatedGuides],
    sources: [SRC.ytYpp, SRC.ytChanges, SRC.ytBlog2027, SRC.ytExpanded, SRC.ytShorts],
  },
};
