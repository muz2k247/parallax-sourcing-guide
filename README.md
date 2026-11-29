# Parallax 2026: Budget & Sourcing

The budget, sponsorship plan and ordering checklist for the **CSS Society** **Parallax 2026** event.

## Features

- **Needs attention** (in the overview): money warnings worked out from the figures (shortfall, reserve, sponsor margin), then every expense that has a warning. Add or clear a warning on an expense to change the list.
- **Overview**: total expenses, expected income, what is still to cover, the sponsorship target, and each category's share.
- **Expenses**: one table grouped by category, with each line's breakdown shown as a note (*Hide notes* collapses them). Anyone can try different prices and quantities; their changes are discarded on reload. Admins can save changes for everyone (see below).
- **Income**: expected income (sponsors, stalls and VIPs, registrations), editable by admins; package perks open on demand.
- **Who's involved**: head counts for guests, sponsors, stalls, partners, winners and the team.
- **Before you order**: a 9-step checklist. Ticks are saved in the visitor's browser only.
- **Supplier reference**: 9 websites, solely for reference, collapsed by default and ranked from most to least trustworthy (a judgement from what each site publishes about itself, not a quality review). Details are in `src/data.ts`, checked on the date in `SUPPLIERS_CHECKED_ON`.
- **Summary**: the current figures as a short report, copyable as plain text.

## Editing the budget (admins)

**What admins can change on the page:** every expense line (name, price, quantity, note, warning), every income row (name, price, quantity, note), both sponsorship targets, and adding or removing rows. Counts for VIPs, stalls and sponsors in *Who's involved* follow the income rows. **Needs a code change:** other participant counts, package perks, the checklist and the supplier list (all in `src/data.ts`).

**Sponsorship target:** only sponsor income counts toward it; stalls and VIPs do not.

**Breakdowns:** in a note, lines starting with `- ` show as a list. Write `- Faculty: 20` (optionally followed by `(detail)`); if every list line has a count and they do not add up to the quantity, the page says so.

**Reserve:** the two reserve figures sit beside the sponsorship target when signed in.

**Open the sign-in box:** the *Admin sign in* link at the bottom of the page, or add `#admin` to the page address.

The official figures live in [`data/budget.json`](data/budget.json) on the `main` branch, not in the code. The page reads that file live from GitHub, so changing it does **not** need a redeploy.

- **From the page:** click *Admin sign in* at the bottom of the page, enter your name and the admin password, edit, then press *Save for everyone*. Each save is a git commit on `main` listing every change and who made it. *History* in the admin bar shows those commits.
- **Directly on GitHub:** editing `data/budget.json` in the GitHub web editor works too, and shows up in the same history.
- Visitors may see a save up to ~5 minutes late, because GitHub caches the public file.
- If two admins edit at once, the second save is refused rather than overwriting the first.

### How the password works, and its limits

`src/admin-key.json` holds a GitHub fine-grained token **encrypted** with the admin password (PBKDF2-SHA256, 600,000 rounds, then AES-256-GCM). Typing the password decrypts the token in the browser. The token is then used for GitHub API calls and is kept in that tab's session storage until sign-out.

The encrypted file is public, so the password is the only protection: anyone can try to guess it offline. Use a long password (12+ characters; four random words is good). If the token leaked, the holder could edit any file in this repo, including the deployed `gh-pages` branch. So give the token a short expiry and revoke it after the event.

**Setup or password change (once):**

1. On GitHub: your profile picture → *Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token*. Repository access: only `parallax-sourcing-guide`. Permissions: *Contents: Read and write*. Set an expiry date after the event.
2. Run `node scripts/set-admin-password.mjs`, paste the token, and choose the password. Input is hidden and nothing secret is printed.
3. Commit `src/admin-key.json`, push, and run `npm run deploy`.

Never paste the token or password into a chat, an issue or a commit message.

**Before editing code locally**, run `git pull`: admin saves add commits to `main` that your local copy won't have.

## Tech Stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS**
- **Lucide Icons**
- **JetBrains Mono**, **Plus Jakarta Sans**, **Newsreader**

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd <repo-folder>

# Install dependencies
npm install

# Start local development server
npm run dev
```

The application runs locally on `http://localhost:3000`.

### Production Build

```bash
npm run build
```
