/* Builds the main page stickers and peels them at the lower right corner
   on hover, focus or press. */
(function (App) {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const PEEL_DEPTH = 56;
  /* Share of the remaining distance covered on each animation frame */
  const PEEL_EASING = 0.22;

  function svgElement(tag, attributes, parent) {
    const node = document.createElementNS(SVG_NS, tag);
    Object.entries(attributes).forEach(([name, value]) => node.setAttribute(name, value));
    parent.appendChild(node);
    return node;
  }

  function createSticker(sticker, index, label) {
    const anchor = App.element("a", "stk");
    anchor.href = `#${sticker.page}`;
    anchor.style.transform = `rotate(${sticker.tilt}deg)`;
    anchor.innerHTML = `<svg class="die" width="248" height="208" viewBox="-14 -14 248 208" aria-hidden="true">
      ${sticker.cutLine}
      <g class="art" id="die-${index}" filter="url(#diecut)">${sticker.art}</g>
    </svg>`;
    anchor.appendChild(App.element("span", "cap", label));
    return anchor;
  }

  function addPeel(anchor, index, fold) {
    const svg = anchor.querySelector(".die");
    const art = svg.querySelector(".art");

    /* Everything above and left of the fold line stays stuck down */
    const clipId = `keep-${index}`;
    const clip = svgElement("clipPath", { id: clipId, clipPathUnits: "userSpaceOnUse" }, svg);
    const keep = svgElement("polygon", {}, clip);
    svgElement("g", { "clip-path": `url(#${clipId})` }, svg).appendChild(art);

    /* The flap is the same shape mirrored over the fold, showing its backing */
    const flap = svgElement("g", { "clip-path": `url(#${clipId})` }, svg);
    const backing = svgElement("g", { filter: "url(#backing)" }, flap);
    const mirrored = svgElement("use", { href: `#die-${index}` }, backing);

    let depth = 0;
    let frame;

    function draw() {
      const crease = depth ? fold + 24 - depth : 900;
      keep.setAttribute("points", `-60,-60 ${crease + 60},-60 -60,${crease + 60}`);
      mirrored.setAttribute("transform", `matrix(0 -1 -1 0 ${crease} ${crease})`);
      flap.style.display = depth ? "" : "none";
    }

    function peelTo(target) {
      cancelAnimationFrame(frame);
      if (App.prefersReducedMotion()) {
        depth = target;
        draw();
        return;
      }
      (function step() {
        depth += (target - depth) * PEEL_EASING;
        if (Math.abs(target - depth) < 0.6) depth = target;
        draw();
        if (depth !== target) frame = requestAnimationFrame(step);
      })();
    }

    ["pointerenter", "focus", "pointerdown"].forEach((type) =>
      anchor.addEventListener(type, () => peelTo(PEEL_DEPTH)),
    );
    ["pointerleave", "blur", "pointercancel", "click"].forEach((type) =>
      anchor.addEventListener(type, () => peelTo(0)),
    );
    draw();
  }

  App.initStickers = function (container, labels) {
    App.STICKERS.forEach((sticker, index) => {
      const anchor = createSticker(sticker, index, labels[sticker.page]);
      container.appendChild(anchor);
      addPeel(anchor, index, sticker.fold);
    });
  };
})(window.App);
