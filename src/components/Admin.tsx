import React, { useEffect, useState } from 'react';
import { X, History, LogOut, Save, Undo2, ExternalLink } from 'lucide-react';
import { ADMIN_CONFIGURED, HistoryEntry, fetchHistory, unlockToken } from '../budget';
import type { AdminSession } from '../App';

// ── Shared modal shell ─────────────────────────────────────────────────────────
export const Modal: React.FC<{
  open: boolean;
  onClose: () => void;
  title: string;
  width?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}> = ({ open, onClose, title, width = 'max-w-md', actions, children }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`panel-raised w-full ${width} max-h-[90vh] flex flex-col`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-6 py-4 rule-b">
          <h2 className="serif text-xl font-semibold flex-1">{title}</h2>
          {actions}
          <button type="button" className="btn btn-ghost" onClick={onClose} aria-label="Close">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="overflow-y-auto px-6 py-5">{children}</div>
      </div>
    </div>
  );
};

// ── Sign in ────────────────────────────────────────────────────────────────────
export const AdminLoginModal: React.FC<{
  open: boolean;
  onClose: () => void;
  onSignIn: (s: AdminSession) => void;
}> = ({ open, onClose, onSignIn }) => {
  const [password, setPassword] = useState('');
  const [name, setName] = useState(() => localStorage.getItem('parallax-admin-name') ?? '');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const token = await unlockToken(password);
      localStorage.setItem('parallax-admin-name', name.trim());
      setPassword('');
      onSignIn({ token, name: name.trim() });
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Admin sign in">
      {!ADMIN_CONFIGURED ? (
        <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
          Admin editing hasn't been set up yet. Someone with access to the code needs to run{' '}
          <code className="font-mono">node scripts/set-admin-password.mjs</code> once and redeploy.
        </p>
      ) : (
        <form onSubmit={submit} className="space-y-4 text-sm">
          <p style={{ color: 'var(--ink-secondary)' }}>
            Admins can change the official budget. Every save is recorded with your name and the date.
          </p>
          <label className="block">
            <span style={{ color: 'var(--ink-secondary)' }}>Your name (shown in the change history)</span>
            <input className="input mt-1" required value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="block">
            <span style={{ color: 'var(--ink-secondary)' }}>Admin password</span>
            <input
              className="input mt-1"
              type="password"
              required
              autoFocus
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          {error && (
            <p className="font-semibold" style={{ color: 'var(--bar-kips)' }}>
              {error}
            </p>
          )}
          <div className="flex justify-end">
            <button type="submit" className="btn btn-primary" disabled={busy}>
              {busy ? 'Checking…' : 'Sign in'}
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
};

// ── Bottom bar while signed in ───────────────────────────────────────────────
export const AdminBar: React.FC<{
  name: string;
  changeCount: number;
  saving: boolean;
  canSave: boolean;
  message: { kind: 'ok' | 'error'; text: string } | null;
  onSave: () => void;
  onDiscard: () => void;
  onHistory: () => void;
  onSignOut: () => void;
}> = ({ name, changeCount, saving, canSave, message, onSave, onDiscard, onHistory, onSignOut }) => (
  <div
    className="fixed bottom-0 inset-x-0 z-40 border-t shadow-lg"
    style={{ backgroundColor: 'var(--surface-raised)', borderColor: 'var(--accent)' }}
  >
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center gap-3 text-sm">
      <div className="flex-1 min-w-[200px]">
        <div>
          <strong>Admin mode</strong> · signed in as {name}
          {changeCount > 0 ? (
            <span style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>
              {' '}
              · {changeCount} unsaved change{changeCount > 1 ? 's' : ''}
            </span>
          ) : (
            <span style={{ color: 'var(--ink-soft)' }}> · no unsaved changes</span>
          )}
        </div>
        {message && (
          <div style={{ color: message.kind === 'ok' ? 'var(--good)' : 'var(--bar-kips)' }}>{message.text}</div>
        )}
      </div>
      <button type="button" className="btn" onClick={onHistory}>
        <History className="w-4 h-4" /> History
      </button>
      <button type="button" className="btn" onClick={onDiscard} disabled={changeCount === 0 || saving}>
        <Undo2 className="w-4 h-4" /> Discard
      </button>
      <button type="button" className="btn btn-primary" onClick={onSave} disabled={changeCount === 0 || saving || !canSave}>
        <Save className="w-4 h-4" /> {saving ? 'Saving…' : 'Save for everyone'}
      </button>
      <button type="button" className="btn btn-ghost" onClick={onSignOut} title="Sign out">
        <LogOut className="w-4 h-4" />
      </button>
    </div>
  </div>
);

// ── Change history ─────────────────────────────────────────────────────────────
export const HistoryModal: React.FC<{ open: boolean; onClose: () => void; token?: string }> = ({
  open,
  onClose,
  token,
}) => {
  const [entries, setEntries] = useState<HistoryEntry[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setEntries(null);
    setError(null);
    fetchHistory(token)
      .then(setEntries)
      .catch((e) => setError((e as Error).message));
  }, [open, token]);

  return (
    <Modal open={open} onClose={onClose} title="Change history" width="max-w-2xl">
      {error && <p style={{ color: 'var(--bar-kips)' }}>Couldn't load the history: {error}</p>}
      {!entries && !error && <p style={{ color: 'var(--ink-soft)' }}>Loading…</p>}
      {entries && entries.length === 0 && <p style={{ color: 'var(--ink-soft)' }}>No changes recorded yet.</p>}
      {entries && (
        <ol className="space-y-5">
          {entries.map((e) => {
            const editor = e.details.find((d) => d.startsWith('Edited by:'));
            const changes = e.details.filter((d) => d.startsWith('- ')).map((d) => d.slice(2));
            return (
              <li key={e.sha} className="pb-5 rule-b last:border-b-0">
                <div className="flex items-baseline gap-3 text-sm" style={{ color: 'var(--ink-soft)' }}>
                  <span>
                    {new Date(e.date).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}
                  </span>
                  {editor && <span>· {editor.replace('Edited by:', 'by').trim()}</span>}
                  <a href={e.url} target="_blank" rel="noreferrer" className="ml-auto inline-flex items-center gap-1 hover:underline">
                    details <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                {changes.length > 0 ? (
                  <ul className="mt-1.5 space-y-0.5">
                    {changes.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-1.5">{e.title}</p>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </Modal>
  );
};
