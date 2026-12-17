export interface InfoPageMeta {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  updated: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
}

export const infoPages: InfoPageMeta[] = [
  {
    slug: 'contact',
    title: 'Contact',
    seoTitle: 'Contact INVOTIC | YouTube Automation Agency',
    seoDescription:
      'Get in touch with INVOTIC — channel help, questions about our software, and support for our free YouTube creator tools.',
    updated: '2026-10-03',
    intro: '',
    sections: [],
  },
  {
    slug: 'about',
    title: 'About INVOTIC',
    seoTitle: 'About INVOTIC | YouTube Automation Agency by Sheraz Khan',
    seoDescription:
      'INVOTIC helps YouTube creators grow and monetize their channels — agency services, AI software and free creator tools. Founded by Sheraz Khan.',
    updated: '2026-10-03',
    intro:
      'INVOTIC is a YouTube automation agency founded by Sheraz Khan. We help creators start, grow, and monetize YouTube channels — including faceless channels — with hands-on agency work, our own AI software and free tools built for creators.',
    sections: [
      {
        heading: 'What we do',
        body: [
          'YouTube automation agency: we fix monetization and policy problems and set up content systems that keep a channel growing.',
          'Software: AI tools we built and use ourselves, like InvoDub for video dubbing and InvoPost for TikTok agencies.',
          'Free creator tools: calculators, generators, and utilities (like our YouTube revenue calculator and the Speak & Translate extension) that solve real creator problems at no cost.',
          'Practical guidance: no hype, no shortcuts — just the workflows that actually work for building a channel as a system.',
        ],
      },
      {
        heading: 'Who it is for',
        body: [
          'Beginners who want to start a YouTube channel but do not want to be on camera.',
          'Creators who want to systemize scripting, production, and publishing instead of grinding video by video.',
          'Anyone curious about YouTube automation as a skill and a business model.',
        ],
      },
      {
        heading: 'Contact',
        body: [
          'Email: info@invotic.com',
          'For channel help or questions about our software, use the contact form on the homepage or message us on WhatsApp.',
        ],
      },
    ],
  },
  {
    slug: "privacy",
    title: "Privacy Policy",
    seoTitle: "Privacy Policy | INVOTIC",
    seoDescription:
      "What information INVOTIC collects through invotic.com, its subdomains, InvoDub and our other software and services, how we use it, and your rights.",
    updated: "2026-12-17",
    intro:
      "This policy explains what information INVOTIC collects through invotic.com, its subdomains, InvoDub and our other software (InvoPost, InvoMirror, InvoSpeak) and our services, and how we use it.",
    sections: [
      {
        heading: "1. Information we collect",
        body: [
          "Contact details you give us: your name, email address, WhatsApp number and message, when you use our contact form, email us or message us on WhatsApp.",
          "License details: the Machine ID that InvoDub shows, so we can activate and manage your license.",
          "Payment details: when you pay through Binance Pay, the payment is handled by Binance. We receive a payment confirmation (such as amount, date and order reference). We do not receive or store your card numbers or wallet passwords.",
          "Project files: videos, links or channel details you choose to send us for a service.",
          "Technical data: like most websites, our hosting provider may log basic data such as IP address, browser type and pages visited, for security and to keep the site working.",
        ],
      },
      {
        heading: "2. How we use it",
        body: [
          "To reply to you and provide the software, licenses and services you ask for.",
          "To confirm payments and keep records of orders.",
          "To keep our website and software secure and working.",
          "To send you messages about your order or license. We send marketing messages only if you have contacted us or agreed to hear from us, and you can ask us to stop at any time.",
        ],
      },
      {
        heading: "3. What we don’t do",
        body: [
          "We do not sell your personal information. We share it only with services we need to run the business (such as our hosting provider, email provider, WhatsApp and Binance Pay), or when the law requires it.",
        ],
      },
      {
        heading: "4. Your videos and content",
        body: [
          "InvoDub processes videos on your own computer. Files you send us for a service are used only for that work.",
        ],
      },
      {
        heading: "5. Cookies",
        body: [
          "Our website may use basic cookies or browser storage for essential functions, such as remembering a tool setting. We do not use advertising trackers on this site.",
        ],
      },
      {
        heading: "6. How long we keep data",
        body: [
          "We keep order and license records for as long as needed to support your license and for our business records. We delete other messages and files when they are no longer needed.",
        ],
      },
      {
        heading: "7. Your rights",
        body: [
          "You can ask us what information we hold about you, ask us to correct it, or ask us to delete it, by emailing info@invotic.com.",
        ],
      },
      {
        heading: "8. Children",
        body: [
          "Our products and services are not meant for children under 13, and we do not knowingly collect their information.",
        ],
      },
      {
        heading: "9. Changes",
        body: [
          "We may update this policy. The new version will be posted on this page with a new date.",
        ],
      },
      {
        heading: "10. Contact",
        body: [
          "Email: info@invotic.com",
          "WhatsApp: +92 348 4166937",
        ],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms of Service",
    seoTitle: "Terms of Service | INVOTIC",
    seoDescription:
      "The terms for using invotic.com, its subdomains and INVOTIC software, tools and services, including InvoDub licenses, payments and acceptable use.",
    updated: "2026-12-17",
    intro:
      "These terms apply to invotic.com, its subdomains (including invodub.invotic.com, invopost.invotic.com, invomirror.invotic.com and invospeak.invotic.com) and the software, tools and services offered by INVOTIC (“INVOTIC”, “we”, “us”). INVOTIC is run by Sheraz Khan from Peshawar, Pakistan. By using our website, software or services, you agree to these terms.",
    sections: [
      {
        heading: "1. What we offer",
        body: [
          "InvoDub: Windows software that dubs videos into 29 languages. It comes with a 3-day free trial with all features. After the trial, a paid license is needed.",
          "Other INVOTIC software: InvoPost, InvoMirror, InvoSpeak and future tools. Each product’s price and plan are shown on its own website before you pay.",
          "Free tools: calculators, generators and other tools on invotic.com/tools, offered free and as-is.",
          "Services for YouTube creators: channel recovery, content production, channel management, client hunting and related work. Each service is quoted separately before work starts.",
        ],
      },
      {
        heading: "2. Prices and payment",
        body: [
          "InvoDub costs US$25 for 6 months for one computer. The current price is always shown on invodub.invotic.com/pricing before you pay.",
          "Service prices are agreed with you in writing (by email or WhatsApp) before any work begins.",
          "We accept payment through Binance Pay and other methods we confirm with you before payment.",
          "All prices are in US dollars. Any fees charged by your payment provider or network are your responsibility.",
        ],
      },
      {
        heading: "3. License and activation (InvoDub)",
        body: [
          "After payment, we activate your license using the Machine ID shown in the app. One license works on one computer for the period you paid for.",
          "The license ends at the end of the paid period unless you renew it. We do not renew or charge you automatically.",
          "You may not resell, share, copy, reverse-engineer or remove the licensing of the software.",
          "The same license rules apply to our other paid software, such as InvoMirror and InvoSpeak.",
        ],
      },
      {
        heading: "4. Your content and your responsibility",
        body: [
          "You keep all rights to the videos and audio you use with our software or send to us.",
          "You must own, or have permission to use, every video, voice and piece of audio you dub or send to us. You must not use InvoDub or its voice features to copy someone’s voice without their consent, to mislead people, or to break any law or platform rule.",
          "Results from AI dubbing and our free tools can contain mistakes. Please review your output before publishing it.",
        ],
      },
      {
        heading: "5. No guarantees of results",
        body: [
          "We do our best on every job, but we cannot guarantee views, income, monetization approval, removal of copyright claims or any other platform decision. YouTube and other platforms make their own decisions.",
        ],
      },
      {
        heading: "6. Acceptable use",
        body: [
          "You must not misuse our website or software, try to break or overload it, scrape it heavily, or use it for anything illegal, abusive or fraudulent.",
        ],
      },
      {
        heading: "7. Intellectual property",
        body: [
          "The INVOTIC name, logo, website content and software belong to INVOTIC. You may link to our pages, but you may not copy large parts of them or present our tools as your own.",
        ],
      },
      {
        heading: "8. Limitation of liability",
        body: [
          "Our software, tools and website are provided “as is”. To the fullest extent the law allows, INVOTIC is not liable for indirect or lost-profit losses. Our total liability for any claim is limited to the amount you paid us for the product or service in question.",
        ],
      },
      {
        heading: "9. Refunds",
        body: [
          "Refunds are covered by our Refund Policy at invotic.com/refund-policy.",
        ],
      },
      {
        heading: "10. Changes to these terms",
        body: [
          "We may update these terms. The new version will be posted on this page with a new date.",
        ],
      },
      {
        heading: "11. Governing law",
        body: [
          "These terms are governed by the laws of Pakistan.",
        ],
      },
      {
        heading: "12. Contact",
        body: [
          "Email: info@invotic.com",
          "WhatsApp: +92 348 4166937",
        ],
      },
    ],
  },
  {
    slug: "refund-policy",
    title: "Refund Policy",
    seoTitle: "Refund Policy | INVOTIC",
    seoDescription:
      "When INVOTIC refunds InvoDub and other software licenses and services, how to ask for a refund, and how approved refunds are paid.",
    updated: "2026-12-17",
    intro:
      "This policy explains when INVOTIC gives refunds for InvoDub and our other software licenses (InvoPost, InvoMirror, InvoSpeak) and for our services, and how to ask for one.",
    sections: [
      {
        heading: "1. Try before you buy",
        body: [
          "InvoDub has a 3-day free trial with all features, so you can check that it works on your computer before you pay.",
        ],
      },
      {
        heading: "2. InvoDub licenses",
        body: [
          "Because the trial lets you test everything first, license payments are generally not refundable once the license has been activated.",
          "If InvoDub does not work on your computer and our support team cannot fix it within 7 days of your purchase, we will give you a full refund.",
          "If you were charged twice for the same license, or paid but we could not activate your license, we will refund the extra or unused payment in full.",
          "The same rules apply to licenses for our other paid software, such as InvoMirror and InvoSpeak.",
        ],
      },
      {
        heading: "3. Services",
        body: [
          "If you cancel before we start the work, you get a full refund.",
          "Once work has started, we refund the part of the work that has not been done yet, as agreed in your quote.",
          "Completed and delivered work is not refundable.",
        ],
      },
      {
        heading: "4. How to ask for a refund",
        body: [
          "Email info@invotic.com or message us on WhatsApp at +92 348 4166937 within 7 days of your payment. Include your payment reference and the reason. We reply within 3 business days.",
        ],
      },
      {
        heading: "5. How refunds are paid",
        body: [
          "Approved refunds are sent back through the same payment method you used (for example Binance Pay), in the same currency, usually within 7 business days. We cannot refund fees charged by your payment provider or network.",
        ],
      },
      {
        heading: "6. Contact",
        body: [
          "Email: info@invotic.com",
          "WhatsApp: +92 348 4166937",
        ],
      },
    ],
  },
];

export function getInfoPage(slug: string | undefined): InfoPageMeta | undefined {
  return infoPages.find((p) => p.slug === slug);
}
