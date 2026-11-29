import React from 'react';

// A note is plain text. Lines starting with "- " are shown as a list, and a line written as
// "- Faculty: 20" or "- Faculty: 20 (detail)" shows its count in a column of its own.
const COUNTED = /^- (.+?): (\d+)(?: \((.*)\))?$/;

/** The sum of a note's list, or null unless every list line carries a count. */
export function breakdownTotal(text = ''): number | null {
  const lines = text.split('\n').filter((l) => l.startsWith('- '));
  const matches = lines.map((l) => l.trim().match(COUNTED));
  if (!lines.length || matches.some((m) => !m)) return null;
  return matches.reduce((s, m) => s + Number(m![2]), 0);
}

export const NoteText: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
  const blocks: { list: boolean; lines: string[] }[] = [];
  for (const line of text.split('\n').map((l) => l.trim()).filter(Boolean)) {
    const list = line.startsWith('- ');
    const last = blocks[blocks.length - 1];
    if (last && list && last.list) last.lines.push(line);
    else blocks.push({ list, lines: [line] });
  }

  return (
    <div className={`space-y-1.5 ${className}`} style={{ color: 'var(--ink-soft)' }}>
      {blocks.map((b, i) =>
        b.list ? (
          <ul key={i} className="max-w-md">
            {b.lines.map((line, j) => {
              const m = line.match(COUNTED);
              return (
                <li key={j} className="flex justify-between gap-4 py-0.5 border-b" style={{ borderColor: 'var(--rule-light)' }}>
                  <span>
                    {m ? m[1] : line.slice(2)}
                    {m?.[3] && <span className="block text-xs">{m[3]}</span>}
                  </span>
                  {m && <span className="font-mono">{m[2]}</span>}
                </li>
              );
            })}
          </ul>
        ) : (
          <p key={i}>{b.lines[0]}</p>
        )
      )}
    </div>
  );
};
