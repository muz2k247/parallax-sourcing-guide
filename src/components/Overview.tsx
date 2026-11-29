import React from 'react';
import {
  BudgetData,
  CATEGORY_COLORS,
  isUnpriced,
  itemTotal,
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
}

export const Overview: React.FC<Props> = ({ data, loadState, isAdmin, onGoalChange }) => {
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
          <div className="label">Total budget</div>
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
            before our contingency reserve
          </div>
        </div>
      </div>

      <p className="text-sm mt-3" style={soft}>
        Sponsorship target: {pkr(minimum)} minimum, {pkr(ideal)} ideal. Sponsors, stalls and VIPs are planned at{' '}
        {pkr(towardTarget(data.income))}.
      </p>
      {isAdmin && (
        <div className="flex flex-wrap gap-3 mt-3">
          {goalInput('Target minimum', minimum, 'minimum')}
          {goalInput('Target ideal', ideal, 'ideal')}
        </div>
      )}
      {unpriced > 0 && (
        <p className="text-sm mt-1" style={{ color: 'var(--accent-gold)' }}>
          Not final: {unpriced} item{unpriced > 1 ? 's still have' : ' still has'} no price.
        </p>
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
