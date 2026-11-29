import React, { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ORDERING_CHECKLIST } from '../data';

const STORAGE_KEY = 'parallax-checklist';

export const Checklist: React.FC = () => {
  const [done, setDone] = useState<Record<string, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
    } catch {
      return {};
    }
  });

  useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(done)), [done]);

  const count = ORDERING_CHECKLIST.filter((c) => done[c.id]).length;

  return (
    <section id="checklist" className="section">
      <h2 className="section-title">Before you order</h2>
      <p className="section-lead">
        {count} of {ORDERING_CHECKLIST.length} done. Tap a line for details. Ticks are saved on this device only.
      </p>

      <ul className="panel mt-6 divide-y divide-[var(--rule-light)]">
        {ORDERING_CHECKLIST.map((c) => {
          const checked = !!done[c.id];
          return (
            <li key={c.id} className="flex items-start gap-4 px-5 py-3.5">
              <input
                type="checkbox"
                className="w-5 h-5 mt-0.5 flex-shrink-0 cursor-pointer"
                style={{ accentColor: 'var(--good)' }}
                checked={checked}
                onChange={() => setDone({ ...done, [c.id]: !checked })}
                aria-label={c.title}
              />
              <details className="flex-1 min-w-0" open={c.highlight || undefined}>
                <summary className="flex items-center gap-3">
                  <span
                    className={`flex-1 ${checked ? 'line-through opacity-55' : ''}`}
                    style={c.highlight && !checked ? { color: 'var(--accent-gold)', fontWeight: 600 } : undefined}
                  >
                    {c.title}
                  </span>
                  <ChevronDown className="chevron w-4 h-4 flex-shrink-0" style={{ color: 'var(--ink-soft)' }} />
                </summary>
                <p className="text-sm mt-1" style={{ color: 'var(--ink-secondary)' }}>
                  {c.text}
                </p>
              </details>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
