import { useState } from 'react';
import { countryCpms } from '../../data/tools';

function fmt(n: number): string {
  return n.toLocaleString('en-US', { maximumFractionDigits: 0 });
}

/** Partner share of Watch Page ad revenue (YouTube Help: partner earnings overview, answer 72902). */
const LONG_FORM_SHARE = 0.55;

type Mode = 'country' | 'rpm';

const inputCls =
  'w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white text-lg focus:outline-none focus:border-brand-red/60';
const tabCls = (on: boolean) =>
  `flex-1 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
    on ? 'bg-brand-red text-white' : 'text-gray-400 hover:text-white'
  }`;

export default function RevenueCalculator() {
  const [mode, setMode] = useState<Mode>('country');
  const [views, setViews] = useState(100000);
  const [countryIdx, setCountryIdx] = useState(2); // Pakistan
  const [cpm, setCpm] = useState(countryCpms[2].cpm);
  const [rpm, setRpm] = useState(1);
  const [rate, setRate] = useState('');
  const [currency, setCurrency] = useState('PKR');

  const effectiveRpm = mode === 'country' ? cpm * LONG_FORM_SHARE : rpm;
  const monthly = (views / 1000) * effectiveRpm;
  const low = monthly * 0.7;
  const high = monthly * 1.3;
  const fx = Number(rate) > 0 ? Number(rate) : 0;

  return (
    <div>
      <div className="flex gap-1 p-1 rounded-xl bg-black/40 border border-white/10 mb-6" role="tablist">
        <button type="button" role="tab" aria-selected={mode === 'country'} className={tabCls(mode === 'country')} onClick={() => setMode('country')}>
          Estimate by country
        </button>
        <button type="button" role="tab" aria-selected={mode === 'rpm'} className={tabCls(mode === 'rpm')} onClick={() => setMode('rpm')}>
          I know my RPM
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div>
          <label htmlFor="rc-views" className="block text-sm font-semibold text-gray-300 mb-2">
            Monthly views
          </label>
          <input
            id="rc-views"
            type="number"
            min={0}
            value={views}
            onChange={(e) => setViews(Math.max(0, Number(e.target.value) || 0))}
            className={inputCls}
          />
          <input
            type="range"
            min={0}
            max={1000000}
            step={10000}
            value={Math.min(views, 1000000)}
            onChange={(e) => setViews(Number(e.target.value))}
            aria-label="Monthly views slider"
            className="w-full mt-3 accent-brand-red"
          />
        </div>

        {mode === 'country' ? (
          <div>
            <label htmlFor="rc-country" className="block text-sm font-semibold text-gray-300 mb-2">
              Where most viewers live
            </label>
            <select
              id="rc-country"
              value={countryIdx}
              onChange={(e) => {
                const i = Number(e.target.value);
                setCountryIdx(i);
                if (i < countryCpms.length) setCpm(countryCpms[i].cpm);
              }}
              className={inputCls}
            >
              {countryCpms.map((c, i) => (
                <option key={c.country} value={i} className="bg-black">
                  {c.country} (CPM ${c.cpm.toFixed(2)})
                </option>
              ))}
              <option value={countryCpms.length} className="bg-black">
                Other / my own CPM
              </option>
            </select>
            <label htmlFor="rc-cpm" className="block text-sm font-semibold text-gray-300 mt-4 mb-2">
              CPM (USD) — ${cpm.toFixed(2)}
            </label>
            <input
              id="rc-cpm"
              type="range"
              min={0.1}
              max={30}
              step={0.01}
              value={cpm}
              onChange={(e) => {
                setCpm(Number(e.target.value));
                setCountryIdx(countryCpms.length);
              }}
              className="w-full accent-brand-red"
            />
            <p className="text-gray-500 text-xs mt-2 leading-relaxed">
              Country CPMs: AIR Media-Tech, June 2025 (3,000+ channels). Long-form only.
            </p>
          </div>
        ) : (
          <div>
            <label htmlFor="rc-rpm" className="block text-sm font-semibold text-gray-300 mb-2">
              Your RPM (USD)
            </label>
            <input
              id="rc-rpm"
              type="number"
              min={0}
              step={0.01}
              value={rpm}
              onChange={(e) => setRpm(Math.max(0, Number(e.target.value) || 0))}
              className={inputCls}
            />
            <p className="text-gray-500 text-sm mt-3 leading-relaxed">
              Find it in YouTube Studio → Analytics → Revenue. Works for long-form and Shorts (use
              your Shorts RPM for Shorts views). $1.00 is only an example — replace it with yours.
            </p>
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-brand-red/30 bg-brand-red/[0.06] p-8 text-center">
        <p className="text-gray-400 text-sm uppercase tracking-widest font-semibold mb-2">
          Estimated monthly earnings (your share)
        </p>
        <p className="text-4xl md:text-5xl font-display font-extrabold text-white mb-2">
          ${fmt(low)} – ${fmt(high)}
        </p>
        <p className="text-gray-400">
          About <span className="text-white font-semibold">${fmt(monthly * 12)}</span> a year at this pace ·
          RPM used: <span className="text-white font-semibold">${effectiveRpm.toFixed(2)}</span>
        </p>
        {fx > 0 && (
          <p className="text-gray-300 mt-3">
            ≈ {currency === 'Other' ? '' : `${currency} `}{fmt(low * fx)} – {fmt(high * fx)} a month
          </p>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-gray-400">
        <span>Show in my currency: 1 USD =</span>
        <input
          type="number"
          min={0}
          step={0.01}
          value={rate}
          placeholder="today's rate"
          onChange={(e) => setRate(e.target.value)}
          aria-label="Exchange rate"
          className="w-32 bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-brand-red/60"
        />
        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          aria-label="Currency"
          className="bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none"
        >
          {['PKR', 'INR', 'BDT', 'Other'].map((c) => (
            <option key={c} value={c} className="bg-black">
              {c === 'Other' ? 'Other currency' : c}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-8 text-gray-400 text-sm leading-relaxed space-y-3">
        <p>
          <span className="text-white font-semibold">How it works:</span>{' '}
          {mode === 'country'
            ? 'earnings = (views ÷ 1,000) × CPM × 55%. YouTube keeps 45% of long-form ad revenue. This assumes about one ad impression per view, so channels with fewer ads earn less.'
            : 'earnings = (views ÷ 1,000) × RPM. RPM is already after YouTube’s share and includes all revenue types.'}{' '}
          The range is ±30% because ad demand changes with season and audience.
        </p>
        <p className="text-gray-500">
          Planning estimates, not guarantees. Actual earnings depend on niche, audience country, how many
          views show ads, and YouTube’s rules.
        </p>
      </div>
    </div>
  );
}
