export const DEFAULT_PHASES = [
  {
    id: 'c',
    badge: 'Phase 1 · 2–4 weeks',
    badgeClass: 'badge-c',
    title: 'C — Memory Mental Model',
    goal: 'Understand pointers, strings, structs, file I/O, and manual memory (malloc/free).',
    items: [
      {
        id: 'c-1',
        title: "Read Beej's Guide: Pointers, Arrays & Strings",
        desc: 'Understand & and *, array-to-pointer decay, and null-terminated strings.',
      },
      {
        id: 'c-2',
        title: "Read Beej's Guide: Structs, File I/O & Manual Memory Allocation",
        desc: 'Learn fopen/fgets/fclose and malloc/realloc/free without leaks.',
      },
      {
        id: 'c-3',
        title: 'Solve Advent of Code (Days 1–5) in C',
        desc: 'Compile with -Wall -Wextra -g -fsanitize=address,undefined.',
      },
      {
        id: 'c-4',
        title: 'Solve Advent of Code (Days 6–10) in C',
        desc: 'Practice parsing, 2D grids, and dynamic arrays.',
      },
      {
        id: 'c-5',
        title: 'Capstone: Build a mini CLI tool (wc or hexdump clone)',
        desc: 'Use argc/argv, fopen/fread, and verify zero leaks under AddressSanitizer.',
      },
    ],
  },
  {
    id: 'go',
    badge: 'Phase 2 · 4–8 weeks',
    badgeClass: 'badge-go',
    title: 'Go & TUI Applications',
    goal: "Learn Go's simplicity, interfaces, and goroutines—and ship interactive terminal apps.",
    items: [
      {
        id: 'go-1',
        title: 'Complete A Tour of Go',
        desc: 'Focus on slices, maps, structs, interfaces, and if err != nil.',
      },
      {
        id: 'go-2',
        title: 'Learn Goroutines & Channels (Go by Example)',
        desc: 'Understand concurrent tasks and passing data safely.',
      },
      {
        id: 'go-3',
        title: 'Project 1: Plain Go CLI tool',
        desc: 'Fetch JSON from an API or parse local files using net/http and encoding/json.',
      },
      {
        id: 'go-4',
        title: 'Learn Bubble Tea + Lip Gloss + Bubbles',
        desc: 'Master the Elm architecture (Model -> Update -> View) for terminal UIs.',
      },
      {
        id: 'go-5',
        title: 'Project 2: First TUI (Todo manager or Pomodoro timer)',
        desc: 'Keyboard navigation, lists, and clean terminal styling.',
      },
      {
        id: 'go-6',
        title: 'Project 3: Concurrent TUI (Log tailer or system monitor)',
        desc: 'Stream live updates into your Bubble Tea UI using goroutines.',
      },
    ],
  },
  {
    id: 'rust',
    badge: 'Phase 3 · 6+ weeks',
    badgeClass: 'badge-rust',
    title: 'Rust — Ownership & Systems Safety',
    goal: "Connect your C memory intuition with Rust's borrow checker, traits, and Cargo.",
    items: [
      {
        id: 'rust-1',
        title: 'Read The Rust Book (Chapters 1–6) + Brown Quizzes',
        desc: 'Ownership, borrowing, references, slices, structs, enums, and match.',
      },
      {
        id: 'rust-2',
        title: 'Work through Rustlings exercises',
        desc: 'Build muscle memory by reading and fixing Rust compiler errors.',
      },
      {
        id: 'rust-3',
        title: 'Learn Error Handling, Generics & Traits (Chapters 9–10)',
        desc: 'Use Option<T>, Result<T, E>, and the ? operator cleanly.',
      },
      {
        id: 'rust-4',
        title: 'Project 1: Port your C CLI tool to Rust',
        desc: 'Rebuild your grep/hexdump/wc tool using Cargo and clap.',
      },
      {
        id: 'rust-5',
        title: 'Project 2: Build a Rust TUI with Ratatui',
        desc: "Compare building a TUI in Ratatui vs. Go's Bubble Tea.",
      },
    ],
  },
];

