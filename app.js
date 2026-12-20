const STORAGE_KEY = "systems_roadmap_v1";

const DEFAULT_PHASES = [
  {
    id: "c",
    badge: "Phase 1 · 2–4 weeks",
    badgeClass: "badge-c",
    title: "C — Memory Mental Model",
    goal: "Understand pointers, strings, structs, file I/O, and manual memory (malloc/free).",
    items: [
      {
        id: "c-1",
        title: "Read Beej's Guide: Pointers, Arrays & Strings",
        desc: "Understand & and *, array-to-pointer decay, and null-terminated strings."
      },
      {
        id: "c-2",
        title: "Read Beej's Guide: Structs, File I/O & Manual Memory Allocation",
        desc: "Learn fopen/fgets/fclose and malloc/realloc/free without leaks."
      },
      {
        id: "c-3",
        title: "Solve Advent of Code (Days 1–5) in C",
        desc: "Compile with -Wall -Wextra -g -fsanitize=address,undefined."
      },
      {
        id: "c-4",
        title: "Solve Advent of Code (Days 6–10) in C",
        desc: "Practice parsing, 2D grids, and dynamic arrays."
      },
      {
        id: "c-5",
        title: "Capstone: Build a mini CLI tool (wc or hexdump clone)",
        desc: "Use argc/argv, fopen/fread, and verify zero leaks under AddressSanitizer."
      }
    ]
  },
  {
    id: "go",
    badge: "Phase 2 · 4–8 weeks",
    badgeClass: "badge-go",
    title: "Go & TUI Applications",
    goal: "Learn Go's simplicity, interfaces, and goroutines—and ship interactive terminal apps.",
    items: [
      {
        id: "go-1",
        title: "Complete A Tour of Go",
        desc: "Focus on slices, maps, structs, interfaces, and if err != nil."
      },
      {
        id: "go-2",
        title: "Learn Goroutines & Channels (Go by Example)",
        desc: "Understand concurrent tasks and passing data safely."
      },
      {
        id: "go-3",
        title: "Project 1: Plain Go CLI tool",
        desc: "Fetch JSON from an API or parse local files using net/http and encoding/json."
      },
      {
        id: "go-4",
        title: "Learn Bubble Tea + Lip Gloss + Bubbles",
        desc: "Master the Elm architecture (Model -> Update -> View) for terminal UIs."
      },
      {
        id: "go-5",
        title: "Project 2: First TUI (Todo manager or Pomodoro timer)",
        desc: "Keyboard navigation, lists, and clean terminal styling."
      },
      {
        id: "go-6",
        title: "Project 3: Concurrent TUI (Log tailer or system monitor)",
        desc: "Stream live updates into your Bubble Tea UI using goroutines."
      }
    ]
  },
  {
    id: "rust",
    badge: "Phase 3 · 6+ weeks",
    badgeClass: "badge-rust",
    title: "Rust — Ownership & Systems Safety",
    goal: "Connect your C memory intuition with Rust's borrow checker, traits, and Cargo.",
    items: [
      {
        id: "rust-1",
        title: "Read The Rust Book (Chapters 1–6) + Brown Quizzes",
        desc: "Ownership, borrowing, references, slices, structs, enums, and match."
      },
      {
        id: "rust-2",
        title: "Work through Rustlings exercises",
        desc: "Build muscle memory by reading and fixing Rust compiler errors."
      },
      {
        id: "rust-3",
        title: "Learn Error Handling, Generics & Traits (Chapters 9–10)",
        desc: "Use Option<T>, Result<T, E>, and the ? operator cleanly."
      },
      {
        id: "rust-4",
        title: "Project 1: Port your C CLI tool to Rust",
        desc: "Rebuild your grep/hexdump/wc tool using Cargo and clap."
      },
      {
        id: "rust-5",
        title: "Project 2: Build a Rust TUI with Ratatui",
        desc: "Compare building a TUI in Ratatui vs. Go's Bubble Tea."
      }
    ]
  }
];

