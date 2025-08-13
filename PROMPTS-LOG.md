
---

## `PROMPTS-LOG.md`
```md
# PROMPTS LOG

> Copy/paste every prompt you give the AI and the AI's full response here.

## Entry 1 — Project Setup
**Prompt:** I have a final project due tonight. I need to build a very simple web app using only vanilla JS, standard CSS, and semantic HTML—no front-end frameworks. It can store data in LocalStorage. Please help me step by step, one step at a time from setup to submission. Start by telling me exactly which files to create and give me minimal starter content so I can see something in the browser.  

**AI Response:** Awesome—let’s keep it super simple and clean. We’ll make a small app called QuickTasks (To-Do + Mood Tracker) using Vanilla JS + CSS + semantic HTML and LocalStorage (no backend). Here’s Step 1.

Create a folder: quicktasks

Inside it, create these files:

index.html
style.css
script.js
README.md
PROMPTS-LOG.md
.gitignore


index.html

<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>QuickTasks — To-Do + Mood Tracker</title>
  <meta name="description" content="A simple to-do + mood tracker built with Vanilla JS and LocalStorage." />
  <link rel="stylesheet" href="./style.css" />
</head>
<body>
  <header>
    <h1>QuickTasks</h1>
    <p role="doc-subtitle">To-Do + Mood Tracker (Vanilla JS)</p>
  </header>

  <main id="app" aria-live="polite">
    <p>App is loading…</p>
  </main>

  <footer>
    <small>&copy; <span id="year"></span> QuickTasks</small>
  </footer>

  <script defer src="./script.js"></script>
</body>
</html>


style.css

:root {
  --bg: #0f1216;
  --panel: #151a21;
  --text: #e8eef6;
  --muted: #9fb0c3;
  --accent: #62a1ff;
  --ring: #2a6bff3d;
}

* { box-sizing: border-box; }

html, body {
  height: 100%;
}

body {
  margin: 0;
  font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.5;
  display: grid;
  grid-template-rows: auto 1fr auto;
  min-height: 100svh;
}

header, footer {
  padding: 16px 20px;
  background: var(--panel);
  border-bottom: 1px solid #223042;
}

footer { border-top: 1px solid #223042; border-bottom: 0; }

h1 { margin: 0 0 4px; font-size: 1.6rem; }
[role="doc-subtitle"] { color: var(--muted); margin: 0; }

main {
  padding: 20px;
  max-width: 900px;
  width: 100%;
  margin: 0 auto;
}

.card {
  background: var(--panel);
  border: 1px solid #223042;
  border-radius: 14px;
  padding: 16px;
  box-shadow: 0 0 0 0 transparent;
  transition: box-shadow .2s ease;
}

.card:focus-within {
  box-shadow: 0 0 0 4px var(--ring);
  outline: none;
}


script.js

document.addEventListener("DOMContentLoaded", () => {
  const app = document.getElementById("app");
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  app.innerHTML = `
    <section class="card" tabindex="0">
      <h2>Welcome 👋</h2>
      <p>This will become our To-Do + Mood Tracker using only Vanilla JS and LocalStorage.</p>
      <p>Next steps will add the UI and data logic.</p>
    </section>
  `;

  console.log("QuickTasks scaffold ready.");
});


README.md

# QuickTasks — To-Do + Mood Tracker (Vanilla JS)

A minimal web app built with **semantic HTML**, **standard CSS**, and **vanilla JavaScript**.  
Data is saved locally using the **Browser LocalStorage API**.

## How to run
1. Download or clone the repo.
2. Open `index.html` directly in your browser, or use a simple static server.
   - Example (Python): `python3 -m http.server 5173` then visit http://localhost:5173


PROMPTS-LOG.md — (this file; keep adding entries like this one as we go)

.gitignore

node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-lock.yaml
.DS_Store
Thumbs.db
.vscode/
.idea/
dist/
.tmp/


Initialize git:

git init
git add .
git commit -m "chore: scaffold QuickTasks (Vanilla JS + LocalStorage)"


## Entry 2 — Basic HTML structure & layout
**Prompt:** Now please replace the placeholder main area with two panels: a Tasks panel and a Mood panel. Keep it semantic and accessible (labels, fieldsets, aria where helpful). Also give me the extra CSS needed for layout, controls, chips, and the mood emoji radios. Keep the JS minimal for now—just a stub that sets the year.    
**AI Response:** Here’s the static structure and base styles. Replace your <main>…</main> and append the CSS. Also set up a tiny script.js stub for now.

index.html (replace the <main>…</main> with:)

<main id="app" aria-live="polite">
  <section class="grid">
    <!-- To-Do Panel -->
    <section class="card" aria-labelledby="todos-title">
      <header class="section-head">
        <h2 id="todos-title">Tasks</h2>
        <p class="muted">Add, check off, and filter your tasks.</p>
      </header>

      <form id="todo-form" class="row" autocomplete="off" aria-label="Add a new task">
        <label class="visually-hidden" for="todo-input">Task</label>
        <input id="todo-input" name="title" type="text" placeholder="Add a task…" required />
        <select id="todo-priority" name="priority" aria-label="Priority">
          <option value="normal" selected>Priority: Normal</option>
          <option value="high">Priority: High</option>
          <option value="low">Priority: Low</option>
        </select>
        <button type="submit" class="btn">Add</button>
      </form>

      <div class="row wrap gap">
        <button class="chip is-active" data-filter="all" aria-pressed="true">All</button>
        <button class="chip" data-filter="active" aria-pressed="false">Active</button>
        <button class="chip" data-filter="done" aria-pressed="false">Done</button>
        <button class="chip" data-action="clear-completed">Clear Completed</button>
      </div>

      <ul id="todo-list" class="list" aria-label="Task list">
        <!-- items will render here -->
      </ul>

      <footer class="list-foot">
        <span id="todo-count" class="muted">0 items</span>
      </footer>
    </section>

    <!-- Mood Panel -->
    <section class="card" aria-labelledby="mood-title">
      <header class="section-head">
        <h2 id="mood-title">Mood</h2>
        <p class="muted">Log how you feel today.</p>
      </header>

      <form id="mood-form" class="col" aria-label="Log mood">
        <fieldset>
          <legend class="visually-hidden">Pick your mood</legend>
          <div class="row wrap gap">
            <label class="mood">
              <input type="radio" name="mood" value="😀" required />
              <span role="img" aria-label="Very happy">😀</span>
            </label>
            <label class="mood">
              <input type="radio" name="mood" value="🙂" />
              <span role="img" aria-label="Happy">🙂</span>
            </label>
            <label class="mood">
              <input type="radio" name="mood" value="😐" />
              <span role="img" aria-label="Neutral">😐</span>
            </label>
            <label class="mood">
              <input type="radio" name="mood" value="🙁" />
              <span role="img" aria-label="Sad">🙁</span>
            </label>
            <label class="mood">
              <input type="radio" name="mood" value="😡" />
              <span role="img" aria-label="Angry">😡</span>
            </label>
          </div>
        </fieldset>

        <label for="mood-note" class="visually-hidden">Notes (optional)</label>
        <textarea id="mood-note" name="note" rows="3" placeholder="Add a short note (optional)…"></textarea>

        <button type="submit" class="btn">Save Mood</button>
      </form>

      <h3 class="subhead">Recent moods</h3>
      <ul id="mood-list" class="list tight" aria-label="Recent mood entries">
        <!-- mood entries render here -->
      </ul>
    </section>
  </section>
</main>


style.css (append)

/* Layout helpers */
.grid {
  display: grid;
  gap: 20px;
}
@media (min-width: 880px) {
  .grid {
    grid-template-columns: 1fr 1fr;
    align-items: start;
  }
}
.section-head { margin-bottom: 12px; }
.subhead { margin: 18px 0 8px; font-size: 1rem; color: var(--muted); }

.row { display: flex; gap: 10px; align-items: center; }
.col { display: flex; flex-direction: column; gap: 10px; }
.wrap { flex-wrap: wrap; }
.gap { gap: 8px; }
.muted { color: var(--muted); }

/* A11y */
.visually-hidden {
  position: absolute !important;
  height: 1px; width: 1px;
  overflow: hidden; clip: rect(1px, 1px, 1px);
  white-space: nowrap;
}

/* Controls */
input[type="text"], select, textarea {
  background: #0f141b;
  color: var(--text);
  border: 1px solid #243244;
  border-radius: 10px;
  padding: 10px 12px;
  outline: none;
}
input[type="text"]:focus, select:focus, textarea:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--ring);
}

.btn {
  border: 1px solid #2a6bff55;
  background: linear-gradient(180deg, #2a6bff22, #2a6bff11);
  color: var(--text);
  padding: 10px 14px;
  border-radius: 10px;
  cursor: pointer;
}
.btn:hover { border-color: var(--accent); }

/* Chips / filters */
.chip {
  background: #10161e;
  border: 1px solid #243244;
  color: var(--text);
  padding: 6px 10px;
  border-radius: 999px;
  cursor: pointer;
  font-size: .9rem;
}
.chip.is-active, .chip:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--ring);
}

/* Lists */
.list { list-style: none; padding: 0; margin: 12px 0; }
.list li {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 10px;
  align-items: center;
  padding: 10px 12px;
  border: 1px solid #243244;
  border-radius: 10px;
  background: #0f141b;
  margin-bottom: 8px;
}
.list.tight li { padding: 8px 10px; }

.todo-title.done { text-decoration: line-through; color: var(--muted); }
.badge {
  font-size: .75rem;
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid #2a6bff55;
}

/* Mood radios */
.mood {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 42px; width: 42px;
  border-radius: 10px;
  border: 1px solid #243244;
  background: #0f141b;
  cursor: pointer;
}
.mood input { display: none; }
.mood:has(input:checked) {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--ring);
}


script.js (temporary)

document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Logic coming in next steps.
  console.log("UI skeleton ready. Next: interactivity + LocalStorage.");
});

## Entry 3 — To-Do logic with LocalStorage
**Prompt:** Now wire up the Tasks panel fully. I want add ,list, toggle done, inline edit, delete, filters and a Clear Completed button. also save everything in localstorage. Please give me the complete css that includes this logic.
**AI Response:** Here’s a complete Tasks module using LocalStorage, with filters and inline edits. Replace your script.js with the code below (we’ll add the Mood logic next, in a separate IIFE).

script.js (Tasks IIFE)

// QuickTasks — Tasks (LocalStorage + Filters)
// Data shape: { id, title, done, priority, createdAt }

(function () {
  const LS_KEY = "qt.tasks";

  // --- DOM
  const yearEl = document.getElementById("year");
  const form = document.getElementById("todo-form");
  const input = document.getElementById("todo-input");
  const prioritySel = document.getElementById("todo-priority");
  const list = document.getElementById("todo-list");
  const countEl = document.getElementById("todo-count");
  const chips = Array.from(document.querySelectorAll(".chip"));
  const clearBtn = document.querySelector('[data-action="clear-completed"]');

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // --- State
  let tasks = load();
  let filter = "all"; // all | active | done

  // --- Init
  render();
  bindEvents();

  // --- Storage helpers
  function load() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }
  function save() {
    localStorage.setItem(LS_KEY, JSON.stringify(tasks));
  }

  // --- ID
  function uid() {
    return Math.random().toString(36).slice(2, 10);
  }

  // --- Events
  function bindEvents() {
    // Add task
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = input.value.trim();
      const priority = prioritySel.value || "normal";
      if (!title) return;

      tasks.unshift({
        id: uid(),
        title,
        done: false,
        priority,
        createdAt: Date.now(),
      });
      save();
      input.value = "";
      prioritySel.value = "normal";
      render();
      input.focus();
    });

    // Filter chips
    chips.forEach((chip) => {
      const f = chip.dataset.filter;
      if (!f) return;
      chip.addEventListener("click", () => {
        filter = f;
        chips.forEach((c) => {
          const active = c.dataset.filter === filter;
          c.classList.toggle("is-active", active);
          c.setAttribute("aria-pressed", String(active));
        });
        render();
      });
    });

    // Clear completed
    clearBtn.addEventListener("click", () => {
      const before = tasks.length;
      tasks = tasks.filter((t) => !t.done);
      if (tasks.length !== before) {
        save();
        render();
      }
    });

    // Delegated list actions
    list.addEventListener("click", (e) => {
      const target = e.target;
      // Toggle checkbox
      if (target.matches('input[type="checkbox"][data-id]')) {
        const id = target.getAttribute("data-id");
        toggleDone(id, target.checked);
        return;
      }
      // Delete
      if (target.matches('button[data-delete]')) {
        const id = target.getAttribute("data-delete");
        removeTask(id);
        return;
      }
    });

    // Edit on blur/Enter
    list.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && e.target.matches('input.todo-edit[data-id]')) {
        e.preventDefault();
        e.target.blur();
      }
    });
    list.addEventListener("blur", (e) => {
      if (e.target.matches('input.todo-edit[data-id]')) {
        const id = e.target.getAttribute("data-id");
        const next = e.target.value.trim();
        renameTask(id, next);
      }
    }, true);
  }

  // --- Mutations
  function toggleDone(id, checked) {
    const t = tasks.find((x) => x.id === id);
    if (!t) return;
    t.done = !!checked;
    save();
    renderCountOnly();
    // keep DOM class in sync without full re-render
    const titleEl = list.querySelector(`span.todo-title[data-id="${id}"]`);
    if (titleEl) titleEl.classList.toggle("done", t.done);
  }

  function removeTask(id) {
    const before = tasks.length;
    tasks = tasks.filter((t) => t.id !== id);
    if (tasks.length !== before) {
      save();
      render();
    }
  }

  function renameTask(id, nextTitle) {
    const t = tasks.find((x) => x.id === id);
    if (!t) return;
    if (!nextTitle) {
      // empty title => delete
      removeTask(id);
      return;
    }
    if (t.title !== nextTitle) {
      t.title = nextTitle;
      save();
      // update visible text
      const titleSpan = list.querySelector(`span.todo-title[data-id="${id}"]`);
      if (titleSpan) titleSpan.textContent = nextTitle;
    }
  }

  // --- Rendering
  function render() {
    const filtered = applyFilter(tasks, filter);
    if (filtered.length === 0) {
      list.innerHTML = `<li class="empty muted">No tasks here yet.</li>`;
    } else {
      list.innerHTML = filtered.map(renderItem).join("");
    }
    renderCountOnly();
  }

  function renderCountOnly() {
    const total = tasks.length;
    const active = tasks.filter((t) => !t.done).length;
    const word = total === 1 ? "item" : "items";
    countEl.textContent = `${total} ${word} (${active} active)`;

    // reflect active tasks in the document title
    const base = "QuickTasks — To-Do + Mood Tracker";
    document.title = active > 0 ? `(${active}) ${base}` : base;
  }

  function applyFilter(rows, f) {
    if (f === "active") return rows.filter((t) => !t.done);
    if (f === "done") return rows.filter((t) => t.done);
    return rows;
  }

  function renderItem(t) {
    const priorityBadge = `<span class="badge" title="Priority">${t.priority}</span>`;
    return `
      <li>
        <input type="checkbox" aria-label="Mark done"
               ${t.done ? "checked" : ""} data-id="${t.id}" />
        <div class="col">
          <span class="todo-title ${t.done ? "done" : ""}" data-id="${t.id}">${escapeHtml(t.title)}</span>
          <input class="todo-edit" data-id="${t.id}" value="${escapeAttr(t.title)}" aria-label="Edit title" />
        </div>
        <div class="row" style="gap:6px">
          ${priorityBadge}
          <button class="btn" data-delete="${t.id}" aria-label="Delete task">Delete</button>
        </div>
      </li>
    `;
  }

  // --- Tiny XSS guards for user input
  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, (c) => (
      { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
    ));
  }
  function escapeAttr(s) {
    // also escape backticks for attribute contexts
    return escapeHtml(s).replace(/`/g, "&#96;");
  }

  // Expose for debugging (optional)
  window.__QT__ = { get tasks(){ return tasks; }, set tasks(v){ tasks=v; save(); render(); } };
})();


