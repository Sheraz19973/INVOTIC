import { SRC, countryTable, type ToolGuide } from './toolGuides';

/**
 * Country earnings guides (/youtube-earnings/<slug>). Every number is copied from the cited
 * sources (checked 1 Jan 2027) or calculated from them with the formula shown on the page.
 */
export interface EarningsPage {
  slug: string;
  country: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  tagline: string;
  intro: string;
  /** Short, sourced answer shown right under the title. */
  answer: string;
  guide: ToolGuide;
}

const SRC_PK = {
  yppCountries: { label: 'YouTube Help — Countries and regions where the YouTube Partner Program is available', url: 'https://support.google.com/youtube/answer/7101720' },
  adsThresholds: { label: 'Google AdSense Help — Payment thresholds ($100 payment, $10 address verification)', url: 'https://support.google.com/adsense/answer/1709871' },
  adsTimeline: { label: 'Google AdSense Help — Payment timelines (payments issued 21st–26th)', url: 'https://support.google.com/adsense/answer/7164703' },
  adsMethods: { label: 'Google AdSense Help — Payment options available by country', url: 'https://support.google.com/adsense/answer/1714397' },
  ytTax: { label: 'YouTube Help — US tax requirements for YouTube earnings', url: 'https://support.google.com/youtube/answer/10391362' },
};

