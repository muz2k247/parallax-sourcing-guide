// Sets (or changes) the admin password for the budget page.
//
// Run:  node scripts/set-admin-password.mjs
//
// It asks for (1) a GitHub fine-grained token that can write to this repo's contents,
// and (2) the admin password you want. It checks the token works, then writes
// src/admin-key.json containing the token ENCRYPTED with the password
// (PBKDF2-SHA256, 600,000 rounds -> AES-256-GCM). Nothing secret is printed.
// Commit src/admin-key.json and redeploy (npm run deploy) for the change to go live.
import { writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const REPO = 'muz2k247/parallax-sourcing-guide';
const ITERATIONS = 600_000;
const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'admin-key.json');

function askHidden(question) {
  return new Promise((resolve) => {
    const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    let muted = false;
    rl._writeToOutput = (s) => {
      if (!muted) rl.output.write(s);
    };
    rl.question(question, (answer) => {
      rl.output.write('\n');
      rl.close();
      resolve(answer.trim());
    });
    muted = true;
  });
}

const b64 = (bytes) => Buffer.from(bytes).toString('base64');

const token = await askHidden('Paste the GitHub token (input hidden): ');
if (!token) throw new Error('No token entered.');

const res = await fetch(`https://api.github.com/repos/${REPO}`, {
  headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json' },
});
if (!res.ok) {
  console.error(`GitHub rejected the token (HTTP ${res.status}). Check it has access to ${REPO}.`);
  process.exit(1);
}
const repo = await res.json();
if (!repo.permissions?.push) {
  console.error('The token can read the repo but cannot write to it. Give it "Contents: Read and write".');
  process.exit(1);
}
console.log('Token works and can write to the repo.');

const password = await askHidden('Choose the admin password (input hidden): ');
const confirm = await askHidden('Type the password again: ');
if (password !== confirm) {
  console.error('Passwords do not match. Nothing was written.');
  process.exit(1);
}
if (password.length < 12) {
  console.error('Use at least 12 characters (for example four random words). Nothing was written.');
  process.exit(1);
}

const { subtle } = globalThis.crypto;
const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const base = await subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
const key = await subtle.deriveKey(
  { name: 'PBKDF2', salt, iterations: ITERATIONS, hash: 'SHA-256' },
  base,
  { name: 'AES-GCM', length: 256 },
  false,
  ['encrypt']
);
const data = new Uint8Array(await subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(token)));

writeFileSync(
  OUT,
  JSON.stringify({ configured: true, salt: b64(salt), iv: b64(iv), data: b64(data), iterations: ITERATIONS }, null, 2) + '\n'
);
console.log(`Wrote ${OUT}`);
console.log('Next: commit src/admin-key.json, push, and run "npm run deploy".');
// Release the input stream so the script exits instead of waiting for more typing.
process.stdin.destroy();