(Optional CSS nicety)

/* To-do inline editor */
.todo-edit {
  background: transparent;
  border: 1px dashed #243244;
  border-radius: 8px;
  padding: 6px 8px;
  color: var(--text);
  font-size: .95rem;
}
.todo-edit:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--ring);
}


## Entry 4 — Mood tracker logic
**Prompt:** add the Mood tracker logic. I want to select an emoji, optionally add a note, save it, and show the 7 most recent entries with timestamps. Store these in LocalStorage as well. Include delete for entries. Please give me a self-contained block I can add below the Tasks IIFE in script.js, plus any minimal CSS for the mood list.  
**AI Response:** Add this new IIFE at the end of script.js, after the Tasks code. Then append the CSS.

script.js (append this block)

// QuickTasks — Mood Tracker (LocalStorage + Recent list)
// Data shape: { id, emoji, note, ts }

(function () {
  const LS_KEY = "qt.moods";

  // --- DOM
  const form = document.getElementById("mood-form");
  const list = document.getElementById("mood-list");

  if (!form || !list) return; // safety if HTML changed

  // --- State
  let moods = load();

  // --- Init
  render();
  bind();

  // --- Storage
  function load() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }
  function save() {
    localStorage.setItem(LS_KEY, JSON.stringify(moods));
  }

  // --- ID
  function uid() {
    return Math.random().toString(36).slice(2, 10);
  }

  // --- Events
  function bind() {
    // Submit mood
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const emoji = form.querySelector('input[name="mood"]:checked');
      const noteEl = document.getElementById("mood-note");
      const note = (noteEl?.value || "").trim();

      if (!emoji) return;

      moods.unshift({
        id: uid(),
        emoji: emoji.value,
        note,
        ts: Date.now(),
      });
      save();
      render();

      // reset form
      emoji.checked = false;
      if (noteEl) noteEl.value = "";
      form.querySelector('input[name="mood"]')?.focus();
    });

    // Delete a mood (event delegation)
    list.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-del]");
      if (!btn) return;
      const id = btn.getAttribute("data-del");
      const before = moods.length;
      moods = moods.filter((m) => m.id !== id);
      if (moods.length !== before) {
        save();
        render();
      }
    });
  }

  // --- Render
  function render() {
    // show most recent up to 7
    const recent = moods.slice(0, 7);
    if (!recent.length) {
      list.innerHTML = `<li class="empty muted">No moods logged yet.</li>`;
      return;
    }
    list.innerHTML = recent.map(renderItem).join("");
  }

  function renderItem(m) {
    const date = new Date(m.ts);
    const nice = date.toLocaleString(undefined, {
      year: "numeric", month: "short", day: "2-digit",
      hour: "2-digit", minute: "2-digit"
    });
    const note = m.note ? escapeHtml(m.note) : "";
    return `
      <li class="mood-item">
        <div class="mood-emoji" aria-hidden="true">${m.emoji}</div>
        <div class="col">
          <div class="meta muted">${nice}</div>
          ${note ? `<div class="note">${note}</div>` : ""}
        </div>
        <div>
          <button class="btn" data-del="${m.id}" aria-label="Delete mood entry">Delete</button>
        </div>
      </li>
    `;
  }

  // --- Tiny XSS guard for notes
  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, (c) => (
      { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
    ));
  }
})();


