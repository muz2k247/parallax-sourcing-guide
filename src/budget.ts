// Budget data: where it lives, how it is loaded and saved, and how edits are recorded.
//
// The official figures live in data/budget.json on the `main` branch of the GitHub repo.
// - Visitors read it from raw.githubusercontent.com (public, no login; GitHub caches it
//   for up to ~5 minutes, so a fresh save can take that long to reach everyone).
// - Admins read and write it through the GitHub API using a token that is stored in
//   src/admin-key.json, encrypted with the admin password. Every save is a git commit,
//   so the repo's commit history for that file is the change history.
import bundledBudget from '../data/budget.json';
import adminKey from './admin-key.json';

export const REPO = 'muz2k247/parallax-sourcing-guide';
export const BRANCH = 'main';
export const BUDGET_PATH = 'data/budget.json';

export interface BudgetItem {
  id: string;
  label: string;
  category: string;
  unitPrice: number;
  quantity: number;
  note?: string;
  flag?: string; // highlighted warning shown on the item
  intentionalZero?: boolean; // a price of 0 is deliberate, so do not warn about it
}

export type IncomeGroup = 'sponsor' | 'stall' | 'registration';

export interface IncomeRow {
  id: string;
  label: string;
  group: IncomeGroup;
  price: number;
  quantity: number;
  note?: string;
  stallDays?: number; // days one such stall is used; drives the stall-day check
}

export interface BudgetData {
  sponsorshipGoal: { minimum: number; ideal: number };
  reserve?: { low: number; high: number }; // society money that can cover a shortfall
  income: IncomeRow[];
  items: BudgetItem[];
}

/** Only sponsors count toward the sponsorship target; stalls, VIPs and registrations do not. */
export const INCOME_GROUPS: { key: IncomeGroup; title: string; towardTarget: boolean }[] = [
  { key: 'sponsor', title: 'Sponsors', towardTarget: true },
  { key: 'stall', title: 'Stalls and VIPs', towardTarget: false },
  { key: 'registration', title: 'Registrations', towardTarget: false },
];

export const sumIncome = (rows: IncomeRow[], groups: IncomeGroup[] = INCOME_GROUPS.map((g) => g.key)) =>
  rows.filter((r) => groups.includes(r.group)).reduce((s, r) => s + r.price * r.quantity, 0);

export const towardTarget = (rows: IncomeRow[]) =>
  sumIncome(rows, INCOME_GROUPS.filter((g) => g.towardTarget).map((g) => g.key));

export const STALL_ITEM_ID = 'stall-essentials';
export const stallDaysNeeded = (rows: IncomeRow[]) => rows.reduce((s, r) => s + r.quantity * (r.stallDays ?? 0), 0);

export const CATEGORIES = [
  'Chief Guest',
  'Shields & Certificates',
  'VIP Gifts',
  'Event & Operations',
  'Prizes & Awards',
  'Other',
] as const;

export const CATEGORY_COLORS: Record<string, string> = {
  'Chief Guest': 'var(--bar-kips)',
  'Shields & Certificates': 'var(--bar-peer)',
  'VIP Gifts': 'var(--accent-gold)',
  'Event & Operations': 'var(--bar-big)',
  'Prizes & Awards': 'var(--good)',
  Other: 'var(--ink-soft)',
};

/** Categories in display order, including any unknown ones found in the data. */
export function orderedCategories(items: BudgetItem[]): string[] {
  const known: string[] = [...CATEGORIES];
  const extra = [...new Set(items.map((i) => i.category))].filter((c) => !known.includes(c));
  return [...known, ...extra].filter((c) => items.some((i) => i.category === c));
}

export const BUNDLED_BUDGET = bundledBudget as BudgetData;