const BOOKS = [
  {
    phase: "Phase 1 · C",
    badgeClass: "badge-c",
    title: "Beej's Guide to C Programming",
    why: "Your current anchor: clear mental models for pointers, memory, structs, and file I/O.",
    url: "https://beej.us/guide/bgc/"
  },
  {
    phase: "Phase 1 · C",
    badgeClass: "badge-c",
    title: "Advent of Code",
    why: "Daily parsing and algorithm puzzles that force you to write and debug C yourself.",
    url: "https://adventofcode.com/"
  },
  {
    phase: "Phase 1 · C",
    badgeClass: "badge-c",
    title: "Beej's Guide to Network Programming",
    why: "Optional follow-up if you want to learn POSIX sockets in C using the same style.",
    url: "https://beej.us/guide/bgnet/"
  },
  {
    phase: "Phase 2 · Go",
    badgeClass: "badge-go",
    title: "Go by Example",
    why: "Closest match to Beej's code-first style—every Go feature taught with short, annotated programs.",
    url: "https://gobyexample.com/"
  },
  {
    phase: "Phase 2 · Go",
    badgeClass: "badge-go",
    title: "A Tour of Go",
    why: "Official interactive tutorial you can run right in the browser to learn syntax fast.",
    url: "https://go.dev/tour/"
  },
  {
    phase: "Phase 2 · Go",
    badgeClass: "badge-go",
    title: "Go 101",
    why: "Deep dive into Go's memory model, pointers, slices, and concurrency internals—very Beej-like.",
    url: "https://go101.org/"
  },
  {
    phase: "Phase 2 · Go",
    badgeClass: "badge-go",
    title: "Learn Go with Tests",
    why: "Hands-on book that teaches Go by building real CLI/HTTP/concurrency code test-first.",
    url: "https://quii.gitbook.io/learn-go-with-tests"
  },
  {
    phase: "Phase 2 · TUI",
    badgeClass: "badge-go",
    title: "Bubble Tea + Lip Gloss",
    why: "The go-to Go TUI framework with great examples for lists, inputs, and layouts.",
    url: "https://github.com/charmbracelet/bubbletea"
  },
  {
    phase: "Phase 3 · Rust",
    badgeClass: "badge-rust",
    title: "The Rust Book (Brown Interactive Edition)",
    why: "The official Rust book enhanced with memory diagrams and quizzes for ownership & borrowing.",
    url: "https://rust-book.cs.brown.edu/"
  },
  {
    phase: "Phase 3 · Rust",
    badgeClass: "badge-rust",
    title: "Rust by Example",
    why: "Learn Rust through runnable, annotated code snippets instead of walls of text.",
    url: "https://doc.rust-lang.org/rust-by-example/"
  },
  {
    phase: "Phase 3 · Rust",
    badgeClass: "badge-rust",
    title: "Google's Comprehensive Rust",
    why: "Practical systems-engineer course with exercises and deep dives into how Rust works.",
    url: "https://google.github.io/comprehensive-rust/"
  },
  {
    phase: "Phase 3 · Rust",
    badgeClass: "badge-rust",
    title: "Rustlings",
    why: "Small broken-code exercises that train you to work with the Rust compiler.",
    url: "https://github.com/rust-lang/rustlings"
  },
  {
    phase: "Phase 3 · TUI",
    badgeClass: "badge-rust",
    title: "Ratatui",
    why: "Rust's primary TUI library—great for comparing Rust ergonomics against Go's Bubble Tea.",
    url: "https://ratatui.dev/"
  }
];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        completed: parsed.completed || {},
        notes: parsed.notes || {},
        customItems: parsed.customItems || { c: [], go: [], rust: [] },
        journal: parsed.journal || [],
        theme: parsed.theme || "dark"
      };
    }
  } catch (e) {
    console.warn("Failed to load saved state:", e);
  }
  return {
    completed: {},
    notes: {},
    customItems: { c: [], go: [], rust: [] },
    journal: [],
    theme: "dark"
  };
}

let state = loadState();
let activeFilter = "all";
let hideDone = false;
let openNotes = {};

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getAllItems(phase) {
  const custom = state.customItems[phase.id] || [];
  return [...phase.items, ...custom];
}