export const BOOKS = [
  {
    phase: 'Phase 1 · C',
    badgeClass: 'badge-c',
    title: "Beej's Guide to C Programming",
    why: 'Your current anchor: clear mental models for pointers, memory, structs, and file I/O.',
    url: 'https://beej.us/guide/bgc/',
  },
  {
    phase: 'Phase 1 · C',
    badgeClass: 'badge-c',
    title: 'Advent of Code',
    why: 'Daily parsing and algorithm puzzles that force you to write and debug C yourself.',
    url: 'https://adventofcode.com/',
  },
  {
    phase: 'Phase 1 · C',
    badgeClass: 'badge-c',
    title: "Beej's Guide to Network Programming",
    why: 'Optional follow-up if you want to learn POSIX sockets in C using the same style.',
    url: 'https://beej.us/guide/bgnet/',
  },
  {
    phase: 'Phase 2 · Go',
    badgeClass: 'badge-go',
    title: 'Go by Example',
    why: "Closest match to Beej's code-first style—every Go feature taught with short, annotated programs.",
    url: 'https://gobyexample.com/',
  },
  {
    phase: 'Phase 2 · Go',
    badgeClass: 'badge-go',
    title: 'A Tour of Go',
    why: 'Official interactive tutorial you can run right in the browser to learn syntax fast.',
    url: 'https://go.dev/tour/',
  },
  {
    phase: 'Phase 2 · Go',
    badgeClass: 'badge-go',
    title: 'Go 101',
    why: "Deep dive into Go's memory model, pointers, slices, and concurrency internals—very Beej-like.",
    url: 'https://go101.org/',
  },
  {
    phase: 'Phase 2 · Go',
    badgeClass: 'badge-go',
    title: 'Learn Go with Tests',
    why: 'Hands-on book that teaches Go by building real CLI/HTTP/concurrency code test-first.',
    url: 'https://quii.gitbook.io/learn-go-with-tests',
  },
  {
    phase: 'Phase 2 · TUI',
    badgeClass: 'badge-go',
    title: 'Bubble Tea + Lip Gloss',
    why: 'The go-to Go TUI framework with great examples for lists, inputs, and layouts.',
    url: 'https://github.com/charmbracelet/bubbletea',
  },
  {
    phase: 'Phase 3 · Rust',
    badgeClass: 'badge-rust',
    title: 'The Rust Book (Brown Interactive Edition)',
    why: 'The official Rust book enhanced with memory diagrams and quizzes for ownership & borrowing.',
    url: 'https://rust-book.cs.brown.edu/',
  },
  {
    phase: 'Phase 3 · Rust',
    badgeClass: 'badge-rust',
    title: 'Rust by Example',
    why: 'Learn Rust through runnable, annotated code snippets instead of walls of text.',
    url: 'https://doc.rust-lang.org/rust-by-example/',
  },
  {
    phase: 'Phase 3 · Rust',
    badgeClass: 'badge-rust',
    title: "Google's Comprehensive Rust",
    why: 'Practical systems-engineer course with exercises and deep dives into how Rust works.',
    url: 'https://google.github.io/comprehensive-rust/',
  },
  {
    phase: 'Phase 3 · Rust',
    badgeClass: 'badge-rust',
    title: 'Rustlings',
    why: 'Small broken-code exercises that train you to work with the Rust compiler.',
    url: 'https://github.com/rust-lang/rustlings',
  },
  {
    phase: 'Phase 3 · TUI',
    badgeClass: 'badge-rust',
    title: 'Ratatui',
    why: "Rust's primary TUI library—great for comparing Rust ergonomics against Go's Bubble Tea.",
    url: 'https://ratatui.dev/',
  },
];