style.css (append)

/* Mood list */
.mood-item {
  grid-template-columns: 46px 1fr auto;
}
.mood-emoji {
  font-size: 1.6rem;
  line-height: 1;
  display: grid;
  place-items: center;
  height: 42px; width: 42px;
  border-radius: 10px;
  border: 1px solid #243244;
  background: #0f141b;
}
.meta { font-size: .85rem; }
.note { margin-top: 2px; }
.empty { padding: 12px; text-align: center; }


## Entry 5 — Polish + docs
**Prompt:** Let’s do a quick final pass for accessibility and ux. Add a skip link, make the items count announce updates for screen readers, and show friendly empty states. Also finalize the readme and confirm the .gitignore is present. Please give me the exact diffs/blocks to paste.  
**AI Response:** Let’s do a quick final pass for accessibility and UX. Add a skip link, make the items count announce updates for screen readers, and show friendly empty states. Also finalize the README and confirm the .gitignore is present. Please give me the exact diffs/blocks to paste.

AI Response:
You got it—tiny but helpful tweaks, plus docs.

index.html (two tweaks)

Add a skip link right after <body>:

<body>
  <a class="skip-link" href="#app">Skip to app</a>
  <header>


Make the items count a live region. In the Tasks footer, change:

<span id="todo-count" class="muted">0 items</span>


