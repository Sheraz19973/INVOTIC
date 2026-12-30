import { useState } from 'react';
import { nicheCpms } from '../../data/tools';

function fmt(n: number): string {
  return n.toLocaleString('en-US', { maximumFractionDigits: 0 });
}

export default function CpmByNiche() {
  const [nicheIdx, setNicheIdx] = useState(0);
  const [views, setViews] = useState(100000);
  const niche = nicheCpms[nicheIdx];
  const scale = 20;

  const lowEarn = (views / 1000) * niche.rpmLow;
  const midEarn = (views / 1000) * niche.rpm;
  const highEarn = (views / 1000) * niche.rpmHigh;

  return (
    <div>
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div>
          <label htmlFor="cpm-niche" className="block text-sm font-semibold text-gray-300 mb-2">Your niche</label>
          <select
            id="cpm-niche"
            value={nicheIdx}
            onChange={(e) => setNicheIdx(Number(e.target.value))}
            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-red/60"
          >
            {nicheCpms.map((n, i) => (
              <option key={n.niche} value={i} className="bg-black">
                {n.niche}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="cpm-views" className="block text-sm font-semibold text-gray-300 mb-2">Monthly views</label>
          <input
            id="cpm-views"
            type="number"
            min={0}
            value={views}
            onChange={(e) => setViews(Math.max(0, Number(e.target.value) || 0))}
            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-red/60"
          />
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 mb-6">
        <p className="text-gray-400 text-sm uppercase tracking-widest font-semibold mb-3">
          Measured RPM — {niche.niche}
        </p>
        <div className="flex flex-wrap items-end gap-x-3 gap-y-1 mb-4">
          <span className="text-4xl font-display font-extrabold text-white">${niche.rpm.toFixed(2)}</span>
          <span className="text-gray-400 mb-1">median · middle half ${niche.rpmLow.toFixed(2)}–${niche.rpmHigh.toFixed(2)}</span>
        </div>
        <div className="h-3 rounded-full bg-white/5 border border-white/10 relative overflow-hidden">
          <div
            className="absolute inset-y-0 bg-brand-red/70 rounded-full"
            style={{
              left: `${(Math.min(niche.rpmLow, scale) / scale) * 100}%`,
              width: `${((Math.min(niche.rpmHigh, scale) - Math.min(niche.rpmLow, scale)) / scale) * 100}%`,
            }}
          />
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-2">
          <span>$0</span>
          <span>$20 RPM</span>
        </div>
        <div className="grid sm:grid-cols-2 gap-3 mt-6 text-sm">
          <p className="text-gray-400">
            Measured Studio CPM: <span className="text-white font-semibold">${niche.studioCpm.toFixed(2)}</span>
          </p>
          <p className="text-gray-400">
            Advertiser CPM range: <span className="text-white font-semibold">{niche.advertiserCpm ?? 'not covered'}</span>
          </p>
        </div>
        {niche.smallSample && (
          <p className="text-amber-300/80 text-xs mt-3">
            Only 3 channels measured in this niche — treat the measured figures as directional.
          </p>
        )}
      </div>

      <div className="rounded-2xl border border-brand-red/30 bg-brand-red/[0.06] p-8 text-center">
        <p className="text-gray-400 text-sm uppercase tracking-widest font-semibold mb-2">
          Estimated monthly earnings at {fmt(views)} views
        </p>
        <p className="text-4xl md:text-5xl font-display font-extrabold text-white">
          ${fmt(lowEarn)} – ${fmt(highEarn)}
        </p>
        <p className="text-gray-400 mt-2">Median channel: about ${fmt(midEarn)}</p>
      </div>

      <div className="mt-8">
        <h2 className="text-lg font-display font-bold text-white mb-4">All niches at a glance</h2>
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-sm text-left">
            <thead className="bg-white/[0.04] text-gray-300">
              <tr>
                <th className="px-4 py-3 font-semibold">Niche</th>
                <th className="px-4 py-3 font-semibold">Median RPM</th>
                <th className="px-4 py-3 font-semibold">Middle half</th>
                <th className="px-4 py-3 font-semibold">Studio CPM</th>
                <th className="px-4 py-3 font-semibold">Advertiser CPM</th>
              </tr>
            </thead>
            <tbody>
              {nicheCpms.map((n, i) => (
                <tr
                  key={n.niche}
                  onClick={() => setNicheIdx(i)}
                  className={`border-t border-white/10 cursor-pointer ${i === nicheIdx ? 'bg-brand-red/[0.08]' : 'hover:bg-white/[0.03]'}`}
                >
                  <td className="px-4 py-3 text-white">{n.niche}{n.smallSample ? ' *' : ''}</td>
                  <td className="px-4 py-3 text-gray-300 font-mono">${n.rpm.toFixed(2)}</td>
                  <td className="px-4 py-3 text-gray-400 font-mono">${n.rpmLow.toFixed(2)}–{n.rpmHigh.toFixed(2)}</td>
                  <td className="px-4 py-3 text-gray-400 font-mono">${n.studioCpm.toFixed(2)}</td>
                  <td className="px-4 py-3 text-gray-400">{n.advertiserCpm ?? '—'}</td>
                </tr>
              ))}
              <tr className="border-t border-white/10">
                <td className="px-4 py-3 text-white">Travel</td>
                <td className="px-4 py-3 text-gray-500" colSpan={3}>not measured</td>
                <td className="px-4 py-3 text-gray-400">$4–14</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-gray-500 text-xs leading-relaxed">
          Measured columns: AIR Media-Tech, 300 monetized channels, May 2025–May 2026 (medians from YouTube
          Studio). Advertiser CPM: vidIQ ranges, April 2026. * fewer than 10 channels measured.
        </p>
      </div>
    </div>
  );
}
