# 📝 Session 2 Notes — Registration Form

> Study checklist + debug drill. This file changes **no code**.
> Use it before / during the next session.

---

## ✅ What you already fixed (Session 1 → 2)

- [x] `index.html:8` — script now points to `index.js` (was `server.js`)
- [x] `index.js:8–10` — reading `.value` from inputs (was sending DOM elements)
- [x] `index.js:22` — header object syntax fixed (was a syntax error)
- [x] `index.js:25` — success check now `res.data.success`
- [x] `userController.js:16` — `const u` → `let u` (reassignment bug)
- [x] `backend/index.js:21` — removed the `/index.html` path from CORS origin

Good progress. The request logic is now conceptually correct.

---

## 🔴 THE current blocker — `index.js:1`

```js
import axios from "axios";
```

`index.html:8` loads the file as a **classic script** (no `type="module"`).

### What goes wrong
- Classic scripts **cannot** use `import`.
- Browser error: `Uncaught SyntaxError: Cannot use import statement outside a module`
- The **whole file fails to parse** → no submit listener → form does a real POST → page reloads.

### Why `node --check` lied
Node 24 auto-detects ESM syntax and passes. **Node ≠ browser.**
Always test in the real runtime (the browser console).

### Even `type="module"` is not enough
Bare `"axios"` cannot be resolved by the browser:
`Failed to resolve module specifier "axios"`.

### Pick ONE way to load axios
1. **CDN classic script** + remove the `import`  ← simplest for Live Server
2. **CDN ES module** with a full URL + `type="module"`
3. **Bundler** (Vite/Webpack) — then `import axios from "axios"` works

Do not mix a `import` statement with a classic `<script>`.

---

## 🔴 Silent fallback — `index.html:12`

`<form method="POST" id="form">` with no action.

- `preventDefault()` only works if the listener attached.
- If JS dies, the browser POSTs to the current URL (Live Server) → reload / 405.
- A page reload on submit is often **"my JS never ran"**, not "my backend is wrong."

---

## 🟠 Still unfixed from Session 1

- [ ] **Program dropdown is decorative** — `index.html:27` (`name="course"` is never read; model has no `course` field)
- [ ] **Password hash leaked** — `userController.js:38` returns the full `u` document
- [ ] **`email` not `required`** — `userModel.js:16` (`unique` is an index, not a validator)
- [ ] **`dotenv` working directory** — `.env` is in `backend/`; run the server from `backend/`
- [ ] **CORS origin fragility** — `localhost` ≠ `127.0.0.1`; `file://` origin is `null`
- [ ] **Redundant import path** — `backend/index.js:6` (`../backend/...` → `./router/...`)

---

## 🟡 Polish

- [ ] `Content-Type` header unnecessary — axios sets JSON when you pass an object
- [ ] Rename `f` → `payload` / `body`
- [ ] Typos: "sucessfull", "Submition"
- [ ] Add `required` / `minlength`; enforce a password minimum
- [ ] `type="module"` makes `defer` redundant
- [ ] Advanced: handle Mongo duplicate-key error `11000` (don't let the race become a 500)

---

## 🧪 Debug drill (do in order)

1. Open page → **F12 → Console**. Expect the red `Cannot use import statement` error.
2. Fix how axios is loaded. Reload.
3. Console clean → **Network** tab → check the `submit` request returns `201`.
4. Still blocked → compare the request **Origin** with the CORS config exactly.
5. Then test: empty fields, duplicate email, short password.

---

## 🎯 One sentence to remember

> `import` is bundler/Node syntax. A `<script>` without `type="module"` is a classic script. Mixing them kills the whole file before any of your code runs.

---

## 🧠 Quick quiz (answers below)

1. Why does `node --check index.js` pass but the browser still throws?
2. What origin does the browser send for `file:///C:/.../index.html`?
3. `localhost:5500` vs `127.0.0.1:5500` — same origin or different?
4. Does `npm install axios` make `axios` available in a browser `<script>`? Why?
5. Where does `dotenv.config()` look for `.env`?

### Answers
1. Node 24 auto-detects module syntax; browsers require an explicit `type="module"`.
2. `null` (opaque origin) — so it won't match any allowed origin.
3. **Different** — the hostname is part of the origin.
4. **No** — the browser can't read `node_modules` without a bundler or a CDN/module URL.
5. In the current working directory (the folder the command is run from).