to:

<span id="todo-count" class="muted" aria-live="polite">0 items</span>


style.css (append skip-link + keep our other styles)

/* Skip link */
.skip-link {
  position: absolute;
  left: -9999px;
  top: -9999px;
  background: #ffffff;
  color: #000;
  padding: 8px 12px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  z-index: 1000;
}
.skip-link:focus {
  left: 12px;
  top: 12px;
}


script.js (replace the render() + renderCountOnly() in the Tasks IIFE with:)

  function render() {
    const filtered = applyFilter(tasks, filter);
    if (filtered.length === 0) {
      list.innerHTML = `<li class="empty muted">No tasks here yet.</li>`;
    } else {
      list.innerHTML = filtered.map(renderItem).join("");
    }
    renderCountOnly();
  }

  function renderCountOnly() {
    const total = tasks.length;
    const active = tasks.filter((t) => !t.done).length;
    const word = total === 1 ? "item" : "items";
    countEl.textContent = `${total} ${word} (${active} active)`;

    // also reflect active tasks in the document title
    const base = "QuickTasks — To-Do + Mood Tracker";
    document.title = active > 0 ? `(${active}) ${base}` : base;
  }


README.md (final)

# QuickTasks — To-Do + Mood Tracker (Vanilla JS)

A minimal, framework-free web app built with **semantic HTML**, **standard CSS**, and **vanilla JavaScript**.  
Data is saved locally using the **Browser LocalStorage API**. No backend required.