function renderOverview() {
  let total = 0;
  let done = 0;
  const pillsEl = document.getElementById("phase-pills");
  pillsEl.innerHTML = "";

  DEFAULT_PHASES.forEach((phase) => {
    const items = getAllItems(phase);
    const phaseDone = items.filter((it) => state.completed[it.id]).length;
    total += items.length;
    done += phaseDone;

    const pill = document.createElement("span");
    pill.className = "phase-pill";
    pill.textContent = `${phase.id.toUpperCase()}: ${phaseDone}/${items.length}`;
    pillsEl.appendChild(pill);
  });

  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  document.getElementById("overall-summary").textContent = `${done} of ${total} milestones completed`;
  document.getElementById("overall-pct").textContent = `${pct}%`;
  document.getElementById("overall-bar").style.width = `${pct}%`;
}

function renderPhases() {
  const container = document.getElementById("phases-container");
  container.innerHTML = "";

  DEFAULT_PHASES.filter((p) => activeFilter === "all" || p.id === activeFilter).forEach((phase) => {
    const allItems = getAllItems(phase);
    const doneCount = allItems.filter((it) => state.completed[it.id]).length;
    const visibleItems = hideDone ? allItems.filter((it) => !state.completed[it.id]) : allItems;

    const card = document.createElement("article");
    card.className = "phase-card";

    card.innerHTML = `
      <div class="phase-header">
        <div>
          <span class="phase-badge ${phase.badgeClass}">${phase.badge}</span>
          <h2>${phase.title}</h2>
          <p class="muted">${phase.goal}</p>
        </div>
        <div class="phase-stats">${doneCount} / ${allItems.length} done</div>
      </div>
    `;

    const ul = document.createElement("ul");
    ul.className = "milestone-list";

    visibleItems.forEach((item) => {
      const isDone = !!state.completed[item.id];
      const hasNote = !!(state.notes[item.id] && state.notes[item.id].trim());
      const isNoteOpen = !!openNotes[item.id];
      const isCustom = item.id.startsWith("custom-");

      const li = document.createElement("li");
      li.className = `milestone${isDone ? " done" : ""}`;

      li.innerHTML = `
        <div class="milestone-row">
          <input type="checkbox" class="milestone-check" ${isDone ? "checked" : ""} aria-label="Mark ${item.title} done" />
          <div class="milestone-content">
            <div class="milestone-title">
              ${escapeHtml(item.title)}
              ${hasNote ? '<span class="note-indicator">[note]</span>' : ""}
            </div>
            ${item.desc ? `<div class="milestone-desc">${escapeHtml(item.desc)}</div>` : ""}
          </div>
          <div class="milestone-actions">
            <button type="button" class="btn btn-sm toggle-note-btn">${isNoteOpen ? "Hide note" : "Note"}</button>
            ${isCustom ? '<button type="button" class="btn btn-sm btn-danger delete-custom-btn" title="Delete custom item">Delete</button>' : ""}
          </div>
        </div>
      `;

      li.querySelector(".milestone-check").addEventListener("change", (e) => {
        state.completed[item.id] = e.target.checked;
        saveState();
        renderOverview();
        renderPhases();
      });

      li.querySelector(".toggle-note-btn").addEventListener("click", () => {
        openNotes[item.id] = !openNotes[item.id];
        renderPhases();
      });

      if (isCustom) {
        li.querySelector(".delete-custom-btn").addEventListener("click", () => {
          state.customItems[phase.id] = state.customItems[phase.id].filter((c) => c.id !== item.id);
          delete state.completed[item.id];
          delete state.notes[item.id];
          saveState();
          renderOverview();
          renderPhases();
        });
      }

      if (isNoteOpen) {
        const noteBox = document.createElement("div");
        noteBox.className = "milestone-note-box";
        const textarea = document.createElement("textarea");
        textarea.rows = 3;
        textarea.placeholder = "Write notes, links, or bugs you hit on this milestone...";
        textarea.value = state.notes[item.id] || "";
        textarea.addEventListener("input", (e) => {
          state.notes[item.id] = e.target.value;
          saveState();
        });
        noteBox.appendChild(textarea);
        li.appendChild(noteBox);
      }

      ul.appendChild(li);
    });

    card.appendChild(ul);

    const addForm = document.createElement("form");
    addForm.className = "add-task-form";
    addForm.innerHTML = `
      <input type="text" placeholder="Add a custom milestone to ${phase.id.toUpperCase()}..." required />
      <button type="submit" class="btn btn-sm">Add</button>
    `;
    addForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = addForm.querySelector("input");
      const title = input.value.trim();
      if (!title) return;
      state.customItems[phase.id].push({
        id: `custom-${Date.now()}`,
        title,
        desc: ""
      });
      saveState();
      renderOverview();
      renderPhases();
    });
    card.appendChild(addForm);

    container.appendChild(card);
  });
}

