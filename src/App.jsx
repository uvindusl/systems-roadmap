import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  CheckSquare,
  Cpu,
  Download,
  ExternalLink,
  Keyboard,
  Layers,
  Moon,
  NotebookPen,
  Palette,
  Plus,
  ShieldCheck,
  Square,
  StickyNote,
  Sun,
  Terminal,
  Trash2,
  Upload,
} from 'lucide-react';
import { BOOKS, DEFAULT_PHASES } from './data/roadmapData';
import { applyOmarchyTheme, OMARCHY_THEMES } from './data/themes';

const STORAGE_KEY = 'systems_roadmap_v1';

const EMPTY_STATE = {
  completed: {},
  notes: {},
  customItems: { c: [], go: [], rust: [] },
  journal: [],
  theme: 'starship',
};

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const savedTheme = parsed.theme === 'dark' ? 'starship' : parsed.theme === 'light' ? 'catppuccin-latte' : parsed.theme;
      return {
        completed: parsed.completed || {},
        notes: parsed.notes || {},
        customItems: parsed.customItems || { c: [], go: [], rust: [] },
        journal: parsed.journal || [],
        theme: OMARCHY_THEMES[savedTheme] ? savedTheme : 'starship',
      };
    }
  } catch (err) {
    console.warn('Failed to load saved state:', err);
  }
  return EMPTY_STATE;
}

function renderAsciiBar(done, total, width = 28) {
  const filled = total === 0 ? 0 : Math.round((done / total) * width);
  return {
    filledStr: '█'.repeat(filled),
    emptyStr: '░'.repeat(Math.max(0, width - filled)),
  };
}

function PhaseIcon({ id }) {
  if (id === 'c') return <Cpu size={15} />;
  if (id === 'go') return <Layers size={15} />;
  return <ShieldCheck size={15} />;
}

