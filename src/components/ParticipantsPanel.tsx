import React, { useState } from 'react';
import { PARTICIPANT_GROUPS, SPONSOR_TIERS, SPONSORSHIP_INCOME } from '../data';
import { Users, TrendingUp, Award, Star, ChevronDown, ChevronUp } from 'lucide-react';

const categoryConfig: Record<string, { color: string; label: string }> = {
  Guests:        { color: 'var(--bar-kips)',  label: 'Guest' },
  Sponsors:      { color: 'var(--accent-gold)', label: 'Sponsor' },
  Stalls:        { color: 'var(--accent)',    label: 'Stall' },
  Winners:       { color: 'var(--good)',      label: 'Winner' },
  Management:    { color: 'var(--bar-peer)',  label: 'Management' },
  Collaborators: { color: 'var(--bar-big)',   label: 'Partner' },
};

export const ParticipantsPanel: React.FC = () => {
  const [showAllParticipants, setShowAllParticipants] = useState(false);

  const displayedGroups = showAllParticipants
    ? PARTICIPANT_GROUPS
    : PARTICIPANT_GROUPS.slice(0, 8);

  const incomeEntries = Object.entries(SPONSORSHIP_INCOME).filter(([k]) => k !== 'total') as [
    string,
    { label: string; amount: number }
  ][];

  return (
    <section id="participants-panel" className="py-7 rule-b scroll-mt-6">
      {/* Section Header */}
      <div className="flex items-center gap-2 mb-1">
        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--bar-kips)' }} />
        <span className="label">Event Scope & Revenue</span>
      </div>
      <h2 className="serif text-2xl sm:text-3xl font-semibold tracking-tight mb-1" style={{ color: 'var(--ink)' }}>
        Participants & Sponsorship
      </h2>
      <p className="text-xs sm:text-sm mb-6" style={{ color: 'var(--ink-secondary)' }}>
        Full guest & participant list alongside sponsorship tiers and projected income targets set by the Sponsorship & Community Outreach team.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

        {/* LEFT: Participant Groups */}
        <div className="lg:col-span-5 space-y-3">
          <div className="panel p-4 sm:p-5">
            <div className="flex items-center gap-2 pb-3 rule-b mb-3">
              <Users className="w-4 h-4" style={{ color: 'var(--accent)' }} />
              <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ink)' }}>
                Guest & Participant List
              </span>
              <span
                className="ml-auto text-[10.5px] font-mono font-semibold px-2 py-0.5 rounded-full border"
                style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--rule)', color: 'var(--ink-soft)' }}
              >
                {PARTICIPANT_GROUPS.length} groups
              </span>
            </div>

            <ul className="space-y-1.5">
              {displayedGroups.map((pg) => {
                const cfg = categoryConfig[pg.category];
                return (
                  <li
                    key={pg.group}
                    className="flex items-center justify-between px-3 py-2 rounded-lg border"
                    style={{ backgroundColor: 'var(--surface-raised)', borderColor: 'var(--rule-light)' }}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: cfg.color }}
                      />
                      <span className="text-xs font-medium truncate" style={{ color: 'var(--ink)' }}>
                        {pg.group}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                      <span
                        className="text-[10px] px-1.5 py-0.5 rounded font-bold font-mono"
                        style={{ backgroundColor: 'var(--surface-subtle)', color: cfg.color }}
                      >
                        {pg.count}
                      </span>
                      <span
                        className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded"
                        style={{ backgroundColor: 'var(--surface-subtle)', color: 'var(--ink-soft)' }}
                      >
                        {cfg.label}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>

            {PARTICIPANT_GROUPS.length > 8 && (
              <button
                type="button"
                onClick={() => setShowAllParticipants((v) => !v)}
                className="mt-3 w-full flex items-center justify-center gap-1.5 py-2 rounded-lg border text-xs font-semibold cursor-pointer transition-colors hover:bg-[var(--surface-raised)]"
                style={{ borderColor: 'var(--rule)', color: 'var(--accent)' }}
              >
                {showAllParticipants ? (
                  <><ChevronUp className="w-3.5 h-3.5" /> Show Less</>
                ) : (
                  <><ChevronDown className="w-3.5 h-3.5" /> Show {PARTICIPANT_GROUPS.length - 8} More</>
                )}
              </button>
            )}
          </div>
        </div>

        {/* RIGHT: Sponsorship Tiers + Income */}
        <div className="lg:col-span-7 space-y-4">

          {/* Tier Cards */}
          <div className="panel p-4 sm:p-5">
            <div className="flex items-center gap-2 pb-3 rule-b mb-3">
              <Star className="w-4 h-4" style={{ color: 'var(--accent-gold)' }} />
              <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ink)' }}>
                Sponsorship Tiers
              </span>
              <span
                className="ml-auto text-[10.5px] font-mono font-bold"
                style={{ color: 'var(--good)' }}
              >
                Goal: PKR {SPONSORSHIP_INCOME.total.toLocaleString()}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SPONSOR_TIERS.map((tier) => (
                <div
                  key={tier.tier}
                  className="p-3 rounded-xl border relative overflow-hidden"
                  style={{ backgroundColor: 'var(--surface-raised)', borderColor: 'var(--rule-light)' }}
                >
                  {/* Left accent bar */}
                  <div
                    className="absolute left-0 top-0 bottom-0 w-0.5"
                    style={{ backgroundColor: tier.color }}
                  />
                  <div className="pl-2">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-1.5">
                        <span
                          className="text-xs font-bold"
                          style={{ color: tier.color }}
                        >
                          {tier.tier}
                        </span>
                        <span
                          className="text-[9.5px] px-1.5 py-0.5 rounded font-mono"
                          style={{ backgroundColor: 'var(--surface-subtle)', color: 'var(--ink-soft)' }}
                        >
                          ×{tier.count}
                        </span>
                      </div>
                      <span className="font-mono text-xs font-bold" style={{ color: 'var(--ink)' }}>
                        PKR {tier.contribution.toLocaleString()}
                      </span>
                    </div>
                    <div className="font-mono text-[10px] font-semibold mb-1.5" style={{ color: 'var(--ink-soft)' }}>
                      {tier.projectedRate !== undefined
                        ? <>Projected: {tier.count} × PKR {tier.projectedRate.toLocaleString()} = PKR {(tier.projectedRate * tier.count).toLocaleString()}</>
                        : <>Total: PKR {(tier.contribution * tier.count).toLocaleString()}</>}
                    </div>
                    <ul className="space-y-0.5">
                      {tier.perks.slice(0, 3).map((perk) => (
                        <li key={perk} className="flex items-center gap-1.5 text-[10.5px]" style={{ color: 'var(--ink-secondary)' }}>
                          <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: tier.color }} />
                          {perk}
                        </li>
                      ))}
                      {tier.perks.length > 3 && (
                        <li className="text-[10px] opacity-60" style={{ color: 'var(--ink-soft)' }}>
                          +{tier.perks.length - 3} more perks
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Income Breakdown Summary */}
          <div
            className="panel p-4 sm:p-5 border relative overflow-hidden"
            style={{ borderColor: 'var(--good)' }}
          >
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-[var(--good)]" />
            <div className="flex items-center gap-2 pb-3 rule-b mb-3">
              <TrendingUp className="w-4 h-4 text-[var(--good)]" />
              <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ink)' }}>
                Projected Income Breakdown
              </span>
            </div>

            <div className="space-y-1.5">
              {incomeEntries.map(([key, entry]) => {
                const pct = (entry.amount / SPONSORSHIP_INCOME.total) * 100;
                return (
                  <div key={key} className="space-y-0.5">
                    <div className="flex justify-between text-[11.5px]">
                      <span style={{ color: 'var(--ink)' }}>{entry.label}</span>
                      <span className="font-mono font-semibold" style={{ color: 'var(--good)' }}>
                        PKR {entry.amount.toLocaleString()}
                      </span>
                    </div>
                    <div className="w-full h-1 rounded-full bg-[var(--surface-subtle)]">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${pct}%`, backgroundColor: 'var(--good)' }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              className="mt-4 pt-3 rule-t flex items-center justify-between"
            >
              <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ink-soft)' }}>
                Total Projected Income
              </span>
              <span className="serif text-2xl font-bold font-mono" style={{ color: 'var(--good)' }}>
                PKR {SPONSORSHIP_INCOME.total.toLocaleString()}
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
