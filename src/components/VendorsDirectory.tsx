import React from 'react';
import { SUPPLIERS, SUPPLIERS_CHECKED_ON } from '../data';
import { ExternalLink, ChevronDown } from 'lucide-react';

export const VendorsDirectory: React.FC = () => (
  <div>
    <p className="text-sm mb-4" style={{ color: 'var(--ink-secondary)' }}>
      Listed from most to least trustworthy. This is our judgement from what each website says about itself, not a
      review of their work. Checked on {SUPPLIERS_CHECKED_ON}; confirm before ordering.
    </p>

    <ol className="divide-y divide-[var(--rule-light)] border-t" style={{ borderColor: 'var(--rule-light)' }}>
      {SUPPLIERS.map((s, index) => (
        <li key={s.id}>
          <details>
            <summary className="flex items-center gap-4 py-3">
              <span className="font-mono text-sm w-5 text-right" style={{ color: 'var(--ink-soft)' }}>
                {index + 1}
              </span>
              <span className="flex-1 min-w-0">
                <span className="block font-semibold">{s.name}</span>
                <span className="block text-sm" style={{ color: 'var(--ink-soft)' }}>
                  {s.sells}
                </span>
              </span>
              {s.status === 'unchecked' && <span className="chip">Not checked</span>}
              <ChevronDown className="chevron w-4 h-4 flex-shrink-0" style={{ color: 'var(--ink-soft)' }} />
            </summary>

            <div className="pl-9 pb-5 space-y-3 text-sm">
              <p style={{ color: 'var(--ink-secondary)' }}>{s.why}</p>

              <dl className="space-y-1.5">
                {[
                  ...s.prices.map((p) => [p.item, p.price]),
                  ['Location', s.location],
                  ['Time needed', s.turnaround],
                  ['Minimum order', s.minimumOrder],
                  ['Payment', s.payment],
                  ['Note', s.note],
                ].map(([label, value]) =>
                  value ? (
                    <div key={label} className="flex flex-col sm:flex-row sm:gap-4">
                      <dt className="sm:w-52 flex-shrink-0" style={{ color: 'var(--ink-soft)' }}>
                        {label}
                      </dt>
                      <dd>{value}</dd>
                    </div>
                  ) : null
                )}
              </dl>

              <a href={s.url} target="_blank" rel="noopener noreferrer" className="btn">
                Visit website <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </details>
        </li>
      ))}
    </ol>
  </div>
);
