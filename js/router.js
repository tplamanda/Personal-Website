/* One sheet at a time, chosen by the address (for example #resume). */
(function (App) {
  "use strict";

  App.initRouter = function () {
    const pages = Array.from(document.querySelectorAll(".page"));

    function showCurrentPage() {
      const requested = location.hash.slice(1);
      const id = pages.some((page) => page.id === requested) ? requested : "home";
      pages.forEach((page) => {
        page.hidden = page.id !== id;
      });
      window.scrollTo(0, 0);
    }

    window.addEventListener("hashchange", showCurrentPage);
    showCurrentPage();
  };
})(window.App);
