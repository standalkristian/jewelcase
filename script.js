// ===== helpers =====

// Colours live in style.css (:root, --mood-*). Inline styles accept var(),
// so the colour is handed out as "var(--mood-…)".
function moodStyle(name) {
  const key = norm(name).toLowerCase();

  const map = {
    work: { label: "Work", color: "var(--mood-work)", icon: "briefcase" },
    relax: { label: "Relax", color: "var(--mood-relax)", icon: "leaf" },
    sleep: { label: "Sleep", color: "var(--mood-sleep)", icon: "moon" },
    workout: { label: "Workout", color: "var(--mood-workout)", icon: "dumbbell" },
    spicy: { label: "Spicy", color: "var(--mood-spicy)", icon: "chili" },
    dance: { label: "Dance", color: "var(--mood-dance)", icon: "dance" },
    walk: { label: "Walk", color: "var(--mood-walk)", icon: "walk" },
    allstar: { label: "Allstar", color: "var(--mood-allstar)", icon: "allstar" },
    focus: { label: "Focus", color: "var(--mood-focus)", icon: "focus" },
    romantic: { label: "Romantic", color: "var(--mood-romantic)", icon: "romantic" },
    hearth: { label: "Hearth", color: "var(--mood-hearth)", icon: "hearth" },
  };

  return map[key] ?? { label: name, color: "var(--mood-unknown)", icon: "dot" };
}

function moodSvg(name) {
  const { icon } = moodStyle(name);

  // Minimal inline SVGs (stroke icons)
  if (icon === "briefcase")
    return `
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-laptop-icon lucide-laptop"><path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"/><path d="M20.054 15.987H3.946"/></svg>
  `;

  if (icon === "leaf")
    return `
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-leaf-icon lucide-leaf"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>
  `;

  if (icon === "moon")
    return `
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-moon-star-icon lucide-moon-star"><path d="M18 5h4"/><path d="M20 3v4"/><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/></svg>
  `;

  if (icon === "dumbbell")
    return `
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-dumbbell-icon lucide-dumbbell"><path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z"/><path d="m2.5 21.5 1.4-1.4"/><path d="m20.1 3.9 1.4-1.4"/><path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"/><path d="m9.6 14.4 4.8-4.8"/></svg>
  `;

  if (icon === "chili")
    return `
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-flame-icon lucide-flame"><path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"/></svg>
  `;

  if (icon === "dance")
    return `
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-drum-icon lucide-drum"><path d="m2 2 8 8"/><path d="m22 2-8 8"/><ellipse cx="12" cy="9" rx="10" ry="5"/><path d="M7 13.4v7.9"/><path d="M12 14v8"/><path d="M17 13.4v7.9"/><path d="M2 9v8a10 5 0 0 0 20 0V9"/></svg>
  `;

  if (icon === "walk")
    return `
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-footprints-icon lucide-footprints"><path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/><path d="M16 17h4"/><path d="M4 13h4"/></svg>
  `;

  if (icon === "allstar")
    return `
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-gem-icon lucide-gem"><path d="M10.5 3 8 9l4 13 4-13-2.5-6"/><path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"/><path d="M2 9h20"/></svg>
  `;

  if (icon === "focus")
    return `
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-brain-icon lucide-brain"><path d="M12 18V5"/><path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4"/><path d="M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5"/><path d="M17.997 5.125a4 4 0 0 1 2.526 5.77"/><path d="M18 18a4 4 0 0 0 2-7.464"/><path d="M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517"/><path d="M6 18a4 4 0 0 1-2-7.464"/><path d="M6.003 5.125a4 4 0 0 0-2.526 5.77"/></svg>
  `;

  if (icon === "romantic")
    return `
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-rose-icon lucide-rose"><path d="M17 10h-1a4 4 0 1 1 4-4v.534"/><path d="M17 6h1a4 4 0 0 1 1.42 7.74l-2.29.87a6 6 0 0 1-5.339-10.68l2.069-1.31"/><path d="M4.5 17c2.8-.5 4.4 0 5.5.8s1.8 2.2 2.3 3.7c-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2"/><path d="M9.77 12C4 15 2 22 2 22"/><circle cx="17" cy="8" r="2"/></svg>
  `;

  if (icon === "hearth")
    return `
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-house-heart-icon lucide-house-heart"><path d="M8.62 13.8A2.25 2.25 0 1 1 12 10.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
  `;

  // fallback dot
  return `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 12h.01"/>
    </svg>
  `;
}

