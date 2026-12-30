import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ToolGuide as Guide } from '../data/toolGuides';

/** Long-form help under a tool: how it works, FAQ, sources and related links (all prerendered). */
export default function ToolGuide({ guide }: { guide: Guide }) {
  return (
    <div className="mt-12 space-y-10">
      {guide.sections.map((s) => (
        <section key={s.heading}>
          <h2 className="text-2xl font-display font-bold text-white mb-4">{s.heading}</h2>
          <div className="space-y-4 text-gray-300 leading-relaxed">
            {s.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {s.list && (
              <ul className="list-disc pl-6 space-y-2">
                {s.list.map((li, i) => (
                  <li key={i}>{li}</li>
                ))}
              </ul>
            )}
            {s.table && (
              <div className="overflow-x-auto rounded-xl border border-white/10">
                <table className="w-full text-sm text-left">
                  <thead className="bg-white/[0.04] text-gray-300">
                    <tr>
                      {s.table.head.map((h) => (
                        <th key={h} className="px-4 py-3 font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {s.table.rows.map((r, i) => (
                      <tr key={i} className="border-t border-white/10">
                        {r.map((c, j) => (
                          <td key={j} className={`px-4 py-3 ${j === 0 ? 'text-white' : 'text-gray-400'}`}>{c}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      ))}

      {guide.faq.length > 0 && (
        <section>
          <h2 className="text-2xl font-display font-bold text-white mb-4">Frequently asked questions</h2>
          <div className="space-y-3">
            {guide.faq.map((f) => (
              <details key={f.q} className="group rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4">
                <summary className="cursor-pointer font-semibold text-white list-none flex justify-between gap-4">
                  {f.q}
                  <span className="text-brand-red group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-gray-400 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {guide.related.length > 0 && (
        <section>
          <h2 className="text-2xl font-display font-bold text-white mb-4">Related tools and guides</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {guide.related.map((r) => (
              <Link
                key={r.href}
                to={r.href}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 text-gray-200 hover:border-brand-red/50 transition-colors"
              >
                <span>{r.label}</span>
                <ArrowRight size={16} className="text-brand-red shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {guide.sources.length > 0 && (
        <section>
          <h2 className="text-lg font-display font-bold text-white mb-3">Sources</h2>
          <ul className="space-y-1 text-sm text-gray-500">
            {guide.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-300">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-sm text-gray-500 mt-3">Last checked: {guide.checked}. By Sheraz Khan, <Link to="/about" className="underline hover:text-gray-300">INVOTIC</Link>.</p>
        </section>
      )}
    </div>
  );
}
