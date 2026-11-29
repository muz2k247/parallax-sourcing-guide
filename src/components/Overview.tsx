import React from 'react';
import {
  BudgetData,
  CATEGORY_COLORS,
  isUnpriced,
  itemTotal,
  moneyPoints,
  orderedCategories,
  pkr,
  sumIncome,
  sumItems,
  towardTarget,
} from '../budget';
import type { LoadState } from '../App';

interface Props {
  data: BudgetData;
  loadState: LoadState;
  isAdmin: boolean;
  onGoalChange: (goal: BudgetData['sponsorshipGoal']) => void;
  onReserveChange: (reserve: NonNullable<BudgetData['reserve']>) => void;
}

export const Overview: React.FC<Props> = ({ data, loadState, isAdmin, onGoalChange, onReserveChange }) => {
  const total = sumItems(data.items);
  const income = sumIncome(data.income);
  const registrations = sumIncome(data.income, ['registration']);
  const gap = total - income;
  const { minimum, ideal } = data.sponsorshipGoal;
  const unpriced = data.items.filter(isUnpriced).length;
  const cats = orderedCategories(data.items).map((name) => ({
    name,
    amount: data.items.filter((i) => i.category === name).reduce((s, i) => s + itemTotal(i), 0),
  }));
  const soft = { color: 'var(--ink-soft)' };
  const reserve = data.reserve ?? { low: 0, high: 0 };
  const money = moneyPoints(data);
  const open = data.items.filter((i) => i.flag);
  const amount = 'font-mono text-2xl font-bold mt-1';

  const goalInput = (label: string, value: number, key: 'minimum' | 'ideal') => (
    <label className="text-sm w-40">
      <span style={soft}>{label}</span>
      <input
        type="number"
        min={0}
        className="input input-num mt-1"
        value={value || ''}
        placeholder="0"
        onChange={(e) => onGoalChange({ ...data.sponsorshipGoal, [key]: Math.max(0, Number(e.target.value) || 0) })}
      />
    </label>
  );

  const reserveInput = (label: string, key: 'low' | 'high') => (
    <label className="text-sm w-40">
      <span style={soft}>{label}</span>
      <input
        type="number"
        min={0}
        className="input input-num mt-1"
        value={reserve[key] || ''}
        placeholder="0"
        onChange={(e) => onReserveChange({ ...reserve, [key]: Math.max(0, Number(e.target.value) || 0) })}
      />
    </label>
  );

  return (
    <section id="overview" className="pt-10 scroll-mt-28">
      <h1 className="serif text-4xl sm:text-5xl font-semibold tracking-tight leading-tight">Parallax 2026 budget</h1>
      <p className="section-lead">CSS Society event costs at a glance.</p>
      {loadState === 'loading' && (
        <p className="text-sm mt-2" style={soft}>
          Loading the latest figures…
        </p>
      )}
      {loadState === 'offline' && (
        <p className="text-sm mt-2" style={{ color: 'var(--accent-gold)' }}>
          Couldn't load the saved figures. This is the copy built into the page and may be out of date.
        </p>
      )}

      <div className="panel mt-8 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--rule)]">
        <div className="p-6">
          <div className="label">Total expenses</div>
          <div className={amount}>{pkr(total)}</div>
          <div className="text-sm" style={soft}>
            {data.items.length} items
          </div>
        </div>

        <div className="p-6">
          <div className="label">Expected income</div>
          <div className={amount}>{pkr(income)}</div>
          <div className="text-sm" style={soft}>
            {pkr(registrations)} of it from registrations
          </div>
        </div>

        <div className="p-6">
          <div className="label">{gap > 0 ? 'Still to cover' : 'Surplus'}</div>
          <div className={amount} style={{ color: gap > 0 ? 'var(--bar-kips)' : 'var(--good)' }}>
            {pkr(Math.abs(gap))}
          </div>
          <div className="text-sm" style={soft}>
            {gap > 0 && data.reserve ? `before our reserve of ${pkr(reserve.low)} to ${pkr(reserve.high)}` : 'reserve not counted'}
          </div>
        </div>
      </div>

      <p className="text-sm mt-3" style={soft}>
        Sponsorship target: {pkr(ideal)}, with {pkr(minimum)} as the bottom line. Sponsors are planned at{' '}
        {pkr(towardTarget(data.income))} (stalls and VIPs do not count toward it).
      </p>
      {isAdmin && (
        <div className="flex flex-wrap gap-3 mt-3">
          {goalInput('Bottom line', minimum, 'minimum')}
          {goalInput('Target', ideal, 'ideal')}
          {reserveInput('Reserve, from', 'low')}
          {reserveInput('Reserve, up to', 'high')}
        </div>
      )}
      {unpriced > 0 && (
        <p className="text-sm mt-1" style={{ color: 'var(--accent-gold)' }}>
          Not final: {unpriced} item{unpriced > 1 ? 's still have' : ' still has'} no price.
        </p>
      )}

      {(money.length > 0 || open.length > 0) && (
        <div className="panel mt-8 p-5 sm:p-6" style={{ borderColor: 'var(--accent-gold)' }}>
          <h2 className="font-semibold" style={{ color: 'var(--accent-gold)' }}>
            Needs attention
          </h2>
          {money.length > 0 && (
            <>
              <div className="label mt-4 mb-1.5">Money</div>
              <ul className="list-disc pl-5 space-y-1 text-sm">
                {money.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </>
          )}
          {open.length > 0 && (
            <>
              <div className="label mt-4 mb-1.5">Open items</div>
              <ul className="list-disc pl-5 space-y-1 text-sm">
                {open.map((i) => (
                  <li key={i.id}>
                    <strong>{i.label}:</strong> <span style={{ color: 'var(--ink-secondary)' }}>{i.flag}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}

      {total > 0 && (
        <div className="mt-10">
          <div className="label mb-3">Where the money goes</div>
          <div className="flex h-2.5 rounded-full overflow-hidden gap-0.5">
            {cats
              .filter((c) => c.amount > 0)
              .map((c) => (
                <div
                  key={c.name}
                  title={`${c.name}: ${pkr(c.amount)}`}
                  style={{ width: `${(c.amount / total) * 100}%`, backgroundColor: CATEGORY_COLORS[c.name] ?? 'var(--ink-soft)' }}
                />
              ))}
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 mt-3 text-sm">
            {cats.map((c) => (
              <li key={c.name} className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: CATEGORY_COLORS[c.name] ?? 'var(--ink-soft)' }} />
                <span style={{ color: 'var(--ink-secondary)' }}>{c.name}</span>
                <span className="font-mono">{Math.round((c.amount / total) * 100)}%</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
};