export const itemTotal = (i: BudgetItem) => i.unitPrice * i.quantity;
/** Items still waiting for a price (a deliberate 0 does not count). */
export const isUnpriced = (i: BudgetItem) => i.unitPrice === 0 && !i.intentionalZero;
export const sumItems = (items: BudgetItem[]) => items.reduce((s, i) => s + itemTotal(i), 0);
export const pkr = (n: number) => `PKR ${Math.round(n).toLocaleString('en-PK')}`;

export const cloneBudget = (b: BudgetData): BudgetData => JSON.parse(JSON.stringify(b));
export const sameBudget = (a: BudgetData, b: BudgetData) => JSON.stringify(a) === JSON.stringify(b);

// ── UTF-8 safe base64 (GitHub's contents API uses base64) ──────────────────────
function toBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let bin = '';
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin);
}
function fromBase64(b64: string): string {
  const bin = atob(b64.replace(/\s/g, ''));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}
const b64ToBytes = (b64: string) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));

/** Guards against a hand edit that is valid JSON but would break the page. */
function parseBudget(value: unknown): BudgetData {
  const b = value as BudgetData;
  const amount = (n: unknown) => typeof n === 'number' && Number.isFinite(n) && n >= 0;
  const ok =
    !!b &&
    amount(b.sponsorshipGoal?.minimum) &&
    amount(b.sponsorshipGoal?.ideal) &&
    (b.reserve === undefined || (amount(b.reserve.low) && amount(b.reserve.high))) &&
    Array.isArray(b.items) &&
    b.items.every(
      (i) =>
        typeof i?.id === 'string' &&
        typeof i.label === 'string' &&
        typeof i.category === 'string' &&
        amount(i.unitPrice) &&
        amount(i.quantity)
    ) &&
    new Set(b.items.map((i) => i.id)).size === b.items.length &&
    Array.isArray(b.income) &&
    b.income.every(
      (r) =>
        typeof r?.id === 'string' &&
        typeof r.label === 'string' &&
        INCOME_GROUPS.some((g) => g.key === r.group) &&
        amount(r.price) &&
        amount(r.quantity)
    ) &&
    new Set(b.income.map((r) => r.id)).size === b.income.length;
  if (!ok) throw new Error('The saved budget file is not in the expected format.');
  return b;
}

