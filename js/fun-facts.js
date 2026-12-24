/* Fun facts: each one hides under a climbing hold that peels off. */
(function (App) {
  "use strict";

  /* Hold shapes, used in turn. outline is drawn on a 100 x 100 square. */
  const HOLDS = [
    {
      outline:
        "M8 30C10 10 30 12 44 5s34-2 40 14 16 20 13 40-8 17-18 28-30 14-45 8S18 86 9 74 2 62 4 52 6 42 8 30Z",
      fill: "#f0a48c",
      dark: "#d7755c",
      tint: "#fbe3da",
    },
    {
      outline: "M3 48C1 30 22 28 30 14S55 2 66 10s28 4 30 24-4 20 0 36-14 28-32 24-24 6-40 2S5 68 3 48Z",
      fill: "#8faebd",
      dark: "#628698",
      tint: "#e1ecf1",
    },
    {
      outline:
        "M46 4C62 0 76 2 86 14s8 20 12 34-2 20-6 32-20 18-34 16-24 4-38-2S0 76 3 58s-2-22 5-36S28 8 46 4Z",
      fill: "#b98a2e",
      dark: "#8f6a1f",
      tint: "#f4e7c6",
    },
  ];
  /* Mirrors the outline for the underside of the peeled corner */
  const MIRROR = "matrix(0 -1 -1 0 100 100)";

  function maskImage(outline, transform) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><path transform="${transform}" d="${outline}"/></svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }

  function createCard(fact, hold, prompt) {
    const card = App.element("button", "fact");
    card.type = "button";
    card.style.setProperty("--shape", maskImage(hold.outline, ""));
    card.style.setProperty("--mirror", maskImage(hold.outline, MIRROR));
    ["fill", "dark", "tint"].forEach((name) => card.style.setProperty(`--${name}`, hold[name]));

    const under = App.element("span", "under", fact);
    const cover = App.element("span", "cover");
    cover.appendChild(App.element("span", "lip"));
    cover.appendChild(App.element("span", "bolt"));
    cover.appendChild(App.element("span", "", prompt));
    const flap = App.element("span", "flap");
    flap.setAttribute("aria-hidden", "true");

    const shape = App.element("span", "shape");
    shape.append(under, cover, flap);
    card.appendChild(shape);

    function setOpen(open) {
      card.setAttribute("aria-pressed", String(open));
      under.setAttribute("aria-hidden", String(!open));
      cover.setAttribute("aria-hidden", String(open));
    }
    setOpen(false);
    card.addEventListener("click", () => setOpen(card.getAttribute("aria-pressed") !== "true"));
    return card;
  }

  App.initFunFacts = function (site) {
    const list = App.byId("fact-cards");
    site.funFacts.forEach((fact, index) => {
      const item = App.element("li");
      item.appendChild(createCard(fact, HOLDS[index % HOLDS.length], site.revealPrompt));
      list.appendChild(item);
    });
  };
})(window.App);
