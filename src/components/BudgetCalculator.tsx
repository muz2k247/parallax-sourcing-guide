import React, { useState } from 'react';
import { Plus, RotateCcw, Trash2, AlertTriangle } from 'lucide-react';
import {
  BudgetData,
  BudgetItem,
  CATEGORIES,
  CATEGORY_COLORS,
  isUnpriced,
  itemTotal,
  orderedCategories,
  pkr,
  STALL_ITEM_ID,
  stallDaysNeeded,
  sumItems,
} from '../budget';
import { AutoText } from './AutoText';
import { breakdownTotal, NoteText } from './NoteText';

interface Props {
  data: BudgetData;
  official: BudgetData;
  isAdmin: boolean;
  isDirty: boolean;
  onChange: (data: BudgetData) => void;
  onReset: () => void;
}

const ROW =
  'flex flex-wrap sm:grid sm:grid-cols-[minmax(0,1fr)_112px_72px_96px_28px] gap-x-3 gap-y-2 items-start px-4 sm:px-5';
const EMPTY = { label: '', category: 'Other', unitPrice: 0, quantity: 1 };

export const BudgetCalculator: React.FC<Props> = ({ data, official, isAdmin, isDirty, onChange, onReset }) => {
  const [adding, setAdding] = useState(false);
  const [showNotes, setShowNotes] = useState(true);
  const [form, setForm] = useState(EMPTY);

  const officialById = new Map<string, BudgetItem>(official.items.map((i) => [i.id, i]));
  const soft = { color: 'var(--ink-soft)' };
  const num = (v: string) => Math.max(0, Math.round(Number(v)) || 0);
  const plain = (n: number) => n.toLocaleString('en-PK');
  const stallDays = stallDaysNeeded(data.income);

  const updateItem = (id: string, patch: Partial<BudgetItem>) =>
    onChange({ ...data, items: data.items.map((i) => (i.id === id ? { ...i, ...patch } : i)) });

  const removeItem = (id: string) => onChange({ ...data, items: data.items.filter((i) => i.id !== id) });

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.label.trim()) return;
    const slug = form.label.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40);
    onChange({
      ...data,
      items: [...data.items, { id: `${slug}-${Date.now().toString(36)}`, ...form, label: form.label.trim() }],
    });
    setForm(EMPTY);
    setAdding(false);
  };

  const numberCell = (item: BudgetItem, key: 'unitPrice' | 'quantity', className: string, ariaLabel: string) => {
    const off = officialById.get(item.id);
    const edited = !off || off[key] !== item[key];
    return (
      <label className={`flex items-center gap-2 sm:order-none sm:w-auto ${className}`}>
        {key === 'quantity' && (
          <span className="sm:hidden" style={soft}>
            ×
          </span>
        )}
        <input
          type="number"
          min={0}
          inputMode="numeric"
          className="input input-num"
          style={edited ? { borderColor: 'var(--accent-gold)' } : undefined}
          title={off && edited ? `Official: ${plain(off[key])}` : undefined}
          value={item[key] || ''}
          placeholder="0"
          onChange={(e) => updateItem(item.id, { [key]: num(e.target.value) })}
          aria-label={ariaLabel}
        />
      </label>
    );
  };

  return (
    <section id="budget" className="section">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="section-title">Expenses</h2>
          <p className="section-lead">
            {isAdmin ? (
              <>
                You are editing the official budget. Press <strong>Save for everyone</strong> when done.
              </>
            ) : (
              <>
                Try your own numbers.{' '}
                <strong style={{ color: 'var(--accent-gold)' }}>Your changes are discarded when you reload the page.</strong>
              </>
            )}
          </p>
        </div>
        <button type="button" className="btn flex-shrink-0" onClick={() => setShowNotes(!showNotes)} aria-pressed={showNotes}>
          {showNotes ? 'Hide notes' : 'Show notes'}
        </button>
      </div>

      {!isAdmin && isDirty && (
        <button type="button" className="btn mt-4" onClick={onReset}>
          <RotateCcw className="w-4 h-4" /> Back to official figures
        </button>
      )}

      <div className="panel mt-6 overflow-hidden">
        <div className={`${ROW} hidden sm:grid py-3 text-xs font-semibold rule-b`} style={soft}>
          <span>Item</span>
          <span className="text-right">Unit price</span>
          <span className="text-right">Qty</span>
          <span className="text-right">Total (PKR)</span>
          <span />
        </div>

        {orderedCategories(data.items).map((cat) => {
          const items = data.items.filter((i) => i.category === cat);
          return (
            <div key={cat}>
              <div className="flex items-center gap-2.5 px-4 sm:px-5 pt-6 pb-2">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: CATEGORY_COLORS[cat] ?? 'var(--ink-soft)' }} />
                <h3 className="font-semibold flex-1">{cat}</h3>
                <span className="font-mono text-sm" style={soft}>
                  {pkr(items.reduce((s, i) => s + itemTotal(i), 0))}
                </span>
              </div>

              <ul>
                {items.map((item) => {
                  const canDelete = isAdmin || !officialById.has(item.id);
                  return (
                    <li key={item.id} className={`${ROW} py-2.5 border-t`} style={{ borderColor: 'var(--rule-light)' }}>
                      <div className="order-1 sm:order-none w-[calc(100%-108px)] sm:w-auto min-w-0 sm:pt-1.5">
                        {isAdmin ? (
                          <AutoText
                            value={item.label}
                            onChange={(e) => updateItem(item.id, { label: e.target.value })}
                            aria-label="Item name"
                          />
                        ) : (
                          <div>{item.label}</div>
                        )}
                        {isUnpriced(item) && (
                          <div className="text-xs" style={{ color: 'var(--accent-gold)' }}>
                            No price yet
                          </div>
                        )}
                        {item.id === STALL_ITEM_ID && stallDays > 0 && item.quantity !== stallDays && (
                          <div className="text-xs mt-0.5" style={{ color: 'var(--accent-gold)' }}>
                            The planned stalls need {stallDays} stall-days.{' '}
                            <button type="button" className="underline cursor-pointer" onClick={() => updateItem(item.id, { quantity: stallDays })}>
                              Use {stallDays}
                            </button>
                          </div>
                        )}
                        {breakdownTotal(item.note) !== null && breakdownTotal(item.note) !== item.quantity && (
                          <div className="text-xs mt-0.5" style={{ color: 'var(--accent-gold)' }}>
                            The breakdown adds to {breakdownTotal(item.note)}, but the quantity is {item.quantity}.
                          </div>
                        )}
                        {item.flag && (
                          <div className="text-xs mt-0.5 flex gap-1.5" style={{ color: 'var(--accent-gold)' }}>
                            <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                            {item.flag}
                          </div>
                        )}
                        {showNotes && isAdmin && (
                          <AutoText
                            className="text-sm"
                            style={{ color: 'var(--accent-gold)' }}
                            value={item.flag ?? ''}
                            placeholder="Add a warning (optional)"
                            onChange={(e) => updateItem(item.id, { flag: e.target.value || undefined })}
                            aria-label={`Warning for ${item.label}`}
                          />
                        )}
                        {showNotes &&
                          (isAdmin ? (
                            <AutoText
                              multiline
                              className="text-sm"
                              style={{ color: 'var(--ink-secondary)' }}
                              value={item.note ?? ''}
                              placeholder="Add a note. Lines like '- Faculty: 20' become a list"
                              onChange={(e) => updateItem(item.id, { note: e.target.value || undefined })}
                              aria-label="Item note"
                            />
                          ) : (
                            item.note && <NoteText text={item.note} className="text-sm mt-1" />
                          ))}
                      </div>

                      {numberCell(item, 'unitPrice', 'order-3 w-28', `Unit price for ${item.label}`)}
                      {numberCell(item, 'quantity', 'order-4 w-24', `Quantity for ${item.label}`)}

                      <div className="num font-semibold sm:pt-1.5 order-2 sm:order-none w-24 sm:w-auto">{plain(itemTotal(item))}</div>

                      <div className={`order-5 sm:order-none ml-auto sm:ml-0 sm:pt-1 justify-end ${canDelete ? 'flex' : 'hidden sm:flex'}`}>
                        {canDelete && (
                          <button
                            type="button"
                            className="p-1.5 rounded-md cursor-pointer opacity-60 hover:opacity-100 hover:text-red-500"
                            onClick={() => {
                              if (!isAdmin || confirm(`Remove "${item.label}" from the budget?`)) removeItem(item.id);
                            }}
                            aria-label={`Remove ${item.label}`}
                            title="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}

        <div className="flex items-baseline justify-between px-4 sm:px-5 py-4 border-t-2" style={{ borderColor: 'var(--rule)' }}>
          <span className="font-semibold">Total</span>
          <span id="budget-total" className="font-mono text-2xl font-bold">
            {pkr(sumItems(data.items))}
          </span>
        </div>
      </div>

      <div className="mt-4">
        {!adding ? (
          <button type="button" className="btn" onClick={() => setAdding(true)}>
            <Plus className="w-4 h-4" /> Add an item
          </button>
        ) : (
          <form onSubmit={addItem} className="panel p-5">
            <div className="grid grid-cols-1 sm:grid-cols-[2fr_1.4fr_1fr_0.7fr] gap-3 text-sm">
              <label>
                <span style={soft}>Name</span>
                <input
                  className="input mt-1"
                  required
                  autoFocus
                  value={form.label}
                  onChange={(e) => setForm({ ...form, label: e.target.value })}
                />
              </label>
              <label>
                <span style={soft}>Group</span>
                <select className="input mt-1" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  {CATEGORIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label>
                <span style={soft}>Unit price (PKR)</span>
                <input
                  type="number"
                  min={0}
                  className="input input-num mt-1"
                  value={form.unitPrice || ''}
                  placeholder="0"
                  onChange={(e) => setForm({ ...form, unitPrice: num(e.target.value) })}
                />
              </label>
              <label>
                <span style={soft}>Qty</span>
                <input
                  type="number"
                  min={0}
                  className="input input-num mt-1"
                  value={form.quantity || ''}
                  placeholder="0"
                  onChange={(e) => setForm({ ...form, quantity: num(e.target.value) })}
                />
              </label>
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <button type="button" className="btn btn-ghost" onClick={() => setAdding(false)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Add item
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