// ── Loading ────────────────────────────────────────────────────────────────────
/** Public read: no token, may be up to ~5 minutes behind the latest save. */
export async function fetchPublicBudget(): Promise<BudgetData> {
  const res = await fetch(`https://raw.githubusercontent.com/${REPO}/${BRANCH}/${BUDGET_PATH}`, {
    cache: 'no-store',
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`GitHub returned ${res.status}`);
  return parseBudget(await res.json());
}

const apiHeaders = (token: string) => ({
  Accept: 'application/vnd.github+json',
  Authorization: `Bearer ${token}`,
  'X-GitHub-Api-Version': '2022-11-28',
});

/** Admin read: always current, and returns the file version (sha) needed to save. */
export async function fetchAdminBudget(token: string): Promise<{ data: BudgetData; sha: string }> {
  const res = await fetch(
    `https://api.github.com/repos/${REPO}/contents/${BUDGET_PATH}?ref=${BRANCH}`,
    { headers: apiHeaders(token), cache: 'no-store', signal: AbortSignal.timeout(8000) }
  );
  if (res.status === 401) throw new Error('The saved GitHub token was rejected (it may have expired).');
  if (!res.ok) throw new Error(`GitHub returned ${res.status}`);
  const json = await res.json();
  return { data: parseBudget(JSON.parse(fromBase64(json.content))), sha: json.sha };
}

export class ConflictError extends Error {}

/** Save as a commit on main. Fails with ConflictError if someone else saved first. */
export async function saveBudget(
  token: string,
  data: BudgetData,
  sha: string,
  message: string
): Promise<string> {
  const res = await fetch(`https://api.github.com/repos/${REPO}/contents/${BUDGET_PATH}`, {
    method: 'PUT',
    headers: apiHeaders(token),
    body: JSON.stringify({
      message,
      content: toBase64(JSON.stringify(data, null, 2) + '\n'),
      sha,
      branch: BRANCH,
    }),
  });
  if (res.status === 409 || res.status === 422) {
    throw new ConflictError('Someone else saved changes after you opened the page.');
  }
  if (!res.ok) throw new Error(`GitHub returned ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const json = await res.json();
  return json.content.sha as string;
}

// ── Change history ─────────────────────────────────────────────────────────────
export interface HistoryEntry {
  sha: string;
  date: string;
  title: string;
  details: string[];
  url: string;
}

export async function fetchHistory(token?: string): Promise<HistoryEntry[]> {
  const res = await fetch(
    `https://api.github.com/repos/${REPO}/commits?path=${BUDGET_PATH}&sha=${BRANCH}&per_page=50`,
    { headers: token ? apiHeaders(token) : { Accept: 'application/vnd.github+json' }, cache: 'no-store' }
  );
  if (!res.ok) throw new Error(`GitHub returned ${res.status}`);
  const commits = await res.json();
  return commits.map((c: any) => {
    const [title, ...rest] = String(c.commit.message).split('\n');
    return {
      sha: c.sha,
      date: c.commit.author?.date ?? c.commit.committer?.date,
      title,
      details: rest.map((l: string) => l.trim()).filter(Boolean),
      url: c.html_url,
    };
  });
}

/** Human-readable list of what changed between two versions, used as the commit message. */
export function describeChanges(before: BudgetData, after: BudgetData): string[] {
  const lines: string[] = [];
  const n = (x: number) => x.toLocaleString('en-PK');
  const oldById = new Map<string, BudgetItem>(before.items.map((i) => [i.id, i]));
  const newById = new Map<string, BudgetItem>(after.items.map((i) => [i.id, i]));

  for (const item of after.items) {
    const old = oldById.get(item.id);
    if (!old) {
      lines.push(`Added "${item.label}" (${item.category}): ${n(item.quantity)} × Rs. ${n(item.unitPrice)}`);
      continue;
    }
    const name = old.label;
    if (old.unitPrice !== item.unitPrice) lines.push(`${name}: price Rs. ${n(old.unitPrice)} → Rs. ${n(item.unitPrice)}`);
    if (old.quantity !== item.quantity) lines.push(`${name}: quantity ${n(old.quantity)} → ${n(item.quantity)}`);
    if (old.label !== item.label) lines.push(`Renamed "${old.label}" → "${item.label}"`);
    if ((old.note ?? '') !== (item.note ?? '')) lines.push(`${item.label}: note edited`);
    if (old.category !== item.category) lines.push(`${item.label}: moved to ${item.category}`);
    if ((old.flag ?? '') !== (item.flag ?? '')) lines.push(`${item.label}: warning edited`);
  }
  for (const old of before.items) {
    if (!newById.has(old.id)) lines.push(`Removed "${old.label}"`);
  }
  const oldIncome = new Map<string, IncomeRow>(before.income.map((r) => [r.id, r]));
  for (const row of after.income) {
    const old = oldIncome.get(row.id);
    if (!old) {
      lines.push(`Added income "${row.label}": ${n(row.quantity)} × Rs. ${n(row.price)}`);
      continue;
    }
    if (old.price !== row.price) lines.push(`Income ${old.label}: price Rs. ${n(old.price)} → Rs. ${n(row.price)}`);
    if (old.quantity !== row.quantity) lines.push(`Income ${old.label}: quantity ${n(old.quantity)} → ${n(row.quantity)}`);
    if (old.label !== row.label) lines.push(`Renamed income "${old.label}" → "${row.label}"`);
    if ((old.note ?? '') !== (row.note ?? '')) lines.push(`Income ${row.label}: note edited`);
  }
  for (const old of before.income) {
    if (!after.income.some((r) => r.id === old.id)) lines.push(`Removed income "${old.label}"`);
  }
  const g0 = before.sponsorshipGoal, g1 = after.sponsorshipGoal;
  if (g0.minimum !== g1.minimum) lines.push(`Sponsorship minimum: Rs. ${n(g0.minimum)} → Rs. ${n(g1.minimum)}`);
  if (g0.ideal !== g1.ideal) lines.push(`Sponsorship target: Rs. ${n(g0.ideal)} → Rs. ${n(g1.ideal)}`);
  const r0 = before.reserve, r1 = after.reserve;
  if ((r0?.low ?? 0) !== (r1?.low ?? 0)) lines.push(`Reserve, lower figure: Rs. ${n(r0?.low ?? 0)} → Rs. ${n(r1?.low ?? 0)}`);
  if ((r0?.high ?? 0) !== (r1?.high ?? 0)) lines.push(`Reserve, higher figure: Rs. ${n(r0?.high ?? 0)} → Rs. ${n(r1?.high ?? 0)}`);
  return lines;
}

/** The money warnings shown under "Needs attention", worked out from the current figures. */
export function moneyPoints(b: BudgetData): string[] {
  const points: string[] = [];
  const gap = sumItems(b.items) - sumIncome(b.income);
  if (gap > 0) {
    points.push(`Expenses are ${pkr(gap)} more than expected income.`);
    if (b.reserve) {
      const { low, high } = b.reserve;
      if (gap <= low) points.push(`The reserve (${pkr(low)} to ${pkr(high)}) covers this.`);
      else if (gap <= high) points.push(`The reserve covers this only if it is at least ${pkr(gap)}.`);
      else points.push(`Even a reserve of ${pkr(high)} leaves ${pkr(gap - high)} uncovered; one of ${pkr(low)} leaves ${pkr(gap - low)}.`);
    }
  }
  const { minimum, ideal } = b.sponsorshipGoal;
  const sponsors = towardTarget(b.income);
  if (sponsors < minimum) {
    points.push(`Sponsors are at ${pkr(sponsors)}, ${pkr(minimum - sponsors)} below the bottom line.`);
  } else if (sponsors < ideal) {
    points.push(`Sponsors are at ${pkr(sponsors)}: ${pkr(sponsors - minimum)} above the bottom line, ${pkr(ideal - sponsors)} short of the target.`);
  }
  const prices = b.income.filter((r) => r.group === 'sponsor' && r.quantity > 0).map((r) => r.price);
  if (sponsors >= minimum && prices.length && Math.min(...prices) > sponsors - minimum) {
    points.push('Losing any one sponsor would put us below the bottom line.');
  }
  return points;
}

export function buildCommitMessage(changes: string[], editor: string): string {
  const title =
    changes.length === 1 ? `Budget: ${changes[0]}` : `Budget: ${changes.length} changes`;
  return [title.slice(0, 120), '', ...changes.map((c) => `- ${c}`), '', `Edited by: ${editor}`].join('\n');
}

// ── Admin password ─────────────────────────────────────────────────────────────
// src/admin-key.json holds the GitHub token encrypted with AES-GCM. The key is derived
// from the admin password with PBKDF2 (SHA-256). A wrong password fails decryption.
// It is written by scripts/set-admin-password.mjs.
interface AdminKeyFile {
  configured: boolean;
  salt?: string;
  iv?: string;
  data?: string;
  iterations?: number;
}

export const ADMIN_CONFIGURED = (adminKey as AdminKeyFile).configured === true;

export async function unlockToken(password: string): Promise<string> {
  const k = adminKey as AdminKeyFile;
  if (!k.configured || !k.salt || !k.iv || !k.data || !k.iterations) {
    throw new Error('Admin access has not been set up yet.');
  }
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: b64ToBytes(k.salt), iterations: k.iterations, hash: 'SHA-256' },
    base,
    { name: 'AES-GCM', length: 256 },
    false,
    ['decrypt']
  );
  try {
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64ToBytes(k.iv) }, key, b64ToBytes(k.data));
    return new TextDecoder().decode(plain);
  } catch {
    throw new Error('Wrong password.');
  }
}
