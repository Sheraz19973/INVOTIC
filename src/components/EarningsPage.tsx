import { Link, useParams } from 'react-router-dom';
import { motion } from '../lib/motion';
import { ArrowLeft, Coins, MessageCircle } from 'lucide-react';
import { getEarningsPage } from '../data/earningsPages';
import { usePageSeo } from '../hooks/usePageSeo';
import NotFound from './NotFound';
import ToolGuide from './ToolGuide';
import RevenueCalculator from './tools/RevenueCalculator';

const whatsappNumber = '923484166937';

/** Country earnings guide: sourced answer, the revenue calculator, then the long-form guide. */
export default function EarningsPage() {
  const { country } = useParams();
  const page = getEarningsPage(country);

  usePageSeo(
    page ? page.seoTitle : 'YouTube Earnings | INVOTIC',
    page ? page.seoDescription : 'YouTube earnings guides.',
    `/youtube-earnings/${country ?? ''}`
  );

  if (!page) return <NotFound />;

  return (
    <div className="pt-32 pb-24 bg-brand-dark min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <Link
            to="/tools"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-brand-red text-sm font-semibold mb-8 transition-colors"
          >
            <ArrowLeft size={16} /> All tools
          </Link>

          <div className="flex items-start gap-5 mb-4">
            <div className="w-14 h-14 shrink-0 rounded-xl bg-brand-red/15 border border-brand-red/30 flex items-center justify-center">
              <Coins size={26} className="text-brand-red" />
            </div>
            <div>
              <h1 className="text-3xl md:text-5xl font-display font-bold tracking-tighter">{page.h1}</h1>
              <p className="text-brand-cyan text-sm font-semibold uppercase tracking-widest mt-2">{page.tagline}</p>
            </div>
          </div>
          <p className="text-gray-400 text-lg leading-relaxed mb-6 max-w-2xl">{page.intro}</p>

          <div className="rounded-2xl border border-brand-red/30 bg-brand-red/[0.06] p-6 mb-10">
            <p className="text-sm font-semibold text-brand-red uppercase tracking-widest mb-2">Short answer</p>
            <p className="text-gray-200 leading-relaxed">{page.answer}</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-10"
        >
          <h2 className="text-xl font-display font-bold text-white mb-6">Calculate your own earnings</h2>
          <RevenueCalculator />
        </motion.div>

        <ToolGuide guide={page.guide} />

        <div className="mt-12 rounded-2xl border border-white/10 bg-gradient-to-br from-brand-red/10 to-transparent p-8 text-center">
          <h2 className="text-2xl font-display font-bold mb-3">Want your channel to reach viewers who pay more?</h2>
          <p className="text-gray-400 mb-6 max-w-xl mx-auto">
            INVOTIC helps creators in {page.country} plan content and grow their channels. Chat with us about your channel.
          </p>
          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
              `Hi INVOTIC! I read your YouTube earnings in ${page.country} guide and want help with my channel.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-brand-red hover:bg-red-600 text-white px-8 py-3 rounded-xl font-semibold transition-all hover:scale-105"
          >
            <MessageCircle size={18} /> Chat on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
