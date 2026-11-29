import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { BudgetData, INCOME_GROUPS, isUnpriced, itemTotal, moneyPoints, orderedCategories, pkr, sumIncome, sumItems, towardTarget } from '../budget';
import { Modal } from './Admin';
import { NoteText } from './NoteText';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  data: BudgetData;
  hasUnsavedEdits: boolean;
}

export const VerifiedSummaryModal: React.FC<Props> = ({ isOpen, onClose, data, hasUnsavedEdits }) => {
  const [copied, setCopied] = useState(false);

  const total = sumItems(data.items);
  const { minimum, ideal } = data.sponsorshipGoal;
  const cats = orderedCategories(data.items);
  const unpriced = data.items.filter(isUnpriced);
  const income = sumIncome(data.income);
  const gapLabel = total > income ? 'Still to cover' : 'Surplus';
  const gapValue = pkr(Math.abs(total - income));
  const n = (x: number) => x.toLocaleString('en-PK');
  const attention = [...moneyPoints(data), ...data.items.filter((i) => i.flag).map((i) => `${i.label}: ${i.flag}`)];
  const indented = (note: string) => note.split('\n').map((l) => `      ${l}`).join('\n');

  const asText = () => {
    const out: string[] = [];
    out.push('PARALLAX 2026: BUDGET SUMMARY');
    out.push(`Prepared ${new Date().toLocaleDateString('en-GB', { dateStyle: 'long' })}`);
    if (hasUnsavedEdits) out.push('(Includes unsaved changes; not the official figures.)');
    out.push('');
    out.push(`Total expenses: ${pkr(total)}`);
    out.push(`Expected income: ${pkr(income)}`);
    out.push(`${gapLabel}: ${gapValue} (reserve not counted)`);
    if (data.reserve) out.push(`Reserve: ${pkr(data.reserve.low)} to ${pkr(data.reserve.high)}`);
    out.push(`Sponsorship target: ${pkr(ideal)} (bottom line ${pkr(minimum)}); sponsors planned: ${pkr(towardTarget(data.income))}`);
    if (attention.length) out.push('', 'NEEDS ATTENTION', ...attention.map((a) => `  - ${a}`));
    for (const g of INCOME_GROUPS) {
      out.push('');
      out.push(`INCOME, ${g.title.toUpperCase()}: ${pkr(sumIncome(data.income, [g.key]))}`);
      for (const r of data.income.filter((x) => x.group === g.key && x.quantity > 0)) {
        out.push(`  - ${r.label}: ${n(r.quantity)} × Rs. ${n(r.price)} (Rs. ${n(r.quantity * r.price)})`);
        if (r.note) out.push(indented(r.note));
      }
    }
    if (unpriced.length) out.push(`Not priced yet: ${unpriced.map((i) => i.label).join(', ')}`);
    for (const c of cats) {
      const items = data.items.filter((i) => i.category === c);
      out.push('');
      out.push(`${c.toUpperCase()}: ${pkr(items.reduce((s, i) => s + itemTotal(i), 0))}`);
      for (const i of items) {
        out.push(`  - ${i.label}: ${n(i.quantity)} × Rs. ${n(i.unitPrice)} = Rs. ${n(itemTotal(i))}`);
        if (i.note) out.push(indented(i.note));
      }
    }
    return out.join('\n');
  };

  const copy = async () => {
    await navigator.clipboard.writeText(asText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Modal
      open={isOpen}
      onClose={onClose}
      title="Budget summary"
      width="max-w-2xl"
      actions={
        <button type="button" className="btn btn-primary" onClick={copy}>
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied' : 'Copy as text'}
        </button>
      }
    >
      {hasUnsavedEdits && (
        <p
          className="text-sm p-3 rounded-lg border mb-5"
          style={{ backgroundColor: 'var(--accent-gold-dim)', borderColor: 'var(--accent-gold)' }}
        >
          This includes numbers changed on this screen that are not saved. It is not the official budget.
        </p>
      )}

      <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div>
          <dt className="label">Total expenses</dt>
          <dd className="font-mono text-xl font-bold mt-1">{pkr(total)}</dd>
        </div>
        <div>
          <dt className="label">Expected income</dt>
          <dd className="font-mono text-xl font-bold mt-1">{pkr(income)}</dd>
          <dd className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
            sponsors {pkr(towardTarget(data.income))} of a {pkr(ideal)} target
          </dd>
        </div>
        <div>
          <dt className="label">{gapLabel}</dt>
          <dd className="font-mono text-xl font-bold mt-1">{gapValue}</dd>
          <dd className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
            reserve not counted
          </dd>
        </div>
      </dl>

      {unpriced.length > 0 && (
        <p className="text-sm mb-5" style={{ color: 'var(--accent-gold)' }}>
          Not priced yet, so not in the total: {unpriced.map((i) => i.label).join(', ')}.
        </p>
      )}

      {attention.length > 0 && (
        <div className="mb-5 text-sm">
          <div className="label mb-1.5">Needs attention</div>
          <ul className="list-disc pl-5 space-y-1">
            {attention.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      )}

      <table className="table">
        <tbody>
          {INCOME_GROUPS.map((g) => (
            <React.Fragment key={g.key}>
              <tr>
                <td className="font-semibold">Income: {g.title}</td>
                <td className="num font-semibold">{pkr(sumIncome(data.income, [g.key]))}</td>
              </tr>
              {data.income
                .filter((r) => r.group === g.key && r.quantity > 0)
                .map((r) => (
                  <tr key={r.id}>
                    <td>
                      {r.label}
                      <span className="text-sm" style={{ color: 'var(--ink-soft)' }}>
                        {' '}
                        · {n(r.quantity)} × Rs. {n(r.price)}
                      </span>
                      {r.note && <NoteText text={r.note} className="text-sm" />}
                    </td>
                    <td className="num">{pkr(r.quantity * r.price)}</td>
                  </tr>
                ))}
            </React.Fragment>
          ))}
          {cats.map((c) => {
            const items = data.items.filter((i) => i.category === c);
            return (
              <React.Fragment key={c}>
                <tr>
                  <td className="font-semibold pt-5" style={{ borderBottom: '1px solid var(--rule)' }}>
                    {c}
                  </td>
                  <td className="num font-semibold pt-5" style={{ borderBottom: '1px solid var(--rule)' }}>
                    {pkr(items.reduce((s, i) => s + itemTotal(i), 0))}
                  </td>
                </tr>
                {items.map((i) => (
                  <tr key={i.id}>
                    <td>
                      {i.label}
                      <span className="text-sm" style={{ color: 'var(--ink-soft)' }}>
                        {' '}
                        · {n(i.quantity)} × Rs. {n(i.unitPrice)}
                      </span>
                      {i.note && <NoteText text={i.note} className="text-sm" />}
                    </td>
                    <td className="num">{pkr(itemTotal(i))}</td>
                  </tr>
                ))}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </Modal>
  );
};
