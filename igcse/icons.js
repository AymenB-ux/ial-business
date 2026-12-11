/* Two-tone teal/orange icons (mirrors the sister hub's colourful glyph style).
   Colours use CSS vars so they adapt to dark mode. */
(function(){
  const T="var(--teal2)", O="var(--orange)", N="var(--navy)";
  const S=(inner)=>`<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  window.ICONS = {
    dot: S(`<circle cx="24" cy="24" r="6" fill="${T}"/>`),
    // topic: meeting customer needs
    target: S(`<circle cx="24" cy="24" r="16" stroke="${T}" stroke-width="3"/><circle cx="24" cy="24" r="8" stroke="${T}" stroke-width="3"/><circle cx="24" cy="24" r="3" fill="${O}"/>`),
    // topic: the market (chart)
    chart: S(`<rect x="9" y="26" width="7" height="13" rx="1.5" fill="${T}"/><rect x="20.5" y="19" width="7" height="20" rx="1.5" fill="${T}"/><rect x="32" y="12" width="7" height="27" rx="1.5" fill="${T}"/><path d="M10 20 L20 15 L28 18 L39 8" stroke="${O}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="39" cy="8" r="3" fill="${O}"/>`),
    // topic: marketing mix
    mix: S(`<circle cx="18" cy="18" r="9" fill="${T}" opacity="0.85"/><circle cx="30" cy="30" r="9" fill="${O}" opacity="0.85"/>`),
    // lessons
    shop: S(`<path d="M10 20 L12 12 H36 L38 20" stroke="${T}" stroke-width="3" stroke-linejoin="round"/><rect x="10" y="20" width="28" height="18" rx="2" stroke="${T}" stroke-width="3"/><path d="M19 38 V28 H29 V38" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`),
    search: S(`<circle cx="21" cy="21" r="11" stroke="${T}" stroke-width="3"/><path d="M29 29 L39 39" stroke="${O}" stroke-width="3.5" stroke-linecap="round"/>`),
    map: S(`<path d="M10 14 L19 11 L29 14 L38 11 V34 L29 37 L19 34 L10 37 Z" stroke="${T}" stroke-width="3" stroke-linejoin="round"/><path d="M19 11 V34 M29 14 V37" stroke="${T}" stroke-width="2.5"/><circle cx="24" cy="23" r="3.5" fill="${O}"/>`),
    down: S(`<path d="M11 13 L31 33" stroke="${T}" stroke-width="3" stroke-linecap="round"/><path d="M31 33 H21 M31 33 V23" stroke="${O}" stroke-width="3" stroke-linecap="round"/><path d="M11 36 H37" stroke="${T}" stroke-width="3" stroke-linecap="round"/>`),
    up: S(`<path d="M11 33 L31 13" stroke="${T}" stroke-width="3" stroke-linecap="round"/><path d="M31 13 H21 M31 13 V23" stroke="${O}" stroke-width="3" stroke-linecap="round"/><path d="M11 36 H37" stroke="${T}" stroke-width="3" stroke-linecap="round"/>`),
    scale: S(`<path d="M24 10 V38" stroke="${T}" stroke-width="3" stroke-linecap="round"/><path d="M14 14 H34" stroke="${T}" stroke-width="3" stroke-linecap="round"/><path d="M14 14 L10 24 H18 Z" fill="${O}" opacity="0.85"/><path d="M34 14 L30 24 H38 Z" fill="${O}" opacity="0.85"/><path d="M18 38 H30" stroke="${T}" stroke-width="3" stroke-linecap="round"/>`),
    elastic: S(`<path d="M9 30 C 18 10, 30 10, 39 30" stroke="${O}" stroke-width="3" stroke-linecap="round"/><path d="M9 34 H39" stroke="${T}" stroke-width="3" stroke-linecap="round"/><path d="M9 34 V22" stroke="${T}" stroke-width="3" stroke-linecap="round"/>`),
    wallet: S(`<rect x="9" y="14" width="30" height="22" rx="3" stroke="${T}" stroke-width="3"/><path d="M9 20 H39" stroke="${T}" stroke-width="3"/><circle cx="32" cy="27" r="3" fill="${O}"/>`),
    flag: S(`<path d="M14 10 V40" stroke="${T}" stroke-width="3" stroke-linecap="round"/><path d="M14 12 H34 L29 19 L34 26 H14" fill="${O}" opacity="0.9"/>`),
    design: S(`<path d="M30 10 L38 18 L20 36 H12 V28 Z" stroke="${T}" stroke-width="3" stroke-linejoin="round"/><path d="M26 14 L34 22" stroke="${O}" stroke-width="3"/>`),
    // utility
    spec: S(`<rect x="10" y="10" width="28" height="28" rx="3" stroke="${T}" stroke-width="3"/><path d="M16 19 H26 M16 25 H30 M16 31 H23" stroke="${T}" stroke-width="2.5" stroke-linecap="round"/><path d="M30 29 L33 32 L39 25" stroke="${O}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`),
    paper: S(`<rect x="12" y="8" width="24" height="32" rx="3" stroke="${T}" stroke-width="3"/><path d="M18 17 H30 M18 23 H30 M18 29 H26" stroke="${T}" stroke-width="2.5" stroke-linecap="round"/><circle cx="33" cy="12" r="5" fill="${O}"/>`),
    check: S(`<rect x="10" y="10" width="28" height="28" rx="5" stroke="${T}" stroke-width="3"/><path d="M17 24 L22 29 L32 18" stroke="${O}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`),
    people: S(`<circle cx="17" cy="16" r="6" fill="none" stroke="${T}" stroke-width="3.2"/><circle cx="32" cy="16" r="6" fill="none" stroke="${O}" stroke-width="3.2"/><path d="M6 38 c0-8 5-12 11-12 s11 4 11 12" fill="none" stroke="${T}" stroke-width="3.2" stroke-linecap="round"/><path d="M27 26.5 c1.5-.4 3-.5 5-.5 c6 0 10 4 10 12" fill="none" stroke="${O}" stroke-width="3.2" stroke-linecap="round"/>`),
    book: S(`<path d="M24 13 C19 9 12 9 7 11 V37 C12 35 19 35 24 39 C29 35 36 35 41 37 V11 C36 9 29 9 24 13 Z" fill="none" stroke="${T}" stroke-width="3" stroke-linejoin="round"/><path d="M24 13 V39" stroke="${T}" stroke-width="3"/><path d="M12 18 H19 M12 24 H19 M29 18 H36" stroke="${O}" stroke-width="2.6" stroke-linecap="round"/>`),
    medal: S(`<path d="M17 6 L22 19 M31 6 L26 19" stroke="${O}" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="29" r="11" stroke="${T}" stroke-width="3"/><path d="M24 23.5 l1.7 3.5 3.8 .5 -2.8 2.6 .7 3.8 -3.4 -1.9 -3.4 1.9 .7 -3.8 -2.8 -2.6 3.8 -.5 Z" fill="${O}"/>`),
    rag: S(`<circle cx="13" cy="24" r="6.5" fill="#d64545"/><circle cx="24" cy="24" r="6.5" fill="var(--amber)"/><circle cx="35" cy="24" r="6.5" fill="var(--green)"/><path d="M8 36 H40" stroke="${T}" stroke-width="3" stroke-linecap="round"/>`),
    calendar: S(`<rect x="9" y="12" width="30" height="27" rx="3" stroke="${T}" stroke-width="3"/><path d="M9 20 H39" stroke="${T}" stroke-width="3"/><path d="M16 9 V15 M32 9 V15" stroke="${O}" stroke-width="3" stroke-linecap="round"/><rect x="15" y="25" width="5" height="5" rx="1" fill="${O}"/>`),
  };
})();
