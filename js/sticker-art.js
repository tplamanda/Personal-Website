/* The five picture stickers on the main page. All artwork is original.
   fold:    where the corner creases when the sticker peels
   cutLine: the dashed kiss-cut line round the picture */
(function (App) {
  "use strict";

  const LEAF = "M0 0 Q14 -13 32 0 Q14 13 0 0Z";

  function range(start, end, step) {
    return Array.from({ length: Math.floor((end - start) / step) + 1 }, (_, i) => start + i * step);
  }

  /* A stamp with a wavy edge: a rectangle with circles along its four sides */
  function scallopedStamp(top, height, colour) {
    const bottom = top + height;
    const circle = (x, y) => `<circle cx="${x}" cy="${y}" r="10" fill="${colour}"/>`;
    const acrossTopAndBottom = range(20, 200, 20).map((x) => circle(x, top) + circle(x, bottom));
    const downBothSides = range(top, bottom, 20).map((y) => circle(20, y) + circle(200, y));
    return `<rect x="20" y="${top}" width="180" height="${height}" fill="${colour}"/>
      ${acrossTopAndBottom.join("")}${downBothSides.join("")}`;
  }

  /* A ring of petals around (cx, cy) */
  function petals({ count, cx, cy, y, rx, ry, colour }) {
    return Array.from({ length: count }, (_, i) => {
      const turn = Math.floor((i * 360) / count);
      return `<ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="${ry}" fill="${colour}" transform="rotate(${turn} ${cx} ${cy})"/>`;
    }).join("");
  }

  App.STICKERS = [
    {
      page: "about",
      tilt: -5,
      fold: 336,
      cutLine: '<rect x="-2" y="-2" width="224" height="184" rx="18" class="kiss"/>',
      art: `${scallopedStamp(20, 140, "#b98a2e")}
        <rect x="34" y="34" width="152" height="112" rx="6" fill="#fbf3e2"/>
        <g transform="translate(46 32) scale(0.92)">
          ${petals({ count: 5, cx: 70, cy: 64, y: 36, rx: 17, ry: 30, colour: "#a8509c" })}
          <path d="M70 58 C96 66 98 98 70 100 C42 98 44 66 70 58Z" fill="#6f2470"/>
          <circle cx="70" cy="64" r="10" fill="#f2a23a"/>
        </g>
        <path d="${LEAF}" fill="#1f6248" transform="translate(48 132) rotate(-35)"/>
        <path d="${LEAF}" fill="#1f6248" transform="translate(172 132) rotate(215)"/>`,
    },
    {
      page: "projects",
      tilt: 3,
      fold: 290,
      cutLine: '<circle cx="110" cy="90" r="100" class="kiss"/>',
      art: `${petals({ count: 14, cx: 110, cy: 90, y: 46, rx: 18, ry: 44, colour: "#8faebd" })}
        <circle cx="110" cy="90" r="66" fill="#fbf3e2"/>
        <g transform="translate(46 38) scale(0.8)">
          <circle cx="112" cy="36" r="26" fill="#d7463c"/>
          <path d="M8 114 L62 34 Q76 24 90 34 L152 114 Z" fill="#35527f"/>
          <path d="M45 59 L62 34 Q76 24 90 34 L108 58 L96 52 L86 66 L75 52 L62 66 L56 54 Z" fill="#fff"/>
        </g>`,
    },
    {
      page: "resume",
      tilt: -3,
      fold: 320,
      cutLine: '<rect x="2" y="12" width="216" height="158" rx="24" class="kiss"/>',
      art: `<rect x="14" y="24" width="192" height="134" rx="16" fill="#1f6248"/>
        <g transform="translate(50 42) scale(1)">
          <rect x="40" y="6" width="40" height="24" rx="6" fill="none" stroke="#5a4632" stroke-width="8"/>
          <rect x="8" y="24" width="104" height="66" rx="10" fill="#b07d4f"/>
          <rect x="8" y="48" width="104" height="8" fill="#5a4632"/>
          <rect x="50" y="42" width="20" height="20" rx="3" fill="#f5c542"/>
        </g>`,
    },
    {
      page: "request",
      tilt: 4,
      fold: 336,
      cutLine: '<rect x="-2" y="6" width="224" height="168" rx="18" class="kiss"/>',
      art: `${scallopedStamp(28, 124, "#f0a48c")}
        <rect x="32" y="40" width="156" height="100" rx="8" fill="#fbf3e2"/>
        <g transform="translate(50 39) scale(1)">
          <rect x="8" y="16" width="104" height="70" rx="8" fill="#8fb3d9"/>
          <path d="M10 20 L60 58 L110 20" fill="none" stroke="#27406b" stroke-width="7"/>
          <circle cx="60" cy="60" r="11" fill="#d7463c"/>
        </g>`,
    },
    {
      page: "fun-facts",
      tilt: -4,
      fold: 284,
      cutLine: '<circle cx="110" cy="90" r="96" class="kiss"/>',
      art: `<circle cx="110" cy="90" r="84" fill="#f0a48c"/>
        <circle cx="110" cy="90" r="80" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="9 9"/>
        <circle cx="110" cy="90" r="68" fill="#fbf3e2"/>
        <g transform="translate(49 36) scale(0.82)">
          <path d="M30 118 L34 76 Q22 70 24 52 L40 54 Q50 48 72 54 L90 50 Q92 20 112 12 L116 24 Q132 28 134 50 L120 56 L112 48 Q112 68 108 80 L112 118 L96 118 L90 88 Q70 94 56 86 L48 118 Z" fill="#c8362d"/>
          <path d="M58 56 Q72 78 94 56 Z" fill="#f5c542"/>
          <path d="M62 58 Q73 70 88 58" fill="none" stroke="#2c6aa0" stroke-width="5"/>
          <path d="M92 46 Q96 24 110 17" fill="none" stroke="#fff" stroke-width="5"/>
          <circle cx="118" cy="35" r="3.5" fill="#25231f"/>
        </g>`,
    },
  ];
})(window.App);