export const earningsPages: EarningsPage[] = [
  {
    slug: 'pakistan',
    country: 'Pakistan',
    seoTitle: 'YouTube Earnings in Pakistan per 1,000 Views 2027 | INVOTIC',
    seoDescription:
      'How much YouTube pays in Pakistan per 1,000 views: sourced CPM data, the math, 2027 monetization rules, AdSense payments and US tax. Free calculator.',
    h1: 'YouTube Earnings in Pakistan',
    tagline: 'Per 1,000 views · 2027 guide',
    intro:
      'What a YouTube channel can earn from ads when its viewers are in Pakistan, worked out from published CPM data and YouTube’s own revenue share. Use the calculator for your numbers, then read how monetization, payment and tax work for Pakistani creators.',
    answer:
      'Published data puts the ad CPM for viewers in Pakistan at about $0.42–$0.53. Creators keep 55% of Watch Page ad revenue, so that is roughly $0.23–$0.29 per 1,000 views, assuming one ad per view. Real earnings can be lower (views with no ad) or higher (views with several ads). Your own RPM in YouTube Studio is the true number for your channel.',
    guide: {
      checked: '1 January 2027',
      sections: [
        {
          heading: 'How much YouTube pays per 1,000 views in Pakistan',
          paragraphs: [
            'CPM data is reported by the viewer’s country, not the creator’s. Two independent data sets give these ad CPMs for viewers in each country (what advertisers pay for 1,000 ad impressions, before YouTube’s share):',
          ],
          table: countryTable,
        },
        {
          heading: 'The math: from CPM to your earnings',
          paragraphs: [
            'For ads on the Watch Page, YouTube pays creators 55% of the net revenue. So with one ad per view, 1,000 views from Pakistan earn about CPM × 55%: $0.42 × 55% ≈ $0.23 and $0.53 × 55% ≈ $0.29.',
            'The table applies the same one-ad-per-view estimate to common view counts. Views with no ad earn nothing from ads, while longer videos with mid-rolls can show more than one ad per view, so treat these as rough estimates, not a promise.',
          ],
          table: {
            head: ['Views (Pakistani audience)', 'Estimated ad earnings (one ad per view)'],
            rows: [
              ['1,000', '$0.23–$0.29'],
              ['10,000', '$2.31–$2.92'],
              ['100,000', '$23.10–$29.15'],
              ['1,000,000', '$231–$292'],
            ],
          },
        },
        {
          heading: 'Why audience country matters more than your own country',
          paragraphs: [
            'Because CPM follows the viewer’s country, views from the US are priced at US rates wherever the channel is run. With US CPMs of $11.95–$14.67 in the same two data sets, 1,000 US views, assuming one ad per view, are worth about $6.57–$8.07 to the creator: about 28 times the Pakistani figure in each data set.',
            'So the mix of countries in your audience matters a lot. You can see where your viewers are in YouTube Studio under Analytics → Audience.',
          ],
        },
        {
          heading: 'YouTube Shorts earnings in Pakistan',
          paragraphs: [
            'Shorts are paid differently. Ad revenue from the Shorts feed is pooled each month. After music licensing costs, creators get a part of the pool based on their share of engaged Shorts views, and they keep 45% of that amount.',
            'We did not find a reliable public figure for Shorts RPM with a Pakistani audience, so we do not give one. Check Shorts RPM in your own YouTube Studio. From 1 February 2027, to earn each month from the Shorts Creator Pool a channel must keep 10 million qualified Shorts views over the last 90 days.',
          ],
        },
        {
          heading: 'Can Pakistani channels join the YouTube Partner Program?',
          paragraphs: [
            'Yes. Pakistan is on YouTube’s list of countries and regions where the YouTube Partner Program is available. The 1,000-subscriber requirements are the same as everywhere else:',
          ],
          list: [
            'Until 31 January 2027: 1,000 subscribers plus either 4,000 qualified watch hours in the last 12 months or 10 million qualified Shorts views in the last 90 days.',
            'From 1 February 2027, new applicants need 1,000 subscribers plus either 8,000 qualified watch hours in the last 365 days or 20 million qualified Shorts views in the last 90 days. Channels already in the program keep their status, but must accept the updated YPP terms in YouTube Studio by 31 January 2027 to keep fully monetizing.',
            'The 500-subscriber tier (fan funding and Shopping) is not available in Pakistan: as of 1 January 2027, YouTube’s list of countries for it includes India but not Pakistan.',
          ],
        },
        {
          heading: 'How YouTube pays creators in Pakistan',
          paragraphs: [
            'YouTube earnings are paid through Google AdSense. The rules that matter:',
          ],
          list: [
            'Payment threshold: $100. Your balance must reach $100 before Google pays you.',
            'Address verification: when your balance reaches $10, you must verify your address.',
            'Timing: if your balance on the 20th of the month has reached the $100 threshold and there are no holds, the payment is issued between the 21st and 26th.',
            'Methods for Pakistan in Google’s country list: wire transfer to a bank account, cheque and Hyperwallet. EFT is not available in Pakistan.',
          ],
        },
        {
          heading: 'US tax on YouTube earnings for Pakistani creators',
          paragraphs: [
            'Google asks every creator to submit US tax info in AdSense. If you are outside the US and submit it, withholding is between 0% and 30% on earnings from US viewers only, depending on whether your country has a tax treaty with the US.',
            'If you have not submitted tax info by 10 December, Google may deduct up to 24% of your total worldwide earnings. Submitting the form avoids this. For tax in Pakistan itself, ask a qualified tax adviser.',
          ],
        },
        {
          heading: 'How to earn more from the same views',
          paragraphs: [
            'Niche also changes RPM a lot: in AIR Media-Tech’s measured data (blended across countries), median RPM ranged from $0.33 for Kids & Teens to $10.22 for Education & Science. Videos of 8 minutes or longer can also carry mid-roll ads, which gives each view more chances to show an ad.',
            'Compare niches in our CPM & RPM by Niche tool, and check how far you are from monetization with the Monetization Calculator.',
          ],
        },
      ],
      faq: [
        {
          q: 'How much does YouTube pay for 1,000 views in Pakistan?',
          a: 'Roughly $0.23–$0.29 per 1,000 views for a Pakistani audience, assuming one ad per view: published CPMs of $0.42–$0.53 (Digital Information World, Aug 2025; AIR Media-Tech, June 2025) times the creator’s 55% share. Your own RPM in YouTube Studio can be lower or higher.',
        },
        {
          q: 'How much does YouTube pay for 1 million views in Pakistan?',
          a: 'At the same rates, 1 million views from Pakistani viewers are worth roughly $231–$292 in ad earnings, assuming one ad per view. If your viewers are in the US, the same views are worth far more, because US CPMs are about $12–15.',
        },
        {
          q: 'Is the YouTube Partner Program available in Pakistan?',
          a: 'Yes. Pakistan is on YouTube’s official list of countries and regions where the program is available. The 500-subscriber tier is not available in Pakistan, so Pakistani channels follow the standard 1,000-subscriber requirements.',
        },
        {
          q: 'How do Pakistani YouTubers receive payment?',
          a: 'Through Google AdSense, once the balance reaches $100. Google’s country list shows wire transfer, cheque and Hyperwallet for Pakistan; EFT is not available. Payments are issued between the 21st and 26th of the month.',
        },
        {
          q: 'Do Pakistani YouTubers pay US tax?',
          a: 'Google may withhold US tax on earnings from US viewers, at 0–30% depending on tax treaties, once you submit US tax info in AdSense. Without tax info by 10 December, Google may deduct up to 24% of your total worldwide earnings.',
        },
      ],
      related: [
        { label: 'YouTube Revenue Calculator', href: '/tools/youtube-revenue-calculator' },
        { label: 'YouTube CPM & RPM by Niche', href: '/tools/youtube-cpm-by-niche' },
        { label: 'YouTube Monetization Calculator', href: '/tools/youtube-monetization-calculator' },
        { label: 'Talk to INVOTIC about growing your channel', href: '/contact' },
      ],
      sources: [
        SRC.airCountry,
        SRC.diw,
        SRC.ytEarnings,
        SRC.ytShorts,
        SRC_PK.yppCountries,
        SRC.ytYpp,
        SRC.ytChanges,
        SRC.ytExpanded,
        SRC_PK.adsThresholds,
        SRC_PK.adsTimeline,
        SRC_PK.adsMethods,
        SRC_PK.ytTax,
        SRC.airNiche,
        SRC.ytMidroll,
      ],
    },
  },
];

export const getEarningsPage = (slug?: string) => earningsPages.find((p) => p.slug === slug);
