# Jewelcase

Context for Claude. This file lives in the root of the repo, so Claude Code reads it automatically, and it syncs into the Claude project from GitHub. **Keep it up to date:** when something here changes (new field, new feature, a known issue fixed), update this file in the same commit.

---

## 1. What this is

Jewelcase is my personal website for browsing the albums I've saved on Spotify. Spotify's saved-albums view is a flat list with no meaningful filtering or ranking. Jewelcase shows my collection as a wall of album covers with my own ratings, moods, genres and tags, and lets me filter it the way I actually think about music.

It's mainly for me. I'm a lifelong hobby musician and care a lot about music, so the details matter.

## 2. Who you're working with, and how

- I'm building this because I want to use it **and** because I enjoy learning to code. I'm technical and pick things up fast, but I'm not a professional developer. The site was built mostly with help from ChatGPT (largely the free version), so expect leftovers, inconsistencies and code nobody fully planned.
- **Design is my call.** I'm very particular about the look and feel. Propose design ideas and explain the trade-offs, but don't redesign things I didn't ask about, and don't "clean up" visual details (odd values, deliberate quirks) without asking. If you think something looks off, say so and let me decide.
- **The `x` prefix is deliberate.** I disable a CSS property by putting an `x` in front of it (e.g. `xoutline-color`) so I can flip it back later. It's not a typo, so don't "fix" it by removing the `x`. Ask whether to keep it or delete it.
- **Help me understand, so I can tweak things myself.** When you change something, briefly explain how it works and which values I can play with (e.g. "the hover tilt is the `-1.5 + Math.random() * 2.2` range in `renderAlbums`"). Prefer putting design values in CSS custom properties (`--something`) in `:root` so I have one place to nudge them.
- **Small, reviewable steps.** One change at a time, and say which file and where. Don't rewrite whole files when a targeted edit will do.
- **Never break the data.** `data/albums.json` is the valuable part. Any change to the data format must come with a migration that converts every existing entry, and you should tell me before running it.
- **Keep it simple.** Plain HTML/CSS/JS with no build step is a deliberate choice for now. Don't add frameworks, libraries, bundlers or npm packages without asking and explaining why.
- **Git:** Work on a branch for anything bigger than a small fix (I name them like `card-redesign`, `filter-redesign`). Write clear commit messages. Never force-push, rewrite history or delete branches without asking.

---

## 3. Tech setup