function setMoodIcons(id, moods) {
  const el = document.getElementById(id);
  if (!el) return;

  el.innerHTML = "";

  const list = Array.isArray(moods) ? moods.map(norm).filter(Boolean) : [];
  const visible = list.filter((m) => m.toLowerCase() !== "placeholder");

  // If none, show nothing (or you can show a subtle placeholder)
  visible.forEach((m) => {
    const { label, color } = moodStyle(m);

    const wrap = document.createElement("div");
    wrap.className = "mood-icon";
    wrap.style.background = color;
    wrap.title = label; // hover tooltip
    wrap.setAttribute("role", "img"); // so screen readers read the label
    wrap.setAttribute("aria-label", label);
    wrap.innerHTML = moodSvg(m);

    el.appendChild(wrap);
  });
}

function setTracklist(id, values) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = "";

  const list = Array.isArray(values) ? values.map(norm).filter(Boolean) : [];
  if (list.length === 0) {
    const li = document.createElement("li");
    li.textContent = "—";
    el.appendChild(li);
    return;
  }

  list.forEach((track) => {
    const li = document.createElement("li");
    li.textContent = track;
    el.appendChild(li);
  });
}

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Colours live in style.css (:root, --rating-*); the thresholds live here.
function getRatingColor(rating) {
  if (rating === 10) return "var(--rating-10)";
  if (rating >= 9.5) return "var(--rating-gold)";
  if (rating >= 8.8) return "var(--rating-orange)";
  if (rating >= 8.0) return "var(--rating-blue)";
  return "var(--rating-low)";
}

function norm(s) {
  return String(s ?? "").trim();
}

// Tags that mean "not tagged yet". They stay in albums.json but are hidden
// in the Tags filter and the modal (like the "placeholder" mood).
const PLACEHOLDER_TAGS = ["xxxxxxxxxxx", "something"];

function isRealTag(tag) {
  return !PLACEHOLDER_TAGS.includes(norm(tag).toLowerCase());
}

function uniqSorted(values) {
  return Array.from(new Set(values.map(norm).filter(Boolean))).sort((a, b) =>
    a.localeCompare(b),
  );
}

function clear(el) {
  el.innerHTML = "";
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = value ?? "";
}

function setPills(id, values) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = "";

  const list = Array.isArray(values) ? values : [];
  list
    .map(norm)
    .filter(Boolean)
    .filter(isRealTag)
    .forEach((v) => {
      const pill = document.createElement("span");
      pill.className = "pill";
      pill.textContent = v;
      el.appendChild(pill);
    });

  if (el.children.length === 0) {
    const pill = document.createElement("span");
    pill.className = "pill";
    pill.textContent = "—";
    el.appendChild(pill);
  }

  // Same hand-drawn shapes as the filter chips, starting on shape 2 (Lopsided)
  drawChipShapes(el.children, 2);
}

