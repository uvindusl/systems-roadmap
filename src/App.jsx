import { useEffect, useState } from 'react';
import { BOOKS, DEFAULT_PHASES } from './data/roadmapData';

const STORAGE_KEY = 'systems_roadmap_v1';

const EMPTY_STATE = {
  completed: {},
  notes: {},
  customItems: { c: [], go: [], rust: [] },
  journal: [],
  theme: 'dark',
};

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        completed: parsed.completed || {},
        notes: parsed.notes || {},
        customItems: parsed.customItems || { c: [], go: [], rust: [] },
        journal: parsed.journal || [],
        theme: parsed.theme || 'dark',
      };
    }
  } catch (err) {
    console.warn('Failed to load saved state:', err);
  }
  return EMPTY_STATE;
}

export default function App() {
  const [state, setState] = useState(loadInitialState);
  const [activeTab, setActiveTab] = useState('roadmap');
  const [activeFilter, setActiveFilter] = useState('all');
  const [hideDone, setHideDone] = useState(false);
  const [openNotes, setOpenNotes] = useState({});
  const [customDrafts, setCustomDrafts] = useState({ c: '', go: '', rust: '' });

  const [journalPhase, setJournalPhase] = useState('C');
  const [journalTitle, setJournalTitle] = useState('');
  const [journalBody, setJournalBody] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    document.body.classList.toggle('light', state.theme === 'light');
  }, [state.theme]);

  const getAllItems = (phase) => [...phase.items, ...(state.customItems[phase.id] || [])];

  const phaseStats = DEFAULT_PHASES.map((phase) => {
    const items = getAllItems(phase);
    const done = items.filter((item) => state.completed[item.id]).length;
    return { id: phase.id, done, total: items.length };
  });

  const totalItems = phaseStats.reduce((acc, p) => acc + p.total, 0);
  const totalDone = phaseStats.reduce((acc, p) => acc + p.done, 0);
  const overallPct = totalItems === 0 ? 0 : Math.round((totalDone / totalItems) * 100);

  const toggleComplete = (id) => {
    setState((prev) => ({
      ...prev,
      completed: { ...prev.completed, [id]: !prev.completed[id] },
    }));
  };

  const updateNote = (id, text) => {
    setState((prev) => ({
      ...prev,
      notes: { ...prev.notes, [id]: text },
    }));
  };

  const toggleNoteBox = (id) => {
    setOpenNotes((prev) => ({ ...prev, [id]: !prev[id] }));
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

  const visiblePhases = DEFAULT_PHASES.filter(
    (p) => activeFilter === 'all' || p.id === activeFilter
  );

  return (
    <>
      <header className="topbar">
        <div className="container topbar-inner">
          <div className="brand">
            <span className="prompt">&gt;_</span>
            <div>
              <h1>Systems &amp; TUI Roadmap</h1>
              <p className="subtitle">C &rarr; Go &amp; TUI &rarr; Rust &middot; Personal Progress &amp; Notes</p>
            </div>
          </div>
          <div className="topbar-actions">
            <button type="button" className="btn btn-ghost" onClick={handleExport}>
              Export JSON
            </button>
            <label className="btn btn-ghost import-label">
              Import JSON
              <input type="file" accept=".json,application/json" hidden onChange={handleImport} />
            </label>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() =>
                setState((prev) => ({
                  ...prev,
                  theme: prev.theme === 'dark' ? 'light' : 'dark',
                }))
              }
            >
              {state.theme === 'dark' ? 'Light' : 'Dark'}
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        <section className="overview-card">
          <div className="overview-header">
            <div>
              <h2>Overall Progress</h2>
              <p className="muted">
                {totalDone} of {totalItems} milestones completed
              </p>
            </div>
            <div className="overall-pct">{overallPct}%</div>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${overallPct}%` }} />
          </div>
          <div className="phase-pills">
            {phaseStats.map((stat) => (
              <span key={stat.id} className="phase-pill">
                {stat.id.toUpperCase()}: {stat.done}/{stat.total}
              </span>
            ))}
          </div>
        </section>

        <nav className="tabs" role="tablist">
          {[
            { id: 'roadmap', label: 'Roadmap & Notes' },
            { id: 'books', label: 'Beej-Style Books & Guides' },
            { id: 'journal', label: 'Study Journal' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`tab${activeTab === tab.id ? ' active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {activeTab === 'roadmap' && (
          <section className="tab-panel active">
            <div className="filter-bar">
              <div className="filter-group">
                {[
                  { id: 'all', label: 'All Phases' },
                  { id: 'c', label: 'Phase 1: C' },
                  { id: 'go', label: 'Phase 2: Go & TUI' },
                  { id: 'rust', label: 'Phase 3: Rust' },
                ].map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    className={`chip${activeFilter === chip.id ? ' active' : ''}`}
                    onClick={() => setActiveFilter(chip.id)}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
              <label className="toggle-inline">
                <input
                  type="checkbox"
                  checked={hideDone}
                  onChange={(e) => setHideDone(e.target.checked)}
                />
                <span>Hide completed</span>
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
                  <article key={phase.id} className="phase-card">
                    <div className="phase-header">
                      <div>
                        <span className={`phase-badge ${phase.badgeClass}`}>{phase.badge}</span>
                        <h2>{phase.title}</h2>
                        <p className="muted">{phase.goal}</p>
                      </div>
                      <div className="phase-stats">
                        {doneCount} / {allItems.length} done
                      </div>
                    </div>

                    <ul className="milestone-list">
                      {items.map((item) => {
                        const isDone = !!state.completed[item.id];
                        const hasNote = !!(state.notes[item.id] && state.notes[item.id].trim());
                        const isNoteOpen = !!openNotes[item.id];
                        const isCustom = item.id.startsWith('custom-');

                        return (
                          <li key={item.id} className={`milestone${isDone ? ' done' : ''}`}>
                            <div className="milestone-row">
                              <input
                                type="checkbox"
                                className="milestone-check"
                                checked={isDone}
                                onChange={() => toggleComplete(item.id)}
                                aria-label={`Mark ${item.title} done`}
                              />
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
                                  onClick={() => toggleNoteBox(item.id)}
                                >
                                  {isNoteOpen ? 'Hide note' : 'Note'}
                                </button>
                                {isCustom && (
                                  <button
                                    type="button"
                                    className="btn btn-sm btn-danger"
                                    onClick={() => deleteCustomMilestone(phase.id, item.id)}
                                  >
                                    Delete
                                  </button>
                                )}
                              </div>
                            </div>

                            {isNoteOpen && (
                              <div className="milestone-note-box">
                                <textarea
                                  rows={3}
                                  placeholder="Write notes, links, or bugs you hit on this milestone..."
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
                        placeholder={`Add a custom milestone to ${phase.id.toUpperCase()}...`}
                        value={customDrafts[phase.id]}
                        onChange={(e) =>
                          setCustomDrafts((prev) => ({ ...prev, [phase.id]: e.target.value }))
                        }
                        required
                      />
                      <button type="submit" className="btn btn-sm">
                        Add
                      </button>
                    </form>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {activeTab === 'books' && (
          <section className="tab-panel active">
            <div className="section-intro">
              <h2>Books &amp; Guides (Beej-Style)</h2>
              <p className="muted">
                Practical, code-first, free online guides that explain how things actually work under the hood—without academic fluff.
              </p>
            </div>
            <div className="books-grid">
              {BOOKS.map((book) => (
                <article key={book.title} className="book-card">
                  <div>
                    <span className={`phase-badge ${book.badgeClass}`}>{book.phase}</span>
                    <h3>{book.title}</h3>
                    <p className="book-why">{book.why}</p>
                  </div>
                  <a
                    className="book-link"
                    href={book.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open resource &rarr;
                  </a>
                </article>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'journal' && (
          <section className="tab-panel active">
            <div className="section-intro">
              <h2>Study Journal</h2>
              <p className="muted">
                Jot down concepts that clicked, weird compiler errors, or pointer bugs you solved. Saved automatically in your browser (use Export JSON to back up).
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
                placeholder="What did you learn or debug today?"
                value={journalBody}
                onChange={(e) => setJournalBody(e.target.value)}
                required
              />
              <div className="journal-form-actions">
                <button type="submit" className="btn btn-primary">
                  Add Note
                </button>
              </div>
            </form>

            <div className="journal-list">
              {state.journal.length === 0 ? (
                <p className="muted">No study notes yet. Add your first note above!</p>
              ) : (
                state.journal.map((entry) => (
                  <article key={entry.id} className="journal-entry">
                    <div className="journal-entry-head">
                      <div>
                        <strong>{entry.title}</strong>
                        <span className="journal-meta">
                          {' '}
                          &middot; {entry.phase} &middot; {entry.date}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="btn btn-sm btn-danger"
                        onClick={() => deleteJournalEntry(entry.id)}
                      >
                        Delete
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

      <footer className="container footer">
        <p className="muted">
          Stored locally in <code>localStorage</code>. Use <strong>Export JSON</strong> regularly to back up your notes.
        </p>
      </footer>
    </>
  );
}
