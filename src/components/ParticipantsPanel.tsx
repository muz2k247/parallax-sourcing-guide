import React from 'react';
import { ChevronDown, Plus } from 'lucide-react';
import { PARTICIPANT_GROUPS, SPONSOR_PERKS, ParticipantGroup } from '../data';
import { BudgetData, INCOME_GROUPS, IncomeGroup, IncomeRow, sumIncome } from '../budget';
import { AutoText } from './AutoText';

const GROUPS: { key: ParticipantGroup['category']; title: string }[] = [
  { key: 'Guests', title: 'Guests' },
  { key: 'Sponsors', title: 'Sponsors' },
  { key: 'Stalls', title: 'Stalls' },
  { key: 'Collaborators', title: 'Partners' },
  { key: 'Winners', title: 'Winners' },
  { key: 'Management', title: 'Our team & faculty' },
];

const Disclosure: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <details className="panel mt-3">
    <summary className="flex items-center gap-3 px-5 py-4 font-semibold">
      <span className="flex-1">{title}</span>
      <ChevronDown className="chevron w-4 h-4" style={{ color: 'var(--ink-soft)' }} />
    </summary>
    <div className="px-5 pb-5 text-sm">{children}</div>
  </details>
);

const ADD_LABEL: Record<IncomeGroup, string> = {
  sponsor: 'Add a sponsor',
  stall: 'Add a stall or VIP',
  registration: 'Add a registration',
};

interface Props {
  data: BudgetData;
  isAdmin: boolean;
  onChange: (income: IncomeRow[]) => void;
}

export const ParticipantsPanel: React.FC<Props> = ({ data, isAdmin, onChange }) => {
  const n = (x: number) => x.toLocaleString('en-PK');
  const soft = { color: 'var(--ink-soft)' };
  const num = (v: string) => Math.max(0, Math.round(Number(v)) || 0);

  const update = (id: string, patch: Partial<IncomeRow>) =>
    onChange(data.income.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  const remove = (row: IncomeRow) => {
    if (confirm(`Remove "${row.label}" from the income?`)) onChange(data.income.filter((r) => r.id !== row.id));
  };
  const add = (group: IncomeGroup) =>
    onChange([...data.income, { id: `income-${Date.now().toString(36)}`, label: 'New source', group, price: 0, quantity: 0 }]);

  const numberInput = (row: IncomeRow, key: 'price' | 'quantity', width: string, label: string) => (
    <input
      type="number"
      min={0}
      inputMode="numeric"
      className={`input input-num ${width}`}
      value={row[key] || ''}
      placeholder="0"
      onChange={(e) => update(row.id, { [key]: num(e.target.value) })}
      aria-label={`${label} for ${row.label}`}
    />
  );

  // participant counts tied to income rows follow whatever is in the table
  const countOf = (p: ParticipantGroup) =>
    p.incomeIds
      ? String(data.income.filter((r) => p.incomeIds!.includes(r.id)).reduce((s, r) => s + r.quantity, 0))
      : p.count;

  return (
    <>
    <section id="people" className="section">
      <h2 className="section-title">Income</h2>
      <p className="section-lead">
        {isAdmin
          ? 'Expected income in PKR. Every row here can be edited, added or removed.'
          : 'Money we expect to bring in, in PKR, before discounts.'}
      </p>

      <div className="panel mt-6 overflow-x-auto">
        <table className={`table ${isAdmin ? 'income-admin' : ''}`}>
          <thead>
            <tr>
              <th>Source</th>
              <th className="num">Price</th>
              <th className="num">Qty</th>
              <th className="num">Income</th>
            </tr>
          </thead>
          {INCOME_GROUPS.map((g) => (
            <tbody key={g.key}>
              <tr>
                <td colSpan={3} className="font-semibold">
                  {g.title}
                </td>
                <td className="num font-bold">{n(sumIncome(data.income, [g.key]))}</td>
              </tr>
              {data.income
                .filter((r) => r.group === g.key)
                .map((r) => (
                  <tr key={r.id} className="income-row" style={!isAdmin && !r.quantity ? soft : undefined}>
                    <td className="pl-4 sm:pl-6">
                      {isAdmin ? (
                        <>
                          <AutoText
                            value={r.label}
                            onChange={(e) => update(r.id, { label: e.target.value })}
                            aria-label="Income name"
                          />
                          <AutoText
                            className="text-xs"
                            style={soft}
                            value={r.note ?? ''}
                            placeholder="Add a note"
                            onChange={(e) => update(r.id, { note: e.target.value || undefined })}
                            aria-label={`Note for ${r.label}`}
                          />
                          <button type="button" className="text-xs underline cursor-pointer" style={soft} onClick={() => remove(r)}>
                            Remove
                          </button>
                        </>
                      ) : (
                        <>
                          {r.label}
                          {r.note && (
                            <div className="text-xs" style={soft}>
                              {r.note}
                            </div>
                          )}
                        </>
                      )}
                    </td>
                    <td className="num">{isAdmin ? numberInput(r, 'price', 'w-[72px] sm:w-28', 'Income price') : n(r.price)}</td>
                    <td className="num">
                      {isAdmin ? numberInput(r, 'quantity', 'w-12 sm:w-20', 'Income quantity') : r.quantity || '–'}
                    </td>
                    <td className="num">{r.quantity ? n(r.price * r.quantity) : '–'}</td>
                  </tr>
                ))}
              {isAdmin && (
                <tr>
                  <td colSpan={4}>
                    <button type="button" className="btn" onClick={() => add(g.key)}>
                      <Plus className="w-4 h-4" /> {ADD_LABEL[g.key]}
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          ))}
          <tfoot>
            <tr>
              <td colSpan={3} className="font-semibold" style={{ borderTop: '2px solid var(--rule)' }}>
                Expected income
              </td>
              <td className="num font-bold" style={{ borderTop: '2px solid var(--rule)' }}>
                {n(sumIncome(data.income))}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      <Disclosure title="What each package includes">
        <dl className="space-y-3">
          {SPONSOR_PERKS.map((p) => (
            <div key={p.name} className="flex flex-col sm:flex-row sm:gap-4">
              <dt className="sm:w-32 flex-shrink-0 font-semibold">{p.name}</dt>
              <dd style={{ color: 'var(--ink-secondary)' }}>{p.perks.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </Disclosure>

    </section>

    <section id="involved" className="section">
      <h2 className="section-title">Who's involved</h2>
      <p className="section-lead">Head counts to plan for: guests, sponsors, stalls, partners, winners and our team.</p>
      <div className="panel mt-6 p-5 text-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6">
          {GROUPS.map((g) => (
            <div key={g.key}>
              <div className="font-semibold mb-1.5">{g.title}</div>
              <ul className="space-y-1">
                {PARTICIPANT_GROUPS.filter((p) => p.category === g.key && countOf(p) !== '0').map((p) => (
                  <li key={p.group} className="flex justify-between gap-3">
                    <span style={{ color: 'var(--ink-secondary)' }}>{p.group}</span>
                    <span className="font-mono whitespace-nowrap">{countOf(p)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
    </>
  );
};