## Features
- ✅ Add, edit, complete, delete tasks
- ✅ Priority badge (low / normal / high)
- ✅ Filters: All / Active / Done + “Clear Completed”
- ✅ Mood tracker with emoji + optional note (shows 7 most recent)
- ✅ LocalStorage persistence
- ✅ Accessible touches: skip link, live updates for counts, keyboard-friendly controls

## How to run
You can open `index.html` directly, or serve the folder with a simple static server.

- Double-click `index.html`, or
- Python:  
  ```bash
  python3 -m http.server 5173
  # Visit http://localhost:5173


Node (optional, if installed):

npx serve .
# or any static server

Resetting data

Clear your browser storage for this site, or remove these keys from DevTools > Application > Local Storage:

qt.tasks

qt.moods

Project Structure
quicktasks/
├─ index.html
├─ style.css
├─ script.js
├─ PROMPTS-LOG.md
├─ README.md
└─ .gitignore

Constraints satisfied

Vanilla JS + standard CSS + semantic HTML only

No front-end frameworks or UI libraries

Data stored via LocalStorage (no API keys)

PROMPTS-LOG.md included (prompt/response transcript)

.gitignore present

License

MIT


**.gitignore** (confirmed)
```gitignore
# Node / tooling
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-lock.yaml

# OS / editor
.DS_Store
Thumbs.db
.vscode/
.idea/

# Build or temp
dist/
.tmp/


Commit:

git add .
git commit -m "feat: a11y polish (skip link, live count) + README finalized"

