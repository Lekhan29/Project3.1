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
      return escapeHtml(s).replace(/`/g, "&#96;");
    }
  
    // Expose for debugging
    window.__QT__ = { get tasks(){ return tasks; }, set tasks(v){ tasks=v; save(); render(); } };
  })();
  
  // QuickTasks — Mood Tracker (LocalStorage + Recent list)
  // Data shape: { id, emoji, note, ts }
  
  (function () {
    const LS_KEY = "qt.moods";
  
    // --- DOM
    const form = document.getElementById("mood-form");
    const list = document.getElementById("mood-list");
  
    if (!form || !list) return; // safety
  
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
  
      // Delete a mood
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
  
    // --- Tiny XSS guard
    function escapeHtml(s) {
      return s.replace(/[&<>"']/g, (c) => (
        { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
      ));
    }
  })();
  