| | |
|---|---|
| Stack | Plain HTML + CSS + vanilla JavaScript. No framework, no build step, no dependencies. |
| Files | `index.html`, `style.css`, `script.js`, `data/albums.json`, `images/` |
| Fonts | Google Fonts, loaded in `index.html` (only the three in use; fonts I might try again are listed in `info.txt`) |
| Icons | Inline SVGs copied from [Lucide](https://lucide.dev/icons/) |
| Repo | GitHub: `standalkristian/Jewelcase`, main branch `main` |
| Local path | `E:\Mini\Websites\Jewelcase` (Windows) |
| Editor | VS Code |
| Hosting | GitHub Pages: https://standalkristian.github.io/jewelcase/ (built from GitHub; a push shows up after a minute or so, and Ctrl+F5 skips the browser's cached copy) |

**Running it locally:** `script.js` loads the data with `fetch("data/albums.json")`, so opening `index.html` directly from disk (`file://`) doesn't work. It has to be served, e.g. with VS Code Live Server, `npx serve`, or `python -m http.server` in the project folder.

### File structure

```
Jewelcase/
├── CLAUDE.md          – this file
├── ADDING_ALBUMS.md   – how to research and add new albums
├── index.html         – page skeleton: header, album grid, filter sidebar, album modal
├── style.css          – all styling and animations
├── script.js          – loads data, renders grid, filters, modal
├── info.txt           – my notes: design resource links (Lucide, Hero Patterns, backgrounds)
├── data/
│   └── albums.json    – the album collection (a single JSON array)
├── images/            – album covers, one .jpg per album
└── mockups/
    └── chip-shapes.html – playground for the hand-drawn chip shapes, with an irregularity
                           slider per shape. Has its own copy of the shape code, so slider
                           changes don't affect the site (copy the numbers into CHIP_SHAPES
                           in script.js). Opens straight from disk, no server needed.
```

---

## 4. How the site works

### Layout (`index.html`, `style.css`)
- **Desktop (wider than 1100px):** the page itself never scrolls (`html, body { overflow: hidden }`). Two areas scroll independently: the **album grid** (left, `.album-grid-scroll`) and the **filter sidebar** (right, fixed 320px, `.filters`).
- **Small screens (1100px and below):** see "Small screens" below.
- **Background:** a repeating radial-gradient pattern on `html` in warm brown/burgundy (`--c1: #7a613f`, `--c2: #3d0318`, `--c3: #27120c`, tile size `--s: 100px`).
- **Header:** the "Jewelcase" logo in *Dr Sugiyama*.

### Album grid (`renderAlbums` in `script.js`)
- Square covers in `--grid-cols` columns (5 on desktop, fewer on smaller screens), with rounded corners (`border-radius: 6.5%`), a drop shadow once the image has loaded, and a fade-in.
- **Hover:** scales to 1.025 and tilts by a random small angle (set per hover via the `--hover-rot` CSS variable). Only on devices with a mouse (`@media (hover: hover)`), so a tap on a phone doesn't leave a cover tilted. The mood filter buttons work the same way.
- **Rating badge:** a small circle in the top-left corner, coloured by `getRatingColor()`. The thresholds are in that function; the colours are CSS variables in `:root` in `style.css`:
  - `10` → purple `--rating-10` (`#7f48df`)
  - `≥ 9.5` → gold `--rating-gold` (`#D4AF37`)
  - `≥ 8.8` → orange `--rating-orange` (`#FF7043`)
  - `≥ 8.0` → blue `--rating-blue` (`#29B6F6`)
  - lower, or no rating → grey `--rating-low` (`#888`)
- **Order:** the album list is shuffled randomly on every page load (`shuffle()`), and Random is the default sort.

### Small screens (the "Small screens" section at the end of `style.css`)
Decided in December 2026 from live mockups: 2 covers per row on phones, filters in a drawer, stacked album window, and tablets work like phones.

| Width | Layout | Covers per row (`--grid-cols`) |
|---|---|---|
| above 1300px | desktop, filter sidebar | 5 |
| 1101–1300px | desktop, filter sidebar | 4 |
| 701–1100px (tablet) | no sidebar, page scrolls | 4 |
| 521–700px | no sidebar, page scrolls | 3 |
| 520px and below (phone) | no sidebar, page scrolls | 2 |

- **Page scroll:** at 1100px and below the whole page scrolls like a normal website (the header scrolls away). It's locked while the drawer or the album window is open.
- **Toolbar:** search and a **Filters** button on the first row; the album count and the sort chips on the second (the chips scroll sideways if they don't fit). The Filters button shows the number of active filters (`#filters-badge`).
- **Filter drawer:** the same `.filters` sidebar, slid in from the right (`html.filters-open`), with a dimmed backdrop (`#filters-backdrop`). It closes with Done, a tap on the backdrop, Escape, or when the window grows past 1100px. The JS is `setFiltersOpen()` in `init()`. Its background is `--drawer-bg`.
- **Album window:** 1100px and below, the whole panel scrolls (the tracklist no longer has its own scrollbar) and the rows stack in one column without the wave dividers. On tablets the cover stays on the left (sticky) and details are on the right; at 700px and below the cover is on top.
- **The 1100px breakpoint is in two places:** the media queries in `style.css` and `COMPACT_QUERY` in `script.js`. Change both together.

### Keyboard and accessibility
- Covers, sort chips, genre/tag chips and mood buttons are all `<button>`s, so Tab reaches them and Enter or Space activates them. Buttons get their default look undone in CSS (`.album-card`, `button.filter-chip`), so they look the same as before.
- **Focus ring:** `--focus-ring` and `--focus-ring-offset` in `:root`, used by `:focus-visible` on covers and chips. It only shows when using the keyboard, never on mouse clicks. Mood buttons have their own `:focus-visible` rule, which is commented out (no ring), so they show nothing for now.
- Clicking a chip re-renders every chip, so `rerender()` remembers which chip had focus (group and position) and puts it back.
- The modal: see "Closing" below.

### Toolbar: search, count, sort (`.grid-toolbar`; `SORTS`, `sortAlbums`, `matchesSearch` in `script.js`)
- A slim row above the grid (it scrolls with the grid): search box, a live album count ("95 albums" / "12 of 95 albums"), and sort chips on the right.
- **Sort chips:** Random, Rating, Year, Artist, Length, Recently added. Each starts in a sensible direction (the `dir` in `SORTS`: highest/newest/longest first, Artist A to Z); clicking the active chip again flips it, shown by ↓/↑ and a tooltip. Clicking Random while it's active reshuffles. Ties fall back to artist A to Z, then year.
  - **Length** is added up from the `(m:ss)` at the end of each `tracklist` entry (`albumSeconds()`); the `runtime` text isn't used. A track without a readable time counts as 0.
  - **Recently added** uses the album's position in `albums.json` (new albums are appended at the end).
- **Search** looks in artist, title, genre, tags (not placeholder tags) and track names. It ignores case and accents ("sergio" finds Sérgio), and every word must match somewhere ("miles blue" finds Kind Of Blue). Escape clears it. It combines with the filters (AND).
- Tweakable: `--search-width`, `--toolbar-bg` (search bar fill), `--toolbar-bg-focus` (fill while typing) in `:root`; sort chips reuse `.filter-chip`.

### Hand-drawn chips (`CHIP_SHAPES`, `drawChipShapes` in `script.js`)
Genre, tag and sort chips, the search bar, the Filters button and the tag pills in the album window have irregular, hand-drawn-looking pill shapes with a solid fill (no transparency). Chosen in December 2026 from mockups.
- **How it works:** each element gets an SVG (`.chip-shape`) behind its text, drawn to its exact size. A shape is a recipe, not a picture, so the ends stay round on short chips and long elements (the search bar) get long curves. Chips are redrawn after every re-render; the search bar and Filters button also redraw when their size changes (`ResizeObserver`), and everything redraws once the web fonts have loaded.
- **Which element gets which shape:** `drawChipShapes(elements, shapes)` takes either a shape's name (every element gets that shape) or a number (start on that shape in `CHIP_SHAPES`, counting from 0, then take the next one in turn, looping, so neighbours differ). `drawAllChipShapes()` in `init()` sets it per group:
  - Search bar, Filters button and sort chips: all one shape, `TOOLBAR_SHAPE` (Soft lean).
  - Genre chips loop from 0, tag chips from 3. The album window's tag pills are drawn in `setPills()`, looping from 2.

| # | Shape | Kind | Irregularity (`strength`) |
|---|---|---|---|
| 0 | Soft lean | smooth | 1.9 |
| 1 | Full belly | smooth | 1.2 |
| 2 | Lopsided | smooth | 1.2 |
| 3 | Tilted | smooth | 1.0 |

  The wavy shapes (Ripple, Cloud top, Wander) were switched off in December 2026 because the mix looked too random. Their recipes are still in the playground (`mockups/chip-shapes.html`), and the code that draws wavy shapes (`wavyShapePath`) is still in `script.js`, so one can be pasted back into `CHIP_SHAPES`.

- **Smooth** shapes have one long curve per edge; **wavy** shapes are a list of anchor points joined by one smooth curve (more anchors = more waves). The comment above `CHIP_SHAPES` explains every number. `strength` is the irregularity: 0 = a perfect pill.
- **Colours** in `:root`: `--chip-fill`, `--chip-fill-hover` and `--chip-fill-active` (a chip that's switched on: the rating gold, `--rating-gold`) with dark text `--chip-text-active`. No outline: I tried a light pen line around active chips and didn't like it. Inside the filter drawer on small screens the chips are a bit lighter (set on `.filters` in "Small screens").
- The album window's tag pills keep their own see-through fill: `--pill-fill` and `--pill-fill-hover` in `:root`.
- Not shaped (yet): mood buttons and Clear/Done.

### Filters (`matchesFilters`, `renderChips`, `renderMoodIcons`)
- Three groups: **Mood** (icon buttons), **Genre** (text chips, from `main_genre`) and **Tags** (text chips).
- Logic: **OR within a group, AND across groups.** "Relax + Walk" shows albums with either mood; adding a genre narrows that down.
- Genre and tag lists are built automatically from whatever values exist in the data, sorted alphabetically. Moods follow a fixed preferred order (see below).
- The "Clear" button resets everything. Every click re-renders all chips and cards.

### Moods (`moodStyle`, `moodSvg`)
A fixed set of 11 moods, each with a colour and a Lucide icon. The colours are CSS variables in `:root` in `style.css`, named `--mood-<name>` (e.g. `--mood-relax`), plus `--mood-unknown` (`#6B7280`) for any unrecognised mood name; `moodStyle()` in `script.js` maps each mood to its variable. Preferred display order:

| Mood | Colour | Icon (Lucide) |
|---|---|---|
| Allstar | `#8B5CF6` | gem |
| Work | `#3B82F6` | laptop |
| Focus | `#9cbed4` | brain |
| Relax | `#10b994` | leaf |
| Walk | `#1a644e` | footprints |
| Workout | `#F97316` | dumbbell |
| Dance | `#EC4899` | drum |
| Spicy | `#c4283d` | flame |
| Romantic | `#750014` | rose |
| Hearth | `#c5829c` | house-heart |
| Sleep | `#2a2e5a` | moon-star |

What each mood means to me: *[add a short line per mood, especially Allstar and Hearth, so Claude can suggest moods the way I'd pick them]*

In the filter sidebar, mood buttons are dark (`--c3`) when off and take the mood's colour when on. The value `"placeholder"` means "not decided yet" and is hidden everywhere in the UI.

### Album modal (`openAlbumModal`)
- Opens when you click a cover. The cover **flies** from the grid to its position in the modal (the `.cover-fly` element, 260ms), and is then swapped for the real modal image.
- **Panel:** near-black with a subtle repeating SVG pattern, an SVG noise overlay (`#noiseFilter` in `index.html`, blended with `mix-blend-mode: overlay`), and large rounded corners (3rem).
- **Left:** a big cover. The column is `min(720px, 85vh, 50%)` in `.modal-content`: 720px, but smaller on short or narrow screens so the cover is never cut off. If the cover fly animation doesn't finish (e.g. the tab was hidden), a 500ms safety timer in `openAlbumModal` shows the real cover anyway.
- **Right:**
  - **Header:** a gem-shaped rating badge (pentagon SVG, coloured with `getRatingColor`), the title (*Knewave*) with the artist (subtitle) underneath. The order is set in `.modal-heading` in `index.html`. A zig-zag "wave" divider draws itself in underneath.
  - **Row 1:** mood icons (coloured squares that float in one after another) | vertical wave divider | Info: genre • year • type, then the runtime.
  - **Row 2:** tracklist (scrollable) | vertical wave divider | tags as pills. The tracklist column is as wide as the longest track (`minmax(180px, max-content)` in `.modal-body-part`), and tracks never wrap (`white-space: nowrap` on `.tracklist li`). At 1300px and below the window is too narrow for the longest names, so they may wrap there.
- **Closing:** clicking outside the panel (on the dark backdrop) or pressing Escape. Clicks inside the panel do nothing.
- **Focus:** opening moves keyboard focus into the panel and makes the page behind `inert` (unclickable, skipped by Tab) via `setPageInert()`. Tab then reaches the scrollable tracklist (arrow keys scroll it). Closing gives focus back to the cover you opened (`modalReturnFocus`).
- Shows every mood the album has (up to all 11), each with its own float-in delay.
- Animations have a `prefers-reduced-motion` fallback.

### Typography
| Variable | Font | Used for |
|---|---|---|
| `--font-header` | Dr Sugiyama | Site logo |
| `--font-title` | Knewave | Album title in the modal |
| `--font-info` | Quicksand | Everything else (filters, info, badges) |
| `--font-gem` | Quicksand | Rating number in the modal |

---

## 5. Album data (`data/albums.json`)

A single JSON array of album objects. Currently **95 albums**. Every album has all 11 fields:

| Field | Type | Example | Notes |
|---|---|---|---|
| `artist` | string | `"Sérgio Mendes"` | As credited on Spotify (some are all caps, e.g. `"DESTIN CONRAD"`) |
| `title` | string | `"The Swinger From Rio"` | As on Spotify, including edition notes like `"(Deluxe)"` |
| `cover` | string | `"sergio-mendes-the-swinger-from-rio.jpg"` | Filename in `images/` (see naming below) |
| `type` | string | `"Album"` | `Album`, `EP` or `Live` |
| `release_year` | number | `1966` | Original release year |
| `main_genre` | string | `"Jazz"` | **One** genre. It drives the Genre filter. Kept deliberately specific (see below) |
| `rating` | number | `9.6` | **My** rating, 0–10, one decimal. Most fall between 8.0 and 10 |
| `runtime` | string | `"11 tracks, 38 minutes and 32 seconds"` | Free text, display only |
| `tags` | string[] | `["Classic", "Tropical", "Smooth"]` | Free-form descriptors (sub-genres, vibe, places…). May repeat the album's genre |
| `mood` | string[] | `["Relax", "Walk", "Romantic"]` | Only values from the mood table above, or `["placeholder"]` |
| `tracklist` | string[] | `["Maria Moita (3:28)", …]` | `"Track Title (m:ss)"` |

**Complete example entry (this is the format to match):**

```json
{
  "artist": "Sérgio Mendes",
  "title": "The Swinger From Rio",
  "cover": "sergio-mendes-the-swinger-from-rio.jpg",
  "type": "Album",
  "release_year": 1966,
  "main_genre": "Jazz",
  "rating": 9.6,
  "runtime": "11 tracks, 38 minutes and 32 seconds",
  "tags": ["Classic", "Tropical", "Romantic", "Smooth", "Relaxing"],
  "mood": ["Relax", "Walk", "Romantic"],
  "tracklist": [
    "Maria Moita (3:28)",
    "Sambinha Bossa Nova (3:09)",
    "Batida Diferente (3:44)",
    "Só Danço Samba (3:08)",
    "Pau Brazil (3:12)",
    "The Girl From Ipanema (2:51)",
    "Useless Panorama (3:24)",
    "The Dreamer (4:11)",
    "Primavera (2:41)",
    "Consolacao (3:17)",
    "Favela (5:22)"
  ]
}
```

**Cover filenames:** lowercase `artist-title.jpg`, with spaces replaced by hyphens and other punctuation kept as-is, e.g. `quickly,-quickly-the-long-and-short-of-it.jpg`, `larry-june-&-the-alchemist-the-great-escape.jpg`. Covers are real JPEGs, at most 1000px square, quality 85 (shrunk in December 2026; the image folder went from ~24 MB to ~12 MB).

**Placeholders for unfinished entries:**
- `"mood": ["placeholder"]` means moods aren't decided yet (hidden in the UI).
- `"xxxxxxxxxxx"` and `"Something"` in `tags` mean tags aren't decided yet. They're hidden in the Tags filter and the modal (`PLACEHOLDER_TAGS` / `isRealTag()` in `script.js`).

**How I think about genres and tags.** I'm particular about this:
- **Genres:** I want a wide range, and each album's genre as specific as reasonable (e.g. `Dubstep`, `Trance`, `Folk Jazz`, `Indietronica` rather than a broad `Electronic` or `Indie`). A long Genre filter is fine. Don't propose merging genres into broader families. Fixing typos and inconsistent spelling/case is welcome.
- **Tags:** also a wide range. Near-synonyms are often deliberate (`Relaxed` vs `Relaxing`, `Easy` vs `Easy Listen`, `Walks` vs `Evening walks`), and vibe words are different from genre words (`Funky` ≠ `Funk`, `Jazzy` ≠ `Jazz`). Tags may repeat the album's own genre.
- **The `Live` tag** means "sounds live, played by a band". It's not the same as `type: "Live"` (a live recording).
- **Moods vs tags:** Allstar is a mood, so don't use an `All-star` tag.

The vocabulary was cleaned up in December 2026 (typos, empty tags, a few one-off genres merged). See the `data-cleanup` commit for exactly what changed.

How to add new albums: see **ADDING_ALBUMS.md**.

---

## 6. Known issues and cleanup candidates

Found in a review in December 2026. Discuss before fixing, and remove items from this list once they're done.

**Data**
- 23 albums are unfinished: 21 have `"mood": ["placeholder"]`, 3 have `"xxxxxxxxxxx"` tags and 3 have `"Something"` tags.
- `runtime` is free text with typos and inconsistent formats ("mintues", "1 hours", "54 min and 40 sec"), so it can't be sorted or calculated with.

**Code**
- Three tracklists have a track without a readable `(m:ss)` time, so their Length sort is slightly short: Carly Rae Jepsen – EMOTION SIDE B (`"Roses 3:40"`, missing parentheses but still read), Mndsgn – Breatharian (`"Bootleg Sungazing Techniques"`, no time) and Fazer – Yamaha (`"22bhp down ()"`, empty time).
- Hover sharpness glitch: hovering a cover makes it look slightly soft, then about a second later it snaps sharp. Likely cause: `.album-card` has `will-change: transform`, so the browser scales an already-drawn bitmap of the card during the hover zoom and only redraws it crisply once it's idle. Not investigated yet.

**Git**
- `cardd-redesign` is a leftover branch with a typo in the name.

---

## 7. Ideas and wishlist

*(Mine to fill in and keep updated.)*
- Sorting and ranking views (top rated, by year/decade, recently added)
- Search
- Faster album entry (see ADDING_ALBUMS.md); maybe pull data from Spotify later
- Responsive layout for phone and tablet
- Clean up genres and tags into a consistent vocabulary
- Adjustable grid size: choose how many covers per row (roughly 2 to 10), with icon controls on the toolbar line next to search and sort. **Only if it can be fast, responsive and smooth.** (Claude's note: the column count is already a single CSS variable, `--grid-cols`, so switching needs no re-render; a smooth resize animation is the part to prototype first.)
- Sound effects: make my own and try them on the site, without them getting annoying. (Claude's note: browsers only allow sound after the first click or keypress, so it fits interactions like opening an album. A mute toggle that's remembered between visits is worth having from the start.)
