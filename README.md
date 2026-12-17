# Mini Bank — Radomir Konovalov

Live app: `https://karkar1939.github.io/mini-bank/` *(add the final URL after GitHub Pages is enabled)*

Repository: `https://github.com/karkar1939/mini-bank`

## Project card

- Project: Mini Bank
- Theme: Pastel School — soft purple, pink, and cream surfaces
- Data topic: US dollar school banking
- Special rule: transfer between accounts, with a 2% fee charged to the sender

## What is included

- Create checking and savings accounts.
- Deposit and withdraw without allowing a negative balance.
- Transfer between different accounts; the sender pays a 2% fee.
- Activity history showing the balance after each step.
- Responsive layout for phone and laptop sizes.
- Loading, empty, success, and error feedback.
- `logic.js` domain classes and five browser self-tests in `tests.html`.
- Local storage fallback while Supabase credentials are not available.
- Dark mode with a saved preference.

## Supabase setup

1. Go to [supabase.com](https://supabase.com), sign in with GitHub, and choose **New project**.
2. Open **SQL Editor → New query**, paste the contents of [`supabase-schema.sql`](./supabase-schema.sql), and click **Run**.
3. In **Table Editor**, confirm that `accounts` and `transactions` exist. In **Authentication → Policies**, confirm RLS is enabled and the anon select/insert/update policies exist.
4. Open **Project Settings → API** and copy **Project URL** and the public **anon key**. This project is configured with:

`https://rfctloeelbeikcuonmis.supabase.co`

5. If you are configuring a fresh checkout, add this before `app.js` in `index.html`:

```html
<script>
  window.SUPABASE_CONFIG = {
    url: "YOUR_PROJECT_URL",
    anonKey: "YOUR_PUBLIC_ANON_KEY"
  };
</script>
```

Only the public anon key belongs in browser code. Never add a password or `service_role` key.

After saving the file, reload the site. The header should change from **Local mode** to **Supabase connected**. If the connection fails, the app safely falls back to browser local storage.

## Concept map

```text
User action
  ├─ Create account ──> app.js ──> Account / SavingsAccount in logic.js ──> accounts table
  ├─ Deposit          ──> Account.deposit() ──> transaction history ──> transactions table
  ├─ Withdraw         ──> Account.withdraw() ──> non-negative balance check
  └─ Transfer         ──> transfer() ──> 2% fee ──> two transaction records

logic.js = rules and classes
app.js   = event handlers, persistence, and rendering
style.css = responsive Pastel School visual system
tests.html = five self-tests for logic.js
```

## AI log

1. Prompt: “Read this exam handout and identify the project requirements for Radomir Konovalov.”
2. Prompt: “Build a complete responsive Mini Bank app with Account and SavingsAccount classes, transfer fee logic, history, and Supabase-ready persistence.”
3. Prompt: “Create a Pastel School design with accessible labels, empty/error/success states, a concept map, and five self-tests.”

One mistake caught: an early design direction treated the page as a generic finance dashboard. The project specifically asks for a Pastel School theme, so the final interface uses a softer school-notebook palette and keeps the 2% transfer rule visible beside the transfer action.

## Run locally

Open `index.html` in a browser. Use `tests.html` to run the five self-tests. The app stores local data in the browser until Supabase is configured.

## GitHub Pages checklist

Enable Settings → Pages → Deploy from branch → `main` → `/ (root)`, then place the live link above. Create at least eight commits during the exam, including the teacher’s requested change with a commit message beginning `CHANGE:`.