export default function App() {
  const [state, setState] = useState(loadInitialState);
  const [activeTab, setActiveTab] = useState('roadmap');
  const [activeFilter, setActiveFilter] = useState('all');
  const [hideDone, setHideDone] = useState(false);
  const [openNotes, setOpenNotes] = useState({});
  const [customDrafts, setCustomDrafts] = useState({ c: '', go: '', rust: '' });

  // Neovim cursor + mode state
  const [cursorIdx, setCursorIdx] = useState(0);
  const [vimMode, setVimMode] = useState('NORMAL');
  const lastGTime = useRef(0);
  const itemRefs = useRef([]);
  const noteInputRefs = useRef({});

  const [journalPhase, setJournalPhase] = useState('C');
  const [journalTitle, setJournalTitle] = useState('');
  const [journalBody, setJournalBody] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    applyOmarchyTheme(state.theme);
  }, [state.theme]);

  const getAllItems = (phase) => [...phase.items, ...(state.customItems[phase.id] || [])];

  const visiblePhases = DEFAULT_PHASES.filter(
    (p) => activeFilter === 'all' || p.id === activeFilter
  );

  // Flat list of visible milestones for j/k navigation
  const flatMilestones = visiblePhases.flatMap((phase) => {
    const items = getAllItems(phase);
    return (hideDone ? items.filter((it) => !state.completed[it.id]) : items).map((it) => ({
      ...it,
      phaseId: phase.id,
    }));
  });

  const navCount =
    activeTab === 'roadmap' ? flatMilestones.length : activeTab === 'books' ? BOOKS.length : 0;

  useEffect(() => {
    if (navCount > 0 && cursorIdx >= navCount) {
      setCursorIdx(navCount - 1);
    }
  }, [navCount, cursorIdx]);

  useEffect(() => {
    const el = itemRefs.current[cursorIdx];
    if (el) {
      el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [cursorIdx, activeTab]);

  // Track INSERT vs NORMAL mode when focusing inputs
  useEffect(() => {
    const onFocusIn = () => {
      const tag = document.activeElement?.tagName;
      setVimMode(tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' ? 'INSERT' : 'NORMAL');
    };
    const onFocusOut = () => {
      setTimeout(() => {
        const tag = document.activeElement?.tagName;
        setVimMode(tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' ? 'INSERT' : 'NORMAL');
      }, 0);
    };
    window.addEventListener('focusin', onFocusIn);
    window.addEventListener('focusout', onFocusOut);
    return () => {
      window.removeEventListener('focusin', onFocusIn);
      window.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  const toggleComplete = (id) => {
    setState((prev) => ({
      ...prev,
      completed: { ...prev.completed, [id]: !prev.completed[id] },
    }));
  };

  const toggleNoteBox = (id, focusAfter = false) => {
    setOpenNotes((prev) => {
      const nextOpen = !prev[id];
      if (nextOpen && focusAfter) {
        setTimeout(() => noteInputRefs.current[id]?.focus(), 20);
      }
      return { ...prev, [id]: nextOpen };
    });
  };

  // Neovim keybindings
  useEffect(() => {
    const tabs = ['roadmap', 'books', 'journal'];

    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      const isEditing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if (e.key === 'Escape' && isEditing) {
        e.preventDefault();
        document.activeElement.blur();
        setVimMode('NORMAL');
        return;
      }

      if (isEditing || e.metaKey || e.ctrlKey || e.altKey) return;

      // Tab switching
      if (e.key === '1') {
        setActiveTab('roadmap');
        setCursorIdx(0);
        return;
      }
      if (e.key === '2') {
        setActiveTab('books');
        setCursorIdx(0);
        return;
      }
      if (e.key === '3') {
        setActiveTab('journal');
        setCursorIdx(0);
        return;
      }
      if (e.key === 'H' || e.key === '[') {
        const idx = tabs.indexOf(activeTab);
        setActiveTab(tabs[(idx - 1 + tabs.length) % tabs.length]);
        setCursorIdx(0);
        return;
      }
      if (e.key === 'L' || e.key === ']') {
        const idx = tabs.indexOf(activeTab);
        setActiveTab(tabs[(idx + 1) % tabs.length]);
        setCursorIdx(0);
        return;
      }

      // Theme cycle (Omarchy themes)
      if (e.key === 't') {
        const keys = Object.keys(OMARCHY_THEMES);
        setState((prev) => {
          const idx = keys.indexOf(prev.theme);
          return { ...prev, theme: keys[(idx + 1) % keys.length] };
        });
        return;
      }

      // Navigation: j / k / ArrowDown / ArrowUp / gg / G
      if (navCount > 0) {
        if (e.key === 'j' || e.key === 'ArrowDown') {
          e.preventDefault();
          setCursorIdx((i) => Math.min(navCount - 1, i + 1));
          return;
        }
        if (e.key === 'k' || e.key === 'ArrowUp') {
          e.preventDefault();
          setCursorIdx((i) => Math.max(0, i - 1));
          return;
        }
        if (e.key === 'G') {
          e.preventDefault();
          setCursorIdx(navCount - 1);
          return;
        }
        if (e.key === 'g') {
          const now = Date.now();
          if (now - lastGTime.current < 400) {
            e.preventDefault();
            setCursorIdx(0);
            lastGTime.current = 0;
          } else {
            lastGTime.current = now;
          }
          return;
        }
      }

      // Item actions on Roadmap tab
      if (activeTab === 'roadmap' && flatMilestones[cursorIdx]) {
        const current = flatMilestones[cursorIdx];
        if (e.key === ' ' || e.key === 'x' || e.key === 'Enter') {
          e.preventDefault();
          toggleComplete(current.id);
          return;
        }
        if (e.key === 'o' || e.key === 'n') {
          e.preventDefault();
          toggleNoteBox(current.id, true);
          return;
        }
      }

      // Open book on Books tab
      if (activeTab === 'books' && BOOKS[cursorIdx]) {
        if (e.key === 'Enter' || e.key === 'o') {
          e.preventDefault();
          window.open(BOOKS[cursorIdx].url, '_blank', 'noopener,noreferrer');
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, cursorIdx, navCount, flatMilestones]);

  const phaseStats = DEFAULT_PHASES.map((phase) => {
    const items = getAllItems(phase);
    const done = items.filter((item) => state.completed[item.id]).length;
    return { id: phase.id, done, total: items.length };
  });

  const totalItems = phaseStats.reduce((acc, p) => acc + p.total, 0);
  const totalDone = phaseStats.reduce((acc, p) => acc + p.done, 0);
  const overallPct = totalItems === 0 ? 0 : Math.round((totalDone / totalItems) * 100);
  const mainBar = renderAsciiBar(totalDone, totalItems, 30);

  const updateNote = (id, text) => {
    setState((prev) => ({
      ...prev,
      notes: { ...prev.notes, [id]: text },
    }));
  };

  const addCustomMilestone = (e, phaseId) => {
    e.preventDefault();
    const title = customDrafts[phaseId].trim();
    if (!title) return;
    setState((prev) => ({
      ...prev,
      customItems: {
        ...prev.customItems,
        [phaseId]: [
          ...(prev.customItems[phaseId] || []),
          { id: `custom-${Date.now()}`, title, desc: '' },
        ],
      },
    }));
    setCustomDrafts((prev) => ({ ...prev, [phaseId]: '' }));
  };

  const deleteCustomMilestone = (phaseId, itemId) => {
    setState((prev) => {
      const nextCompleted = { ...prev.completed };
      const nextNotes = { ...prev.notes };
      delete nextCompleted[itemId];
      delete nextNotes[itemId];
      return {
        ...prev,
        completed: nextCompleted,
        notes: nextNotes,
        customItems: {
          ...prev.customItems,
          [phaseId]: (prev.customItems[phaseId] || []).filter((c) => c.id !== itemId),
        },
      };
    });
  };

  const addJournalEntry = (e) => {
    e.preventDefault();
    const title = journalTitle.trim();
    const body = journalBody.trim();
    if (!title || !body) return;

    setState((prev) => ({
      ...prev,
      journal: [
        {
          id: `j-${Date.now()}`,
          phase: journalPhase,
          title,
          body,
          date: new Date().toISOString().slice(0, 10),
        },
        ...prev.journal,
      ],
    }));
    setJournalTitle('');
    setJournalBody('');
  };

  const deleteJournalEntry = (id) => {
    setState((prev) => ({
      ...prev,
      journal: prev.journal.filter((entry) => entry.id !== id),
    }));
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `systems-roadmap-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        setState({
          completed: imported.completed || {},
          notes: imported.notes || {},
          customItems: imported.customItems || { c: [], go: [], rust: [] },
          journal: imported.journal || [],
          theme: imported.theme || state.theme,
        });
      } catch {
        alert('Could not import file: invalid JSON.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  let flatIndexCounter = 0;

  return (
    <>
      <header className="topbar">
        <div className="tui-chrome-bar">
          <div className="container tui-chrome-inner">
            <span>
              ┌─[ <span className="chrome-path">uvindu@work:~/roadmap</span> ]──[ nvim-tui ]
            </span>
            <span>SYS::ROADMAP // C → GO(TUI) → RUST</span>
          </div>
        </div>

        <div className="container topbar-inner">
          <div className="brand">
            <div className="brand-icon">
              <Terminal size={20} />
            </div>
            <div>
              <h1>SYSTEMS &amp; TUI ROADMAP</h1>
              <p className="subtitle">&gt; track progress · log notes · read beej-style guides</p>
            </div>
          </div>

          <div className="topbar-actions">
            <button type="button" className="btn" onClick={handleExport}>
              <Download size={14} />
              <span>Export</span>
            </button>
            <label className="btn import-label">
              <Upload size={14} />
              <span>Import</span>
              <input type="file" accept=".json,application/json" hidden onChange={handleImport} />
            </label>
            <label className="theme-picker" title="Omarchy Color Theme (or press t to cycle)">
              <Palette size={14} />
              <select
                className="theme-select"
                aria-label="Omarchy theme"
                value={state.theme}
                onChange={(e) => setState((prev) => ({ ...prev, theme: e.target.value }))}
              >
                {Object.entries(OMARCHY_THEMES).map(([key, theme]) => (
                  <option key={key} value={key}>
                    {theme.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </header>

      <main className="container">
        <section className="tui-box">
          <div className="tui-box-bar">
            <span className="tui-box-title">├─ STATUS :: PROGRESS</span>
            <span className="muted">
              {totalDone}/{totalItems} milestones complete
            </span>
          </div>
          <div className="overview-body">
            <div className="ascii-progress-line">
              <div className="ascii-bar" aria-label={`Progress ${overallPct}%`}>
                [{mainBar.filledStr}
                <span className="ascii-bar-dim">{mainBar.emptyStr}</span>]
              </div>
              <div className="overall-pct">{overallPct}%</div>
            </div>

            <div className="phase-pills">
              {phaseStats.map((stat) => {
                const mini = renderAsciiBar(stat.done, stat.total, 8);
                return (
                  <span key={stat.id} className="phase-pill">
                    <PhaseIcon id={stat.id} />
                    <span>{stat.id.toUpperCase()}</span>
                    <span className="ascii-bar">
                      [{mini.filledStr}
                      <span className="ascii-bar-dim">{mini.emptyStr}</span>]
                    </span>
                    <span className="muted">
                      {stat.done}/{stat.total}
                    </span>
                  </span>
                );
              })}
            </div>
          </div>
        </section>

        <nav className="tabs" role="tablist">
          {[
            { id: 'roadmap', keyHint: '1', label: 'Roadmap & Notes', Icon: CheckSquare },
            { id: 'books', keyHint: '2', label: 'Beej-Style Books', Icon: BookOpen },
            { id: 'journal', keyHint: '3', label: 'Study Journal', Icon: NotebookPen },
          ].map(({ id, keyHint, label, Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={activeTab === id}
              className={`tab${activeTab === id ? ' active' : ''}`}
              onClick={() => {
                setActiveTab(id);
                setCursorIdx(0);
              }}
            >
              <span className="kbd">{keyHint}</span>
              <Icon size={15} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        {activeTab === 'roadmap' && (
          <section>
            <div className="filter-bar">
              <div className="filter-group">
                {[
                  { id: 'all', label: 'ALL' },
                  { id: 'c', label: 'PHASE_1: C' },
                  { id: 'go', label: 'PHASE_2: GO+TUI' },
                  { id: 'rust', label: 'PHASE_3: RUST' },
                ].map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    className={`chip${activeFilter === chip.id ? ' active' : ''}`}
                    onClick={() => {
                      setActiveFilter(chip.id);
                      setCursorIdx(0);
                    }}
                  >
                    {chip.id !== 'all' && <PhaseIcon id={chip.id} />}
                    <span>{chip.label}</span>
                  </button>
                ))}
              </div>
              <label className="toggle-inline">
                <input
                  type="checkbox"
                  checked={hideDone}
                  onChange={(e) => {
                    setHideDone(e.target.checked);
                    setCursorIdx(0);
                  }}
                />
                <span>--hide-completed</span>
              </label>
            </div>

            <div className="phases-container">
              {visiblePhases.map((phase) => {
                const allItems = getAllItems(phase);
                const doneCount = allItems.filter((it) => state.completed[it.id]).length;
                const items = hideDone
                  ? allItems.filter((it) => !state.completed[it.id])
                  : allItems;

                return (
                  <article key={phase.id} className="tui-box">
                    <div className="tui-box-bar">
                      <span className="tui-box-title">
                        <PhaseIcon id={phase.id} />
                        <span>{phase.title}</span>
                        <span className={`phase-badge ${phase.badgeClass}`}>{phase.badge}</span>
                      </span>
                      <span className="muted">
                        [{doneCount}/{allItems.length}]
                      </span>
                    </div>

                    <div className="phase-goal-row">&gt; {phase.goal}</div>

                    <ul className="milestone-list">
                      {items.map((item) => {
                        const myIdx = flatIndexCounter++;
                        const isFocused = myIdx === cursorIdx;
                        const isDone = !!state.completed[item.id];
                        const hasNote = !!(state.notes[item.id] && state.notes[item.id].trim());
                        const isNoteOpen = !!openNotes[item.id];
                        const isCustom = item.id.startsWith('custom-');

                        return (
                          <li
                            key={item.id}
                            ref={(el) => {
                              itemRefs.current[myIdx] = el;
                            }}
                            onClick={() => setCursorIdx(myIdx)}
                            className={`milestone${isDone ? ' done' : ''}${
                              isFocused ? ' focused' : ''
                            }`}
                          >
                            <div className="milestone-row">
                              <span className="cursor-gutter">{isFocused ? '>' : ' '}</span>
                              <button
                                type="button"
                                className="check-btn"
                                onClick={() => toggleComplete(item.id)}
                                aria-label={`Mark ${item.title} done`}
                              >
                                {isDone ? <CheckSquare size={17} /> : <Square size={17} />}
                              </button>

                              <div className="milestone-content">
                                <div className="milestone-title">
                                  {item.title}
                                  {hasNote && <span className="note-indicator">[note]</span>}
                                </div>
                                {item.desc && <div className="milestone-desc">{item.desc}</div>}
                              </div>

                              <div className="milestone-actions">
                                <button
                                  type="button"
                                  className="btn btn-sm"
                                  onClick={() => toggleNoteBox(item.id, true)}
                                >
                                  <StickyNote size={13} />
                                  <span>{isNoteOpen ? 'Hide' : 'Note'}</span>
                                </button>
                                {isCustom && (
                                  <button
                                    type="button"
                                    className="btn btn-sm btn-danger"
                                    onClick={() => deleteCustomMilestone(phase.id, item.id)}
                                    title="Delete custom milestone"
                                  >
                                    <Trash2 size={13} />
                                  </button>
                                )}
                              </div>
                            </div>

                            {isNoteOpen && (
                              <div className="milestone-note-box">
                                <textarea
                                  ref={(el) => {
                                    noteInputRefs.current[item.id] = el;
                                  }}
                                  rows={3}
                                  placeholder="// notes, commands, or bugs solved... (Esc for NORMAL mode)"
                                  value={state.notes[item.id] || ''}
                                  onChange={(e) => updateNote(item.id, e.target.value)}
                                />
                              </div>
                            )}
                          </li>
                        );
                      })}
                    </ul>

                    <form
                      className="add-task-form"
                      onSubmit={(e) => addCustomMilestone(e, phase.id)}
                    >
                      <input
                        type="text"
                        placeholder={`+ add milestone to ${phase.id.toUpperCase()}...`}
                        value={customDrafts[phase.id]}
                        onChange={(e) =>
                          setCustomDrafts((prev) => ({ ...prev, [phase.id]: e.target.value }))
                        }
                        required
                      />
                      <button type="submit" className="btn btn-sm btn-primary">
                        <Plus size={14} />
                        <span>Add</span>
                      </button>
                    </form>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {activeTab === 'books' && (
          <section>
            <div className="section-intro">
              <h2>// Books &amp; Guides (Beej-Style)</h2>
              <p className="muted">
                Practical, code-first guides. Use j/k to select and Enter to open.
              </p>
            </div>
            <div className="books-grid">
              {BOOKS.map((book, idx) => (
                <article
                  key={book.title}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  onClick={() => setCursorIdx(idx)}
                  className={`book-card${idx === cursorIdx ? ' focused' : ''}`}
                >
                  <div>
                    <span className={`phase-badge ${book.badgeClass}`}>
                      <BookOpen size={12} />
                      <span>{book.phase}</span>
                    </span>
                    <h3>{book.title}</h3>
                    <p className="book-why">{book.why}</p>
                  </div>
                  <a
                    className="book-link"
                    href={book.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>open_resource()</span>
                    <ExternalLink size={14} />
                  </a>
                </article>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'journal' && (
          <section>
            <div className="section-intro">
              <h2>// Study Journal</h2>
              <p className="muted">
                Log concepts that clicked, compiler errors, or pointer bugs you solved. Saved to{' '}
                <code>localStorage</code>.
              </p>
            </div>

            <form className="journal-form" onSubmit={addJournalEntry}>
              <div className="journal-form-row">
                <select
                  aria-label="Phase"
                  value={journalPhase}
                  onChange={(e) => setJournalPhase(e.target.value)}
                >
                  <option value="C">Phase 1: C</option>
                  <option value="Go / TUI">Phase 2: Go / TUI</option>
                  <option value="Rust">Phase 3: Rust</option>
                  <option value="General">General</option>
                </select>
                <input
                  type="text"
                  placeholder="Topic (e.g. Array decay in C, Bubble Tea Update loop...)"
                  value={journalTitle}
                  onChange={(e) => setJournalTitle(e.target.value)}
                  required
                />
              </div>
              <textarea
                rows={4}
                placeholder="// What did you learn or debug today? (Esc for NORMAL mode)"
                value={journalBody}
                onChange={(e) => setJournalBody(e.target.value)}
                required
              />
              <div className="journal-form-actions">
                <button type="submit" className="btn btn-primary">
                  <Plus size={14} />
                  <span>Commit Note</span>
                </button>
              </div>
            </form>

            <div className="journal-list">
              {state.journal.length === 0 ? (
                <p className="muted">&gt; no journal entries yet.</p>
              ) : (
                state.journal.map((entry) => (
                  <article key={entry.id} className="journal-entry">
                    <div className="journal-entry-head">
                      <div>
                        <strong>{entry.title}</strong>
                        <span className="journal-meta">
                          {' '}
                          [{entry.phase}] · {entry.date}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="btn btn-sm btn-danger"
                        onClick={() => deleteJournalEntry(entry.id)}
                        title="Delete note"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                    <p className="journal-body">{entry.body}</p>
                  </article>
                ))
              )}
            </div>
          </section>
        )}
      </main>

      <footer className="tui-statusbar">
        <div className="container tui-statusbar-inner">
          <div className="status-hints">
            <span className={`mode-badge ${vimMode === 'INSERT' ? 'mode-insert' : 'mode-normal'}`}>
              {vimMode}
            </span>
            <span>
              <Keyboard size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
              j/k:move · gg/G:top/bot · x/Space:toggle · o:note · H/L or 1/2/3:tabs · t:theme · Esc:normal
            </span>
          </div>
          <span>
            {OMARCHY_THEMES[state.theme]?.label || state.theme} ·{' '}
            {navCount > 0 ? `${cursorIdx + 1}/${navCount}` : '0/0'}
          </span>
        </div>
      </footer>
    </>
  );
}
