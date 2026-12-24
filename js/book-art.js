/* Original book drawings for the project stickers. */
(function (App) {
  "use strict";

  const red = (cover, spine) => ({ cover, spine, tint: "#fbe3da" });
  /* Red covers are used in turn. Blue is for unfinished (WIP) projects. */
  const REDS = [red("#c23b3c", "#8c1014"), red("#a5252b", "#6f080c")];
  const BLUE = { cover: "#3f6397", spine: "#27406b", tint: "#e1ecf1" };

  /* Extra details so no two books are alike: none, a strap, a gold corner, an elastic band */
  const TRIMS = [
    () => "",
    (spine) =>
      `<path d="M176 138H216Q222 138 222 146V158Q222 166 216 166H176Q168 166 168 152T176 138Z" fill="${spine}"/><circle cx="182" cy="152" r="6" fill="#f5c542"/>`,
    () => '<path d="M170 8H198Q210 8 210 20V48Z" fill="#f5c542"/>',
    () => '<path d="M198 8H206V244H198Z" fill="#f5c542"/>',
  ];

  /* The two covers, drawn once more behind the book to make the die-cut sticker border */
  const OUTLINE =
    '<rect x="30" y="20" width="198" height="254" rx="14"/><rect x="14" y="8" width="196" height="236" rx="12"/>';

  App.bookColours = (project, index) =>
    /^\(WIP\)/.test(project.description) ? BLUE : REDS[index % REDS.length];

  App.bookArt = function ({ cover, spine }, index) {
    const trim = TRIMS[index % TRIMS.length];
    return `<svg viewBox="0 -4 242 290" aria-hidden="true">
      <g fill="#cdbb93" stroke="#cdbb93" stroke-width="19" stroke-linejoin="round">${OUTLINE}</g>
      <g fill="#fff" stroke="#fff" stroke-width="16" stroke-linejoin="round">${OUTLINE}</g>
      <rect x="30" y="20" width="198" height="254" rx="14" fill="${spine}"/>
      <rect x="34" y="22" width="186" height="242" rx="6" fill="#fbf0da"/>
      <path d="M40 248H216M40 255H216M212 30V250" stroke="#d6b98c" stroke-width="2" fill="none"/>
      <path d="M166 236V272L177 262L188 272V236Z" fill="#f5c542"/>
      <rect x="14" y="8" width="196" height="236" rx="12" fill="${cover}"/>
      <path d="M26 8H46V244H26Q14 244 14 232V20Q14 8 26 8Z" fill="${spine}"/>
      <path d="M14 42H46M14 52H46M14 200H46M14 210H46" stroke="#f5c542" stroke-width="3"/>
      ${trim(spine)}
      <rect x="62" y="30" width="132" height="92" rx="10" fill="#fbf3e2"/>
    </svg>`;
  };
})(window.App);
