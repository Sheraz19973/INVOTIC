import { useState } from 'react';

/**
 * YPP thresholds (YouTube Help answers 72851 and 12843009, checked 30 Dec 2026).
 * "today" = thresholds until 31 Jan 2027; "y2027" = thresholds for new applicants from 1 Feb 2027.
 */
const RULES = {
  today: { label: 'Rules until 31 Jan 2027', hours: 4000, shorts: 10_000_000 },
  y2027: { label: 'Rules from 1 Feb 2027', hours: 8000, shorts: 20_000_000 },
} as const;
type RuleKey = keyof typeof RULES;
const SUBS = 1000;

function Progress({ label, current, target, unit }: { label: string; current: number; target: number; unit: string }) {
  const pct = Math.min(100, (current / target) * 100);
  const done = current >= target;
  return (
    <div className="mb-6">
      <div className="flex justify-between gap-4 text-sm mb-2">
        <span className="font-semibold text-gray-300">{label}</span>
        <span className={`text-right ${done ? 'text-green-400 font-semibold' : 'text-gray-400'}`}>
          {current.toLocaleString()} / {target.toLocaleString()} {unit}
          {done ? ' ✓' : ''}
        </span>
      </div>
      <div className="h-3 rounded-full bg-white/5 border border-white/10 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${done ? 'bg-green-500' : 'bg-brand-red'}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

const num = (v: string) => Math.max(0, Number(v) || 0);
const months = (m: number) =>
  !isFinite(m) ? 'Not at this pace' : m < 1 ? 'Under a month' : `~${Math.ceil(m)} month${Math.ceil(m) === 1 ? '' : 's'}`;

export default function MonetizationCalculator() {
  const [rule, setRule] = useState<RuleKey>('y2027');
  const [subs, setSubs] = useState('350');
  const [subsPerMonth, setSubsPerMonth] = useState('120');
  const [hours, setHours] = useState('900');
  const [uploadsPerMonth, setUploadsPerMonth] = useState('8');
  const [viewsPerVideo, setViewsPerVideo] = useState('2500');
  const [avgMinutes, setAvgMinutes] = useState('4');
  const [shortsViews, setShortsViews] = useState('0');

  const r = RULES[rule];
  const s = num(subs);
  const spm = num(subsPerMonth);
  const h = num(hours);
  const sv = num(shortsViews);
  const monthlyHours = num(uploadsPerMonth) * num(viewsPerVideo) * (num(avgMinutes) / 60);

  const monthsToSubs = s >= SUBS ? 0 : spm > 0 ? (SUBS - s) / spm : Infinity;
  const monthsToHours = h >= r.hours ? 0 : monthlyHours > 0 ? (r.hours - h) / monthlyHours : Infinity;
  const total = Math.max(monthsToSubs, monthsToHours);
  const readyLong = s >= SUBS && h >= r.hours;
  const readyShorts = s >= SUBS && sv >= r.shorts;
  const ready = readyLong || readyShorts;
  const hasPace = spm > 0 || s >= SUBS;

  const inputCls =
    'w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-red/60';
  const field = (label: string, value: string, set: (v: string) => void, step?: string) => (
    <div>
      <label className="block text-sm font-semibold text-gray-300 mb-2">{label}</label>
      <input type="number" min={0} step={step} value={value} onChange={(e) => set(e.target.value)} className={inputCls} />
    </div>
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-8" role="radiogroup" aria-label="Which YPP rules">
        {(Object.keys(RULES) as RuleKey[]).map((k) => (
          <button
            key={k}
            type="button"
            role="radio"
            aria-checked={rule === k}
            onClick={() => setRule(k)}
            className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
              rule === k ? 'bg-brand-red border-brand-red text-white' : 'border-white/15 text-gray-300 hover:border-white/40'
            }`}
          >
            {RULES[k].label}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {field('Current subscribers', subs, setSubs)}
        {field('New subs per month', subsPerMonth, setSubsPerMonth)}
        {field(rule === 'today' ? 'Watch hours (last 12 months)' : 'Watch hours (last 365 days)', hours, setHours)}
        {field('Long videos per month', uploadsPerMonth, setUploadsPerMonth)}
        {field('Avg views per long video', viewsPerVideo, setViewsPerVideo)}
        {field('Avg view duration (min)', avgMinutes, setAvgMinutes, '0.5')}
        {field('Shorts views (last 90 days, optional)', shortsViews, setShortsViews)}
      </div>

      <Progress label="Subscribers" current={s} target={SUBS} unit="subs" />
      <Progress label="Watch hours" current={h} target={r.hours} unit="hours" />
      <Progress label="Or: Shorts views" current={sv} target={r.shorts} unit="views" />

      <div className="rounded-2xl border border-brand-red/30 bg-brand-red/[0.06] p-8 text-center">
        {ready ? (
          <>
            <p className="text-3xl font-display font-extrabold text-green-400 mb-2">You meet the numbers</p>
            <p className="text-gray-400">
              You meet the {readyLong ? 'subscriber and watch-hour' : 'subscriber and Shorts-view'} thresholds {rule === 'today' ? 'under the current rules' : 'under the 1 February 2027 rules'}.
              YouTube also reviews your channel against its policies before you are accepted.
            </p>
          </>
        ) : !hasPace && monthlyHours === 0 ? (
          <p className="text-gray-400">Enter your numbers above to estimate your timeline.</p>
        ) : (
          <>
            <p className="text-gray-400 text-sm uppercase tracking-widest font-semibold mb-2">Estimated time to the long-form threshold</p>
            <p className="text-4xl md:text-5xl font-display font-extrabold text-white mb-2">{months(total)}</p>
            <p className="text-gray-400">
              Subscribers: {months(monthsToSubs)} · Watch hours: {months(monthsToHours)} · at{' '}
              {Math.round(monthlyHours).toLocaleString()} watch hours a month
            </p>
          </>
        )}
      </div>

      <div className="mt-8 text-gray-400 text-sm leading-relaxed space-y-3">
        <p>
          <span className="text-white font-semibold">How it works:</span> monthly watch hours = long videos per month ×
          average views × average view duration. We project the subscriber and watch-hour finish lines from your pace
          and show the slower one. Pick the rules for when you expect to apply.
        </p>
        <p className="text-gray-500">
          Estimates only: growth is rarely steady, and the watch-hour window is rolling, so older hours drop out. Shorts
          views do not count toward watch hours; they are a separate path.
        </p>
      </div>
    </div>
  );
}
