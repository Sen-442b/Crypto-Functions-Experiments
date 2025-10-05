# MD5 / Crypto Tests Demo

> Local, ethical demos showing cryptographic functions and common flaws. These are educational tests you can run on a personal computer — large‑scale GPUs or distributed computation are **not** required to understand the concepts.

---

## Project overview

This folder contains small Node.js script that demonstrate weaknesses in fast hash functions and how brute‑force attacks operate on small, controlled keyspaces. The focus is educational: run a small brute‑force demo you own, and learn why fast hashes (like MD5) are poor choices for password storage.

---

## Prerequisites

- **Node.js installed (v14+ recommended).** Verify by running:

```bash
node -v
```

- A terminal / command prompt

No external packages required — the scripts use Node's built‑in `crypto`.

---

## How to run locally

1. **Clone the repository** (if you're using a git repo). From your desired folder run:

```bash
git clone <https://github.com/yourname/crypto-test.git>
```

Replace `<repo-url>` with your repository URL (e.g., `git@github.com:yourname/crypto-test.git` or `https://github.com/yourname/crypto-test.git`).

2. Change to the `md5` folder. Example (from repository root):

```bash
cd MD5
```

1. Run the brute‑force demo :

```bash
node md5_crack_demo.js
```

The script will compute a `targetHash` from a `secret` value inside the file and then search the configured keyspace for a match. Example output looks like:

```
Target MD5 hash (hex): e2a3...
FOUND! ab12 after 12345 attempts in 0.62 s
```

## Safety & ethics

- Only test on strings and hashes you own. Create test hashes from secrets you control.
- Do **not** use this code to attack remote systems, services, or accounts. Attempting to crack accounts you do not own or do not have permission to test is illegal and unethical.
- If demonstrating this to others, obtain written permission and follow a responsible disclosure process.

---

## Recommendations & takeaways

- **Do not** use MD5 for password storage. Prefer Argon2 or bcrypt/scrypt with appropriate parameters.
- Enforce strong password policies (length and entropy) and use multi‑factor authentication where possible.
- Always use unique per‑user salts and store KDF parameters alongside the hash.

---

## Quick troubleshooting

- If the demo runs slowly, check CPU usage and close competing applications.
- Use `top`/`htop` (Linux/macOS) or Task Manager (Windows) to confirm CPU usage.
- For finer timing accuracy, consider adding `process.hrtime.bigint()` if modifying scripts.

---
