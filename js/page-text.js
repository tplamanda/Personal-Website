/* Puts the wording from content.js into the page and fills in the contact icons. */
(function (App) {
  "use strict";

  /* Every element marked data-text="some.path" gets that value from content.js */
  function applyText(site) {
    document.querySelectorAll("[data-text]").forEach((node) => {
      const value = node.dataset.text.split(".").reduce((object, key) => object && object[key], site);
      node.textContent = value || "";
    });
  }

  /* A blank value in content.js hides the icon */
  function applyContactLinks(site) {
    const links = {
      email: site.email && `mailto:${site.email}`,
      github: site.github,
      linkedin: site.linkedin,
    };
    document.querySelectorAll("[data-link]").forEach((anchor) => {
      const href = links[anchor.dataset.link];
      if (href) anchor.href = href;
      else anchor.hidden = true;
    });
  }

  App.initPageText = function (site) {
    document.title = `${site.name} | ${site.ui.titleSuffix}`;
    applyText(site);
    applyContactLinks(site);
  };
})(window.App);
