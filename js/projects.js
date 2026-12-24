/* Projects: book stickers that peel off and open as pop-up books. */
(function (App) {
  "use strict";

  /* How long the peel takes before the book opens, in milliseconds */
  const PEEL_TIME = 550;

  function createSticker(project, colours, index, prompt) {
    const sticker = App.element("button", "sticker");
    sticker.type = "button";
    sticker.setAttribute("aria-haspopup", "dialog");

    const front = App.element("span", "front");
    front.innerHTML = App.bookArt(colours, index);
    front.appendChild(App.element("span", "label", project.title));
    front.appendChild(App.element("span", "prompt", prompt));

    const flap = App.element("span", "flap");
    flap.setAttribute("aria-hidden", "true");

    sticker.append(front, flap);
    return sticker;
  }

  function createTags(tags) {
    const list = App.element("ul", "tags");
    tags.forEach((tag) => list.appendChild(App.element("li", "", tag)));
    return list;
  }

  function createLinks(project, codeLabel) {
    const row = App.element("div", "links");
    if (project.demo) {
      const demo = App.link(project.demoLabel || project.title, project.demo);
      /* A new tab keeps this page open behind the demo */
      App.openInNewTab(demo);
      row.appendChild(demo);
    }
    if (project.code) row.appendChild(App.link(codeLabel, project.code));
    return row;
  }

  /* The pop-up book: title and first section on the left page, the rest on the right */
  function createDialog(project, id, site) {
    const dialog = App.element("dialog", "open-book");
    dialog.id = id;
    dialog.setAttribute("aria-labelledby", `${id}-title`);

    const left = App.element("div", "page-left");
    const right = App.element("div", "page-right");

    const heading = App.element("h3", "", project.title);
    heading.id = `${id}-title`;
    heading.tabIndex = -1;
    heading.autofocus = true;
    left.appendChild(heading);

    if (project.image) {
      const image = App.element("img");
      image.src = project.image;
      image.alt = `${project.title} screenshot`;
      left.appendChild(image);
    }
    if (project.description) left.appendChild(App.element("p", "", project.description));

    (project.details || []).forEach((detail, i) => {
      const page = i === 0 ? left : right;
      page.append(App.element("h4", "", detail.label), App.element("p", "", detail.text));
    });

    if (project.tags && project.tags.length) right.appendChild(createTags(project.tags));
    if (project.demo || project.code) right.appendChild(createLinks(project, site.ui.codeLink));

    const closeButton = App.element("button", "shut", site.closeBookPrompt);
    closeButton.type = "button";
    right.appendChild(closeButton);

    const spread = App.element("div", "spread");
    spread.append(left, right);
    dialog.appendChild(spread);
    return { dialog, closeButton };
  }

  /* Peel first, then open the book. Closing it sticks the sticker back on. */
  function connect(item, sticker, dialog, closeButton) {
    let timer;

    function stickBack() {
      clearTimeout(timer);
      item.classList.remove("is-open");
    }

    function close() {
      stickBack();
      if (dialog.open) dialog.close();
    }

    sticker.addEventListener("click", () => {
      item.classList.add("is-open");
      timer = setTimeout(() => dialog.showModal(), App.prefersReducedMotion() ? 0 : PEEL_TIME);
    });
    closeButton.addEventListener("click", close);
    /* A tap outside the book closes it too */
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) close();
    });
    dialog.addEventListener("close", () => {
      stickBack();
      if (!item.closest(".page").hidden) sticker.focus({ preventScroll: true });
    });
    window.addEventListener("hashchange", close);
  }

  function createBook(project, index, site) {
    const colours = App.bookColours(project, index);
    const item = App.element("li", "book");
    Object.entries(colours).forEach(([name, value]) => item.style.setProperty(`--${name}`, value));

    const sticker = createSticker(project, colours, index, site.revealPrompt);
    const { dialog, closeButton } = createDialog(project, `book-${index}`, site);
    const stage = App.element("div", "stage");
    stage.appendChild(sticker);
    item.append(stage, dialog);

    connect(item, sticker, dialog, closeButton);
    return item;
  }

  App.initProjects = function (site) {
    const list = App.byId("book-list");
    site.projects.forEach((project, index) => list.appendChild(createBook(project, index, site)));
  };
})(window.App);