function renderBooks() {
  const container = document.getElementById("books-container");
  container.innerHTML = "";
  BOOKS.forEach((book) => {
    const card = document.createElement("article");
    card.className = "book-card";
    card.innerHTML = `
      <div>
        <span class="phase-badge ${book.badgeClass}">${book.phase}</span>
        <h3>${escapeHtml(book.title)}</h3>
        <p class="book-why">${escapeHtml(book.why)}</p>
      </div>
      <a class="book-link" href="${book.url}" target="_blank" rel="noopener noreferrer">Open resource &rarr;</a>
    `;
    container.appendChild(card);
  });
}

function renderJournal() {
  const list = document.getElementById("journal-list");
  list.innerHTML = "";
  if (state.journal.length === 0) {
    list.innerHTML = '<p class="muted">No study notes yet. Add your first note above!</p>';
    return;
  }

  state.journal.forEach((entry) => {
    const card = document.createElement("article");
    card.className = "journal-entry";
    card.innerHTML = `
      <div class="journal-entry-head">
        <div>
          <strong>${escapeHtml(entry.title)}</strong>
          <span class="journal-meta"> &middot; ${escapeHtml(entry.phase)} &middot; ${escapeHtml(entry.date)}</span>
        </div>
        <button class="btn btn-sm btn-danger">Delete</button>
      </div>
      <p class="journal-body">${escapeHtml(entry.body)}</p>
    `;
    card.querySelector("button").addEventListener("click", () => {
      state.journal = state.journal.filter((j) => j.id !== entry.id);
      saveState();
      renderJournal();
    });
    list.appendChild(card);
  });
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function applyTheme() {
  document.body.classList.toggle("light", state.theme === "light");
}

function setupEvents() {
  document.querySelectorAll(".tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
    });
  });

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      activeFilter = chip.dataset.filter;
      renderPhases();
    });
  });

  document.getElementById("hide-done-toggle").addEventListener("change", (e) => {
    hideDone = e.target.checked;
    renderPhases();
  });

  document.getElementById("journal-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const phase = document.getElementById("journal-phase").value;
    const titleEl = document.getElementById("journal-title");
    const bodyEl = document.getElementById("journal-body");
    const title = titleEl.value.trim();
    const body = bodyEl.value.trim();
    if (!title || !body) return;

    state.journal.unshift({
      id: `j-${Date.now()}`,
      phase,
      title,
      body,
      date: new Date().toISOString().slice(0, 10)
    });
    saveState();
    titleEl.value = "";
    bodyEl.value = "";
    renderJournal();
  });

  document.getElementById("theme-btn").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  });

  document.getElementById("export-btn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `systems-roadmap-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("import-input").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        state = {
          completed: imported.completed || {},
          notes: imported.notes || {},
          customItems: imported.customItems || { c: [], go: [], rust: [] },
          journal: imported.journal || [],
          theme: imported.theme || state.theme
        };
        saveState();
        applyTheme();
        renderOverview();
        renderPhases();
        renderJournal();
      } catch {
        alert("Could not import file: invalid JSON.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });
}

applyTheme();
setupEvents();
renderOverview();
renderPhases();
renderBooks();
renderJournal();
