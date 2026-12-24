/* Small helpers shared by the other scripts. This file must load first. */
window.App = window.App || {};

(function (App) {
  "use strict";

  App.byId = (id) => document.getElementById(id);

  App.element = function (tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  /* Outside links open in a new tab; links within the site do not. */
  App.link = function (text, href) {
    const anchor = App.element("a", "", text);
    anchor.href = href;
    if (/^https?:/i.test(href)) App.openInNewTab(anchor);
    return anchor;
  };

  App.openInNewTab = function (anchor) {
    anchor.target = "_blank";
    anchor.rel = "noopener";
  };

  App.prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
})(window.App);