function openAlbumModal(album, anim) {
  const modal = document.getElementById("album-modal");
  const cover = document.getElementById("modal-cover");

  // On small screens the panel scrolls: start each album at the top
  modal.querySelector(".modal-panel").scrollTop = 0;

  // Set the real modal cover first
  cover.src = `images/${album.cover}`;
  cover.alt = `${album.artist} - ${album.title}`;

  // Open modal (so target rect exists)
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");

  // Keyboard focus: move it into the panel and lock the page behind
  // (`inert` makes it unclickable and skipped by Tab) until the modal closes.
  modalReturnFocus = anim?.returnFocus ?? document.activeElement;
  setPageInert(true);
  modal.querySelector(".modal-panel").focus({ preventScroll: true });

  if (anim && anim.fromRect) {
    modal.classList.add("is-flying"); // ✅ freeze panel/backdrop transitions

    cover.style.visibility = "hidden";

    const fly = document.createElement("img");
    fly.className = "cover-fly";
    fly.src = cover.src;
    fly.alt = "";
    fly.style.borderRadius = anim.radius || "12px";

    fly.style.left = `${anim.fromRect.left}px`;
    fly.style.top = `${anim.fromRect.top}px`;
    fly.style.width = `${anim.fromRect.width}px`;
    fly.style.height = `${anim.fromRect.height}px`;

    document.body.appendChild(fly);

    const land = () => {
      if (!fly.isConnected) return; // already landed
      fly.remove();
      cover.style.visibility = "visible";
      modal.classList.remove("is-flying"); // ✅ let modal behave normally again
    };
    // Safety net: if the browser skips the animation (e.g. the tab was
    // hidden), land anyway, or the real cover would stay hidden.
    setTimeout(land, 500);

    requestAnimationFrame(() => {
      const toRect = cover.getBoundingClientRect();

      const dx = toRect.left - anim.fromRect.left;
      const dy = toRect.top - anim.fromRect.top;
      const sx = toRect.width / anim.fromRect.width;
      const sy = toRect.height / anim.fromRect.height;

      // ✅ use 3d to reduce subpixel jitter
      fly.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale3d(${sx}, ${sy}, 1)`;
      fly.addEventListener("transitionend", land, { once: true });
    });
  }

  // Fill modal text/content
  setText("modal-title", album.title);
  setText("modal-subtitle", album.artist);

  setText("modal-runtime", album.runtime ?? "—");
  setTracklist("modal-tracklist", album.tracklist);

  setText("modal-year", album.release_year ?? "—");
  setText("modal-type", album.type ?? "—");
  setText("modal-genre", album.main_genre ?? "—");
  const ratingText = document.querySelector("#modal-rating .rating-text");
  if (ratingText) ratingText.textContent = album.rating ?? "—";

  const ratingEl = document.getElementById("modal-rating");
  if (ratingEl) {
    const r = Number(album.rating);
    ratingEl.style.color = Number.isFinite(r) ? getRatingColor(r) : "var(--rating-low)";
  }

  setMoodIcons("modal-moods", album.mood);
  setPills("modal-tags", album.tags);
}

// The element to give focus back to when the modal closes (the cover you opened).
let modalReturnFocus = null;

function setPageInert(on) {
  document.querySelectorAll(".site-header, .layout").forEach((el) => (el.inert = on));
}

function closeAlbumModal() {
  const modal = document.getElementById("album-modal");
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");

  setPageInert(false);
  if (modalReturnFocus?.isConnected) modalReturnFocus.focus({ preventScroll: true });
  modalReturnFocus = null;
}

// ===== hand-drawn chip shapes =====
// Chips, sort chips, the search bar and the Filters button get an irregular
// pill shape, drawn as an SVG behind their text. Each shape is a recipe that's
// redrawn for every element's size, so the ends stay round and long elements
// (the search bar) get long curves. Every number is a fraction of the height.
// `strength` is the irregularity: 0 = a perfect pill.
//
// "smooth" recipes: one long curve per edge.
//   corners: how far each corner of the straight part sits up (−) or down (+): [top-left, top-right, bottom-right, bottom-left]
//   top / bottom: how much each edge bulges, at its left and right part.
//                 Top: − bulges out (up), + dips in. Bottom: + bulges out (down), − dips in.
//   ends: width of the rounded ends [left, right]. 1 = a half circle, more = fatter, less = flatter.
//   endTilt: moves the tip of each end up (−) or down (+) [left, right].
//   along: where along the edge the bulges peak [first, second], 0 = left, 1 = right.
// "wavy" recipes: anchor points joined by one smooth curve.
//   top: anchor points along the top edge, left to right (first and last are the corners).
//   bottom: anchor points along the bottom edge, RIGHT to left.
//   right / left: three anchor points around each rounded end (upper, tip, lower).
//   Every value pushes its anchor outward (+) or inward (−). More values = more waves.
const CHIP_SHAPES = [
  {
    name: "Soft lean", kind: "smooth", strength: 1.9,
    corners: [0.03, -0.02, 0.0, 0.04], top: [-0.06, -0.01], bottom: [0.02, 0.06],
    ends: [1.0, 0.94], endTilt: [0.02, -0.02], along: [0.3, 0.7],
  },
  {
    name: "Full belly", kind: "smooth", strength: 1.2,
    corners: [0.02, 0.03, -0.01, 0.0], top: [-0.02, -0.02], bottom: [0.09, 0.07],
    ends: [1.06, 0.92], endTilt: [-0.02, 0.03], along: [0.35, 0.65],
  },
  {
    name: "Lopsided", kind: "smooth", strength: 1.2,
    corners: [-0.01, 0.04, -0.02, 0.02], top: [-0.07, 0.03], bottom: [0.05, -0.03],
    ends: [1.16, 0.86], endTilt: [0.05, -0.03], along: [0.25, 0.75],
  },
  {
    name: "Tilted", kind: "smooth", strength: 1.0,
    corners: [0.07, -0.05, -0.04, 0.07], top: [0.0, -0.03], bottom: [0.03, 0.0],
    ends: [1.0, 0.98], endTilt: [0.04, -0.04], along: [0.35, 0.65],
  },
  // The wavy shapes (Ripple, Cloud top, Wander) are switched off for now.
  // Their recipes are in mockups/chip-shapes.html: paste one in here to bring it back.
];

const unitVec = (a, b) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1;
  return [dx / d, dy / d];
};
const offsetPt = (p, dir, m) => [p[0] + dir[0] * m, p[1] + dir[1] * m];
const svgPt = (p) => p.map((v) => v.toFixed(2)).join(" ");

function smoothShapePath(w, h, s) {
  const S = s.strength;
  const r = h / 2, k = 0.5523; // k: how round the ends are drawn (0.5523 ≈ a true circle)
  const xL = r, xR = w - r, len = Math.max(0, xR - xL);
  const f = Math.min(1, len / (1.5 * h)) * S; // calmer on very short chips
  const ends = s.ends.map((e) => 1 + (e - 1) * S);
  const endTilt = s.endTilt.map((t) => t * S);
  const [tl, tr, br, bl] = s.corners.map((v) => v * h * f);

  const TL = [xL, tl], TR = [xR, tr], BR = [xR, h + br], BL = [xL, h + bl];
  const tC1 = [xL + len * s.along[0], s.top[0] * h * f];
  const tC2 = [xL + len * s.along[1], s.top[1] * h * f];
  const bC1 = [xL + len * s.along[1], h + s.bottom[1] * h * f];
  const bC2 = [xL + len * s.along[0], h + s.bottom[0] * h * f];

  // right end: TR -> tip -> BR, joined smoothly to the edges
  const rx = r * ends[1];
  const tipR = [Math.max(TR[0], BR[0]) + rx, h / 2 + endTilt[1] * h];
  const rc1 = offsetPt(TR, unitVec(tC2, TR), k * rx);
  const rc2 = [tipR[0], tipR[1] - k * (tipR[1] - TR[1])];
  const rc3 = [tipR[0], tipR[1] + k * (BR[1] - tipR[1])];
  const rc4 = offsetPt(BR, unitVec(bC1, BR), k * rx);

  // left end: BL -> tip -> TL
  const lx = r * ends[0];
  const tipL = [Math.min(TL[0], BL[0]) - lx, h / 2 + endTilt[0] * h];
  const lc1 = offsetPt(BL, unitVec(bC2, BL), k * lx);
  const lc2 = [tipL[0], tipL[1] + k * (BL[1] - tipL[1])];
  const lc3 = [tipL[0], tipL[1] - k * (tipL[1] - TL[1])];
  const lc4 = offsetPt(TL, unitVec(tC1, TL), k * lx);

  const P = svgPt;
  return `M ${P(TL)} C ${P(tC1)}, ${P(tC2)}, ${P(TR)} C ${P(rc1)}, ${P(rc2)}, ${P(tipR)} ` +
    `C ${P(rc3)}, ${P(rc4)}, ${P(BR)} C ${P(bC1)}, ${P(bC2)}, ${P(BL)} ` +
    `C ${P(lc1)}, ${P(lc2)}, ${P(tipL)} C ${P(lc3)}, ${P(lc4)}, ${P(TL)} Z`;
}

function wavyShapePath(w, h, s) {
  const S = s.strength;
  const r = h / 2, len = Math.max(0, w - h);
  const f = Math.min(1, len / (1.5 * h)) * S; // edges: calmer on very short chips
  const pts = [];

  s.top.forEach((o, i) => pts.push([r + (len * i) / (s.top.length - 1), -o * h * f]));
  [-45, 0, 45].forEach((deg, i) => {
    const a = (deg * Math.PI) / 180, rr = r + s.right[i] * h * S;
    pts.push([w - r + rr * Math.cos(a), r + rr * Math.sin(a)]);
  });
  s.bottom.forEach((o, i) => pts.push([w - r - (len * i) / (s.bottom.length - 1), h + o * h * f]));
  [135, 180, 225].forEach((deg, i) => {
    const a = (deg * Math.PI) / 180, rr = r + s.left[i] * h * S;
    pts.push([r + rr * Math.cos(a), r + rr * Math.sin(a)]);
  });

  // one smooth curve through every anchor: each curve's handles follow the
  // direction from the previous anchor to the next, sized to the gap
  const T = 0.35, n = pts.length;
  let d = `M ${svgPt(pts[0])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const gap = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    d += ` C ${svgPt(offsetPt(p1, unitVec(p0, p2), gap * T))}, ${svgPt(offsetPt(p2, unitVec(p3, p1), gap * T))}, ${svgPt(p2)}`;
  }
  return d + " Z";
}

// Draw shapes behind a list of elements. `shapes` is either
//   a shape's name, e.g. "Soft lean": every element gets that one shape, or
//   a number: the first element gets that shape in CHIP_SHAPES (0 = the first),
//     the rest take the next shape in turn (looping), so neighbours differ.
// All sizes are read first, then all shapes written, so the page lays out once.
function drawChipShapes(elements, shapes = 0) {
  const fixed = typeof shapes === "string"
    ? CHIP_SHAPES.find((s) => s.name === shapes) ?? CHIP_SHAPES[0]
    : null;
  const els = [...elements];
  const sizes = els.map((el) => [el.offsetWidth, el.offsetHeight]);
  els.forEach((el, i) => {
    const [w, h] = sizes[i];
    el.querySelector(":scope > .chip-shape")?.remove();
    if (!w || !h) return; // not laid out (e.g. hidden): nothing to draw

    const shape = fixed ?? CHIP_SHAPES[(shapes + i) % CHIP_SHAPES.length];
    const d = shape.kind === "wavy" ? wavyShapePath(w, h, shape) : smoothShapePath(w, h, shape);
    el.insertAdjacentHTML(
      "afterbegin",
      `<svg class="chip-shape" width="${w}" height="${h}" aria-hidden="true"><path d="${d}"/></svg>`,
    );
  });
}

// ===== filtering logic =====
// OR within group, AND across groups

function matchesFilters(album, state) {
  const genreOk =
    state.genres.size === 0 || state.genres.has(norm(album.main_genre));

  const moods = Array.isArray(album.mood) ? album.mood.map(norm) : [];
  const moodOk =
    state.moods.size === 0 || moods.some((m) => state.moods.has(m));

  const tags = Array.isArray(album.tags) ? album.tags.map(norm) : [];
  const tagOk = state.tags.size === 0 || tags.some((t) => state.tags.has(t));

  return genreOk && moodOk && tagOk;
}

// ===== sorting and search =====

// The sort chips, in display order. `dir` is the direction a sort starts in
// when you pick it; clicking the active chip again flips it. `hint` is the
// tooltip for each direction.
const SORTS = [
  { key: "random", label: "Random" },
  { key: "rating", label: "Rating", dir: "desc", hint: { desc: "Highest first", asc: "Lowest first" } },
  { key: "year", label: "Year", dir: "desc", hint: { desc: "Newest first", asc: "Oldest first" } },
  { key: "artist", label: "Artist", dir: "asc", hint: { asc: "A to Z", desc: "Z to A" } },
  { key: "length", label: "Length", dir: "desc", hint: { desc: "Longest first", asc: "Shortest first" } },
  { key: "added", label: "Recently added", dir: "desc", hint: { desc: "Newest first", asc: "Oldest first" } },
];

// Total length in seconds, added up from the "(m:ss)" at the end of each
// track. A track without a readable time counts as 0.
function albumSeconds(album) {
  const tracks = Array.isArray(album.tracklist) ? album.tracklist : [];
  return tracks.reduce((sum, track) => {
    const m = /\(?(\d+):(\d{2})\)?\s*$/.exec(norm(track));
    return m ? sum + Number(m[1]) * 60 + Number(m[2]) : sum;
  }, 0);
}

// Lowercase and strip accents, so "sergio" finds "Sérgio".
function fold(s) {
  return norm(s)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

// Everything the search box looks in, as one folded string.
function searchText(album) {
  const tags = Array.isArray(album.tags) ? album.tags.filter(isRealTag) : [];
  const tracks = Array.isArray(album.tracklist) ? album.tracklist : [];
  return fold([album.artist, album.title, album.main_genre, ...tags, ...tracks].join("\n"));
}

// Every word in the search must appear somewhere: "miles blue" finds Kind Of Blue.
function matchesSearch(text, query) {
  return fold(query)
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => text.includes(word));
}

// `info` maps each album to { added, seconds, text }, worked out once at load.
function sortAlbums(albums, sort, info) {
  if (sort.key === "random") return albums; // already in shuffled order

  const byArtist = (a, b) =>
    a.artist.localeCompare(b.artist, undefined, { sensitivity: "base" }) ||
    a.release_year - b.release_year;

  const value = {
    rating: (a) => Number(a.rating),
    year: (a) => Number(a.release_year),
    length: (a) => info.get(a).seconds,
    added: (a) => info.get(a).added,
  }[sort.key];

  const sign = sort.dir === "asc" ? 1 : -1;
  return [...albums].sort((a, b) => {
    if (sort.key === "artist") return sign * byArtist(a, b);
    // ties (same rating, same year…) fall back to artist A to Z
    return sign * (value(a) - value(b)) || byArtist(a, b);
  });
}

function renderSortChips(container, sort, onPick) {
  clear(container);

  SORTS.forEach(({ key, label, hint }) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-chip sort-chip";
    btn.textContent = label;

    const isActive = sort.key === key;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-pressed", isActive ? "true" : "false");

    if (isActive && sort.dir) {
      const arrow = document.createElement("span");
      arrow.className = "sort-dir";
      arrow.textContent = sort.dir === "asc" ? "↑" : "↓";
      btn.appendChild(arrow);
      btn.title = `${hint[sort.dir]} (click to flip)`;
    } else if (key === "random") {
      btn.title = isActive ? "Click to reshuffle" : "Random order";
    } else {
      btn.title = hint[SORTS.find((s) => s.key === key).dir];
    }

    btn.addEventListener("click", () => onPick(key));
    container.appendChild(btn);
  });
}

// ===== render =====

function renderAlbums(albums, grid) {
  clear(grid);

  if (albums.length === 0) {
    const empty = document.createElement("div");
    empty.className = "grid-empty";
    empty.textContent = "No albums match. Try a different search or fewer filters.";
    grid.appendChild(empty);
    return;
  }

  albums.forEach((album) => {
    // A <button>, so you can Tab to a cover and open it with Enter or Space.
    const card = document.createElement("button");
    card.type = "button";
    card.setAttribute("aria-label", `${album.artist} – ${album.title}, rated ${album.rating}`);

    card.addEventListener("mouseenter", () => {
      // random between -5 and +15 (right-biased)
      const angle = (-1.5 + Math.random() * 2.2).toFixed(2);
      card.style.setProperty("--hover-rot", `${angle}deg`);
    });

    card.addEventListener("mouseleave", () => {
      card.style.removeProperty("--hover-rot");
    });

    card.className = "album-card";

    const img = document.createElement("img");
    img.className = "album-cover";
    img.src = `images/${album.cover}`;
    img.alt = `${album.artist} - ${album.title}`;

    // Fade in when loaded
    img.addEventListener("load", () => card.classList.add("is-loaded"));
    if (img.complete) card.classList.add("is-loaded");

    card.addEventListener("click", (e) => {
      e.stopPropagation();

      const fromRect = img.getBoundingClientRect();
      const radius = getComputedStyle(card).borderRadius;

      openAlbumModal(album, { fromRect, radius, returnFocus: card });
    });

    // a <span>, since a button may only hold inline elements
    const rating = document.createElement("span");
    rating.className = "album-rating";
    rating.textContent = album.rating;
    rating.style.background = getRatingColor(Number(album.rating));

    card.appendChild(img);
    card.appendChild(rating);
    grid.appendChild(card);
  });
}

function renderMoodIcons(container, moods, selectedSet, onToggle) {
  clear(container);

  // optional: add a class so you can tweak spacing
  container.classList.add("filter-moods");

  moods.forEach((moodName) => {
    const { label, color } = moodStyle(moodName);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mood-chip";
    btn.title = label;
    btn.style.setProperty("--mood-color", color);

    btn.addEventListener("mouseenter", () => {
      const angle = (-1.2 + Math.random() * 2.4).toFixed(2);
      btn.style.setProperty("--hover-rot", `${angle}deg`);
    });

    btn.addEventListener("mouseleave", () => {
      btn.style.removeProperty("--hover-rot");
    });

    const isOn = selectedSet.has(moodName);
    btn.setAttribute("aria-pressed", isOn ? "true" : "false");
    btn.setAttribute("aria-label", `Mood: ${label}`);

    // Your icons use stroke="currentColor" already ✅
    btn.innerHTML = moodSvg(moodName);

    btn.addEventListener("click", () => onToggle(moodName));

    container.appendChild(btn);
  });
}

// ===== main =====

function renderChips(container, values, selectedSet, onToggle) {
  clear(container);

  values.forEach((value) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "filter-chip";
    chip.textContent = value;

    const isOn = selectedSet.has(value);
    chip.classList.toggle("is-active", isOn);
    chip.setAttribute("aria-pressed", isOn ? "true" : "false");

    chip.addEventListener("click", () => onToggle(value));
    container.appendChild(chip);
  });
}

async function init() {
  const grid = document.getElementById("album-grid");

  const modal = document.getElementById("album-modal");

  // Only a click outside the panel (on the dark backdrop) closes the modal.
  modal.addEventListener("click", (e) => {
    if (!e.target.closest(".modal-panel")) closeAlbumModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (modal.classList.contains("is-open")) closeAlbumModal();
    else if (filtersAreOpen()) setFiltersOpen(false);
  });

  // ----- filter drawer (small screens only) -----
  const filtersToggle = document.getElementById("filters-toggle");
  const filtersPanel = document.getElementById("filters");

  function filtersAreOpen() {
    return document.documentElement.classList.contains("filters-open");
  }

  function setFiltersOpen(on) {
    document.documentElement.classList.toggle("filters-open", on);
    filtersToggle.setAttribute("aria-expanded", on ? "true" : "false");
    // lock the page behind the drawer, like the album window does
    document.querySelectorAll(".site-header, .album-grid-scroll").forEach((el) => (el.inert = on));
    if (on) filtersPanel.focus({ preventScroll: true });
    else if (filtersPanel.contains(document.activeElement)) filtersToggle.focus({ preventScroll: true });
  }

  filtersToggle.addEventListener("click", () => setFiltersOpen(true));
  document.getElementById("filters-done").addEventListener("click", () => setFiltersOpen(false));
  document.getElementById("filters-backdrop").addEventListener("click", () => setFiltersOpen(false));

  // Close the drawer if the window grows past the small-screen size.
  // Keep this in step with the 1100px in "Small screens" in style.css.
  const COMPACT_QUERY = matchMedia("(max-width: 1100px)");
  COMPACT_QUERY.addEventListener("change", () => {
    if (!COMPACT_QUERY.matches && filtersAreOpen()) setFiltersOpen(false);
  });

  const genresEl = document.getElementById("filter-genres");
  const moodsEl = document.getElementById("filter-moods");
  const tagsEl = document.getElementById("filter-tags");
  const clearBtn = document.getElementById("clear-filters");
  const searchEl = document.getElementById("search");
  const countEl = document.getElementById("album-count");
  const sortEl = document.getElementById("sort-options");
  const badgeEl = document.getElementById("filters-badge");

  const response = await fetch("data/albums.json");
  const loaded = await response.json();

  // Worked out once per album: its position in albums.json (for "Recently
  // added"), its length in seconds, and the text the search looks in.
  const info = new Map(
    loaded.map((a, i) => [a, { added: i, seconds: albumSeconds(a), text: searchText(a) }]),
  );

  let allAlbums = shuffle(loaded);
  const allGenres = uniqSorted(allAlbums.map((a) => a.main_genre));

  // build distinct lists
  const preferredMoodOrder = [
    "Allstar",
    "Work",
    "Focus",
    "Relax",
    "Walk",
    "Workout",
    "Dance",
    "Spicy",
    "Romantic",
    "Hearth",
    "Sleep",
  ].map((s) => s.toLowerCase());

  const allMoods = uniqSorted(
    allAlbums.flatMap((a) => (Array.isArray(a.mood) ? a.mood : [])),
  )
    .filter((m) => norm(m).toLowerCase() !== "placeholder")
    .sort((a, b) => {
      const ia = preferredMoodOrder.indexOf(norm(a).toLowerCase());
      const ib = preferredMoodOrder.indexOf(norm(b).toLowerCase());
      if (ia === -1 && ib === -1) return a.localeCompare(b);
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    });

  const allTags = uniqSorted(
    allAlbums.flatMap((a) => (Array.isArray(a.tags) ? a.tags : [])),
  ).filter(isRealTag);

  const state = {
    genres: new Set(),
    moods: new Set(),
    tags: new Set(),
    sort: { key: "random", dir: null },
    query: "",
  };

  function pickSort(key) {
    if (key === "random") {
      // clicking Random while it's active reshuffles
      if (state.sort.key === "random") allAlbums = shuffle(allAlbums);
      state.sort = { key, dir: null };
    } else if (state.sort.key === key) {
      state.sort.dir = state.sort.dir === "asc" ? "desc" : "asc";
    } else {
      state.sort = { key, dir: SORTS.find((s) => s.key === key).dir };
    }
    rerender();
  }

  function rerender() {
    // Every chip is rebuilt below, which would drop keyboard focus. Remember
    // which chip had it (its group and position) and put it back afterwards.
    const focused = document.activeElement;
    const focusGroup = [sortEl, genresEl, moodsEl, tagsEl].find((el) => el.contains(focused));
    const focusIndex = focusGroup ? [...focusGroup.children].indexOf(focused) : -1;

    renderSortChips(sortEl, state.sort, pickSort);

    // update chips (active outline)
    renderChips(genresEl, allGenres, state.genres, (val) => {
      state.genres.has(val) ? state.genres.delete(val) : state.genres.add(val);
      rerender();
    });

    renderMoodIcons(moodsEl, allMoods, state.moods, (val) => {
      state.moods.has(val) ? state.moods.delete(val) : state.moods.add(val);
      rerender();
    });

    renderChips(tagsEl, allTags, state.tags, (val) => {
      state.tags.has(val) ? state.tags.delete(val) : state.tags.add(val);
      rerender();
    });

    const visible = allAlbums.filter(
      (a) => matchesFilters(a, state) && matchesSearch(info.get(a).text, state.query),
    );
    renderAlbums(sortAlbums(visible, state.sort, info), grid);

    const total = allAlbums.length;
    countEl.textContent =
      visible.length === total
        ? `${total} albums`
        : `${visible.length} of ${total} album${total === 1 ? "" : "s"}`;

    // number of active filters, on the Filters button (small screens)
    const active = state.genres.size + state.moods.size + state.tags.size;
    badgeEl.textContent = active || "";
    filtersToggle.setAttribute("aria-label", active ? `Filters, ${active} active` : "Filters");

    drawAllChipShapes();

    if (focusIndex >= 0) focusGroup.children[focusIndex]?.focus();
  }

  // Which shapes each group gets (see drawChipShapes). The toolbar (search bar,
  // Filters button, sort chips) all use one shape; the genre and tag chips
  // loop through every shape, starting at different ones so the first chips
  // of the two groups don't match.
  const searchBox = searchEl.closest(".search");
  const TOOLBAR_SHAPE = "Soft lean";

  function drawAllChipShapes() {
    drawChipShapes([searchBox], TOOLBAR_SHAPE);
    drawChipShapes([filtersToggle], TOOLBAR_SHAPE);
    drawChipShapes(sortEl.children, TOOLBAR_SHAPE);
    drawChipShapes(genresEl.children, 0);
    drawChipShapes(tagsEl.children, 3);
  }

  // The search bar and Filters button aren't rebuilt, but their size can
  // change (window width, fonts loading), so also redraw them when it does.
  new ResizeObserver(() => drawChipShapes([searchBox], TOOLBAR_SHAPE)).observe(searchBox);
  new ResizeObserver(() => drawChipShapes([filtersToggle], TOOLBAR_SHAPE)).observe(filtersToggle);

  // Chip widths change once the web fonts arrive: redraw them then.
  document.fonts.ready.then(drawAllChipShapes);

  searchEl.addEventListener("input", () => {
    state.query = searchEl.value;
    rerender();
  });

  searchEl.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && searchEl.value) {
      searchEl.value = "";
      state.query = "";
      rerender();
    }
  });

  clearBtn.addEventListener("click", () => {
    state.genres.clear();
    state.moods.clear();
    state.tags.clear();
    rerender();
  });

  rerender();
}

init().catch((err) => console.error("Init failed:", err));
