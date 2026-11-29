import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { BudgetData, INCOME_GROUPS, isUnpriced, itemTotal, orderedCategories, pkr, sumIncome, sumItems, towardTarget } from '../budget';
import { Modal } from './Admin';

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

  const asText = () => {
    const out: string[] = [];
    out.push('PARALLAX 2026: BUDGET SUMMARY');
    out.push(`Prepared ${new Date().toLocaleDateString('en-GB', { dateStyle: 'long' })}`);
    if (hasUnsavedEdits) out.push('(Includes unsaved changes; not the official figures.)');
    out.push('');
    out.push(`Total budget: ${pkr(total)}`);
    out.push(`Expected income: ${pkr(income)}`);
    out.push(`${gapLabel}: ${gapValue} (before our contingency reserve)`);
    out.push(`Sponsorship target: ${pkr(minimum)} minimum, ${pkr(ideal)} ideal; planned toward it: ${pkr(towardTarget(data.income))}`);
    for (const g of INCOME_GROUPS) {
      out.push('');
      out.push(`INCOME, ${g.title.toUpperCase()}: ${pkr(sumIncome(data.income, [g.key]))}`);
      for (const r of data.income.filter((x) => x.group === g.key && x.quantity > 0)) {
        out.push(`  - ${r.label}: ${n(r.quantity)} × Rs. ${n(r.price)} (Rs. ${n(r.quantity * r.price)})`);
      }
    }
    if (unpriced.length) out.push(`Not priced yet: ${unpriced.map((i) => i.label).join(', ')}`);
    for (const c of cats) {
      const items = data.items.filter((i) => i.category === c);
      out.push('');
      out.push(`${c.toUpperCase()}: ${pkr(items.reduce((s, i) => s + itemTotal(i), 0))}`);
      for (const i of items) {
        out.push(`  - ${i.label}: ${n(i.quantity)} × Rs. ${n(i.unitPrice)} = Rs. ${n(itemTotal(i))}`);
        if (i.note) out.push(`      ${i.note}`);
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
          <dt className="label">Total budget</dt>
          <dd className="font-mono text-xl font-bold mt-1">{pkr(total)}</dd>
        </div>
        <div>
          <dt className="label">Expected income</dt>
          <dd className="font-mono text-xl font-bold mt-1">{pkr(income)}</dd>
          <dd className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
            sponsorship target {pkr(minimum)} to {pkr(ideal)}
          </dd>
        </div>
        <div>
          <dt className="label">{gapLabel}</dt>
          <dd className="font-mono text-xl font-bold mt-1">{gapValue}</dd>
          <dd className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
            before our contingency reserve
          </dd>
        </div>
      </dl>

      {unpriced.length > 0 && (
        <p className="text-sm mb-5" style={{ color: 'var(--accent-gold)' }}>
          Not priced yet, so not in the total: {unpriced.map((i) => i.label).join(', ')}.
        </p>
      )}

      <table className="table">
        <tbody>
          {INCOME_GROUPS.map((g) => (
            <tr key={g.key}>
              <td>Income: {g.title}</td>
              <td className="num">{pkr(sumIncome(data.income, [g.key]))}</td>
            </tr>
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
                      {i.note && (
                        <div className="text-sm" style={{ color: 'var(--ink-soft)' }}>
                          {i.note}
                        </div>
                      )}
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
