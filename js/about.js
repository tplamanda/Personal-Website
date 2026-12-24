/* The list of details on the About Me sheet. */
(function (App) {
  "use strict";

  /* A value is either a line of text or a group such as { name: "Collecting", items: [...] } */
  function appendValue(container, value) {
    if (typeof value === "string") {
      container.appendChild(App.element("span", "", value));
      return;
    }
    container.appendChild(App.element("span", "", value.name));
    const list = App.element("ul");
    value.items.forEach((item) => list.appendChild(App.element("li", "", item)));
    container.appendChild(list);
  }

  App.initAbout = function (site) {
    const labels = site.ui.about;
    const list = App.byId("location-list");
    const rows = [
      [labels.current, [site.location.current]],
      [labels.origin, [site.location.origin]],
      [labels.aimingFor, site.location.aimingFor],
      [labels.visa, site.visa],
      [labels.languages, site.languages],
      [labels.hobbies, site.hobbies],
    ];

    rows.forEach(([label, entries]) => {
      const values = (entries || []).filter(Boolean);
      if (!values.length) return;
      list.appendChild(App.element("dt", "", label));
      const description = App.element("dd");
      values.forEach((value) => appendValue(description, value));
      list.appendChild(description);
    });
  };
})(window.App);
