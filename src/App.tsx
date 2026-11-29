import React, { useEffect, useMemo, useState } from 'react';
import { Moon, Sun, FileText, ChevronDown, Lock } from 'lucide-react';
import { BudgetCalculator } from './components/BudgetCalculator';
import { VendorsDirectory } from './components/VendorsDirectory';
import { Checklist } from './components/Checklist';
import { VerifiedSummaryModal } from './components/VerifiedSummaryModal';
import { ParticipantsPanel } from './components/ParticipantsPanel';
import { Overview } from './components/Overview';
import { SUPPLIERS } from './data';
import { AdminBar, AdminLoginModal, HistoryModal } from './components/Admin';
import {
  BUNDLED_BUDGET,
  BudgetData,
  ConflictError,
  buildCommitMessage,
  cloneBudget,
  describeChanges,
  fetchAdminBudget,
  fetchPublicBudget,
  sameBudget,
  saveBudget,
} from './budget';

const NAV = [
  { id: 'overview', label: 'Overview' },
  { id: 'budget', label: 'Budget' },
  { id: 'people', label: 'People & sponsors', short: 'People' },
  { id: 'checklist', label: 'Checklist' },
  { id: 'suppliers', label: 'Suppliers' },
];

export interface AdminSession {
  token: string;
  name: string;
}
const SESSION_KEY = 'parallax-admin-session';

