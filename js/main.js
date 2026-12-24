/* Starts the site. Text and settings live in content.js. */
(function (App, site) {
  "use strict";

  App.initPageText(site);
  App.initDecorations(document.querySelector(".board"));
  App.initStickers(document.querySelector(".stickers"), site.ui.nav);
  App.initAbout(site);
  App.initFunFacts(site);
  App.initProjects(site);
  App.initResume(site);
  App.initRouter();
  App.initRequestForm(site);
})(window.App, window.SITE);
