/* Cat heads, flowers and leaves scattered behind the stickers on the main page. */
(function (App) {
  "use strict";

  /* x and y are percentages of the sheet, size is in pixels, turn is in degrees. */
  const CATS = [
    { x: 3, y: 26, size: 40, turn: -8, colour: "#f0a48c" },
    { x: 89, y: 31, size: 38, turn: 10, colour: "#b98a2e" },
    { x: 47, y: 44, size: 36, turn: 0, colour: "#f0a48c" },
    { x: 2, y: 61, size: 38, turn: 8, colour: "#b98a2e" },
    { x: 91, y: 66, size: 42, turn: -6, colour: "#f0a48c" },
    { x: 17, y: 86, size: 44, turn: -10, colour: "#b98a2e" },
    { x: 76, y: 88, size: 38, turn: 8, colour: "#f0a48c" },
  ];

  const FLOWERS = [
    { x: 5, y: 14, size: 26, turn: 0, colour: "#f0a48c", centre: "#b98a2e" },
    { x: 89, y: 13, size: 30, turn: 20, colour: "#8faebd", centre: "#b98a2e" },
    { x: 45, y: 29, size: 24, turn: 0, colour: "#b98a2e", centre: "#fbf3e2" },
    { x: 92, y: 48, size: 28, turn: 0, colour: "#f0a48c", centre: "#b98a2e" },
    { x: 3, y: 44, size: 22, turn: 15, colour: "#8faebd", centre: "#b98a2e" },
    { x: 46, y: 66, size: 28, turn: 30, colour: "#f0a48c", centre: "#b98a2e" },
    { x: 9, y: 78, size: 30, turn: 0, colour: "#8faebd", centre: "#b98a2e" },
    { x: 83, y: 78, size: 26, turn: 10, colour: "#b98a2e", centre: "#fbf3e2" },
    { x: 29, y: 93, size: 22, turn: 0, colour: "#f0a48c", centre: "#b98a2e" },
    { x: 66, y: 94, size: 26, turn: 20, colour: "#8faebd", centre: "#b98a2e" },
  ];

  const LEAVES = [
    { x: 1, y: 19, size: 44, turn: -35, colour: "#1f6248" },
    { x: 90, y: 21, size: 46, turn: 35, colour: "#9db08c" },
    { x: 46, y: 36, size: 40, turn: 25, colour: "#9db08c" },
    { x: 1, y: 52, size: 48, turn: -20, colour: "#1f6248" },
    { x: 91, y: 57, size: 44, turn: 25, colour: "#1f6248" },
    { x: 45, y: 57, size: 38, turn: -30, colour: "#1f6248" },
    { x: 4, y: 89, size: 58, turn: -45, colour: "#9db08c" },
    { x: 89, y: 88, size: 56, turn: 45, colour: "#1f6248" },
    { x: 24, y: 79, size: 42, turn: -25, colour: "#1f6248" },
    { x: 70, y: 79, size: 42, turn: 30, colour: "#9db08c" },
  ];

  const LEAF = "M0 0Q12 -12 27 0Q12 12 0 0Z";
  /* [x, y, turn] for each leaf along the stem */
  const LEAF_POSITIONS = [
    [31, 46, -150],
    [30, 36, -30],
    [31, 24, -140],
    [34, 11, -48],
    [34, 11, -122],
  ];

  function catHead({ colour }) {
    return `<g fill="${colour}">
      <path d="M9 34L6 9Q6 5 10 7L28 21Z"/>
      <path d="M55 34L58 9Q58 5 54 7L36 21Z"/>
      <ellipse cx="32" cy="39" rx="26" ry="20"/>
    </g>`;
  }

  function flower({ colour, centre }) {
    const petals = [0, 72, 144, 216, 288]
      .map(
        (turn) =>
          `<ellipse cx="32" cy="17" rx="11" ry="15" fill="${colour}" transform="rotate(${turn} 32 32)"/>`,
      )
      .join("");
    return `${petals}<circle cx="32" cy="32" r="9" fill="${centre}"/>`;
  }

  function leafSprig({ colour }) {
    const leaves = LEAF_POSITIONS.map(
      ([x, y, turn]) =>
        `<path d="${LEAF}" fill="${colour}" transform="translate(${x} ${y}) rotate(${turn})"/>`,
    ).join("");
    return `<g transform="translate(7 14) scale(.78)">
      <path d="M32 62Q28 38 34 10" fill="none" stroke="${colour}" stroke-width="3.5" stroke-linecap="round"/>
      ${leaves}
    </g>`;
  }

  /* The left position is capped so a decoration never leaves the sheet on narrow screens. */
  function place(draw, { x, y, size, turn, ...colours }) {
    const style = `position:absolute;left:min(${x}%, calc(100% - ${size + 8}px));top:${y}%;transform:rotate(${turn}deg)`;
    return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 64 64" style="${style}">${draw(colours)}</svg>`;
  }

  App.initDecorations = function (board) {
    const markup = [
      ...CATS.map((item) => place(catHead, item)),
      ...FLOWERS.map((item) => place(flower, item)),
      ...LEAVES.map((item) => place(leafSprig, item)),
    ].join("");
    board.insertAdjacentHTML("afterbegin", markup);
  };
})(window.App);