export type LoadState = 'loading' | 'live' | 'offline';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(
    () => (localStorage.getItem('parallax-theme') as 'dark' | 'light') || 'dark'
  );
  const [official, setOfficial] = useState<BudgetData>(BUNDLED_BUDGET);
  const [draft, setDraft] = useState<BudgetData>(() => cloneBudget(BUNDLED_BUDGET));
  const [loadState, setLoadState] = useState<LoadState>('loading');
  const [fileSha, setFileSha] = useState<string | null>(null);
  const [admin, setAdmin] = useState<AdminSession | null>(() => {
    const s = sessionStorage.getItem(SESSION_KEY);
    return s ? (JSON.parse(s) as AdminSession) : null;
  });
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null);
  const [activeSection, setActiveSection] = useState('overview');
  const [showSummary, setShowSummary] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const isDirty = useMemo(() => !sameBudget(official, draft), [official, draft]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('parallax-theme', theme);
  }, [theme]);

  // Load the official figures: admins get the always-current API copy, visitors the public file.
  const load = async (session: AdminSession | null) => {
    setLoadState('loading');
    try {
      if (session) {
        const { data, sha } = await fetchAdminBudget(session.token);
        setFileSha(sha);
        setOfficial(data);
        setDraft(cloneBudget(data));
      } else {
        const data = await fetchPublicBudget();
        setOfficial(data);
        setDraft(cloneBudget(data));
      }
      setLoadState('live');
    } catch (e) {
      setLoadState('offline');
      if (session) setSaveMessage({ kind: 'error', text: `Could not load the latest figures: ${(e as Error).message}` });
    }
  };

  useEffect(() => {
    load(admin);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Highlight the nav item for the section in view.
  useEffect(() => {
    const onScroll = () => {
      const pos = window.scrollY + 120;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        setActiveSection(NAV[NAV.length - 1].id);
        return;
      }
      for (let i = NAV.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV[i].id);
        if (el && el.offsetTop <= pos) {
          setActiveSection(NAV[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Adding #admin to the address opens the sign-in box.
  useEffect(() => {
    const openIfAsked = () => {
      if (location.hash === '#admin' && !sessionStorage.getItem(SESSION_KEY)) setShowLogin(true);
    };
    openIfAsked();
    window.addEventListener('hashchange', openIfAsked);
    return () => window.removeEventListener('hashchange', openIfAsked);
  }, []);

  // Warn before leaving with unsaved admin edits.
  useEffect(() => {
    if (!admin || !isDirty) return;
    const handler = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [admin, isDirty]);

  const handleSignIn = (session: AdminSession) => {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setAdmin(session);
    setShowLogin(false);
    setSaveMessage(null);
    load(session);
  };

  const handleSignOut = () => {
    if (isDirty && !confirm('You have unsaved changes. Sign out and discard them?')) return;
    sessionStorage.removeItem(SESSION_KEY);
    setAdmin(null);
    setFileSha(null);
    setSaveMessage(null);
    load(null);
  };

  const handleSave = async () => {
    if (!admin || !fileSha) return;
    const changes = describeChanges(official, draft);
    if (changes.length === 0) return;
    setSaving(true);
    setSaveMessage(null);
    try {
      const newSha = await saveBudget(admin.token, draft, fileSha, buildCommitMessage(changes, admin.name));
      setFileSha(newSha);
      setOfficial(cloneBudget(draft));
      setSaveMessage({
        kind: 'ok',
        text: `Saved ${changes.length} change${changes.length > 1 ? 's' : ''}. Visitors will see it within about 5 minutes.`,
      });
    } catch (e) {
      setSaveMessage({
        kind: 'error',
        text:
          e instanceof ConflictError
            ? `${e.message} Copy down your edits, press "Discard", and redo them on the latest figures.`
            : `Save failed: ${(e as Error).message}`,
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}>
      {/* ── Top bar ── */}
      <header
        className="sticky top-0 z-30 border-b backdrop-blur"
        style={{ borderColor: 'var(--rule)', backgroundColor: 'color-mix(in srgb, var(--bg) 88%, transparent)' }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-2.5 lg:py-0 lg:h-14 flex flex-wrap lg:flex-nowrap items-center gap-x-4 gap-y-2">
          <a href="#overview" className="serif text-lg font-semibold whitespace-nowrap" style={{ color: 'var(--ink)' }}>
            Parallax 2026
          </a>
          <nav className="order-last lg:order-none w-full lg:w-auto flex flex-wrap items-center justify-between lg:justify-start lg:gap-1 text-[13px] lg:text-sm">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className="px-1.5 sm:px-3 py-1.5 rounded-md transition-colors whitespace-nowrap"
                style={{
                  color: activeSection === n.id ? 'var(--accent)' : 'var(--ink-secondary)',
                  backgroundColor: activeSection === n.id ? 'var(--accent-dim)' : 'transparent',
                  fontWeight: activeSection === n.id ? 600 : 500,
                }}
              >
                {n.short ? (
                  <>
                    <span className="sm:hidden">{n.short}</span>
                    <span className="hidden sm:inline">{n.label}</span>
                  </>
                ) : (
                  n.label
                )}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <button type="button" className="btn btn-primary" onClick={() => setShowSummary(true)}>
              <FileText className="w-4 h-4" />
              <span>Summary</span>
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className={`max-w-5xl mx-auto px-4 sm:px-6 ${admin ? 'pb-32' : 'pb-16'}`}>
        <fieldset disabled={loadState === 'loading'} className="contents">
        <Overview
          data={draft}
          loadState={loadState}
          isAdmin={!!admin}
          onGoalChange={(goal) => setDraft({ ...draft, sponsorshipGoal: goal })}
        />

        <BudgetCalculator
          data={draft}
          official={official}
          isAdmin={!!admin}
          isDirty={isDirty}
          onChange={setDraft}
          onReset={() => setDraft(cloneBudget(official))}
        />

        <ParticipantsPanel data={draft} isAdmin={!!admin} onChange={(income) => setDraft({ ...draft, income })} />
        </fieldset>

        <Checklist />

        {/* Suppliers: collapsed by default, reference only */}
        <section id="suppliers" className="section">
          <details className="panel">
            <summary className="p-5 sm:p-6 flex items-center gap-4">
              <div className="flex-1">
                <h2 className="section-title">Supplier reference</h2>
                <p className="section-lead">
                  {SUPPLIERS.length} websites, <strong>solely for reference</strong>. We may not use any of them.
                </p>
              </div>
              <ChevronDown className="chevron w-5 h-5 flex-shrink-0" style={{ color: 'var(--ink-soft)' }} />
            </summary>
            <div className="px-5 sm:px-6 pb-6">
              <VendorsDirectory />
            </div>
          </details>
        </section>

        <footer
          className="mt-20 pt-6 rule-t text-sm flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ color: 'var(--ink-soft)' }}
        >
          <span>CSS Society · Parallax 2026 budget &amp; sourcing</span>
          {!admin && (
            <button
              type="button"
              className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
              onClick={() => setShowLogin(true)}
            >
              <Lock className="w-3.5 h-3.5" /> Admin sign in
            </button>
          )}
        </footer>
      </main>

      {admin && (
        <AdminBar
          name={admin.name}
          changeCount={isDirty ? describeChanges(official, draft).length : 0}
          saving={saving}
          canSave={!!fileSha && loadState === 'live'}
          message={saveMessage}
          onSave={handleSave}
          onDiscard={() => {
            setDraft(cloneBudget(official));
            setSaveMessage(null);
          }}
          onHistory={() => setShowHistory(true)}
          onSignOut={handleSignOut}
        />
      )}

      <AdminLoginModal
        open={showLogin}
        onClose={() => {
          setShowLogin(false);
          if (location.hash === '#admin') history.replaceState(null, '', location.pathname);
        }}
        onSignIn={handleSignIn}
      />
      <HistoryModal open={showHistory} onClose={() => setShowHistory(false)} token={admin?.token} />
      <VerifiedSummaryModal
        isOpen={showSummary}
        onClose={() => setShowSummary(false)}
        data={draft}
        hasUnsavedEdits={isDirty}
      />
    </div>
  );
}
