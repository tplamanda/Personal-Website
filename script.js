/* You do not need to edit this file. Edit content.js instead. */
(function () {
  var S = window.SITE;
  var $ = function (id) { return document.getElementById(id); };

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function link(text, href) {
    var a = el("a", "", text);
    a.href = href;
    if (/^https?:/i.test(href)) { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  }

  document.title = S.name + " | Portfolio";
  $("brand").textContent = S.name;
  $("hero-title").textContent = S.headline;
  $("hero-intro").textContent = S.intro;
  document.querySelector(".about-intro").textContent = S.intro;

  /* Email, GitHub and LinkedIn icons. A blank value in content.js hides the icon. */
  var links = { email: S.email && "mailto:" + S.email, github: S.github, linkedin: S.linkedin };
  Array.prototype.forEach.call(document.querySelectorAll("[data-link]"), function (a) {
    var href = links[a.getAttribute("data-link")];
    if (href) a.href = href; else a.hidden = true;
  });

  var locationList = $("location-list");
  [
    ["Currently", [S.location.current]],
    ["Origin", [S.location.origin]],
    ["Open to roles in", S.location.aimingFor],
    ["Visa", S.visa],
    ["Languages", S.languages],
    ["Hobbies", S.hobbies]
  ].forEach(function (item) {
    var values = (item[1] || []).filter(Boolean);
    if (!values.length) return;
    locationList.appendChild(el("dt", "", item[0]));
    var dd = el("dd");
    values.forEach(function (v) {
      if (typeof v === "string") { dd.appendChild(el("span", "", v)); return; }
      /* A group such as { name: "Collecting", items: [...] } */
      dd.appendChild(el("span", "", v.name));
      var list = el("ul");
      v.items.forEach(function (i) { list.appendChild(el("li", "", i)); });
      dd.appendChild(list);
    });
    locationList.appendChild(dd);
  });

  /* Hobby drawings for the fun fact cards */
  var icons = {
    /* Yarn ball with a crochet hook */
    yarn: '<ellipse cx="30" cy="58" rx="22" ry="4" fill="#e9dfca"/>' +
      '<path d="M40 24L54 10q4-4 7-1t-3 5" fill="none" stroke="#f2a23a" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="29" cy="35" r="22" fill="#b455b0"/>' +
      '<path d="M45 20A22 22 0 0 1 14 51Q42 49 45 20Z" fill="#8a3a8c"/>' +
      '<g fill="none" stroke="#df9bdc" stroke-width="2" stroke-linecap="round"><path d="M9 30Q24 34 37 16M8 37Q29 42 45 21M11 45Q31 47 49 30"/><path d="M15 21Q34 29 43 52M23 15Q43 24 49 43"/></g>' +
      '<ellipse cx="19" cy="24" rx="6" ry="3.5" transform="rotate(-38 19 24)" fill="#f3d3f1" opacity=".8"/>' +
      '<path d="M40 52q6 9 13 4t8 1" fill="none" stroke="#b455b0" stroke-width="3" stroke-linecap="round"/>',
    /* Coiled climbing rope and a carabiner */
    climbing: '<ellipse cx="32" cy="58" rx="24" ry="4" fill="#e9dfca"/>' +
      '<g transform="rotate(-32 30 40)" fill="none"><g stroke="#b72f3c" stroke-width="4"><ellipse cx="30" cy="43" rx="27" ry="11"/><ellipse cx="30" cy="42" rx="22" ry="7"/></g>' +
      '<g stroke="#ee5253" stroke-width="3"><ellipse cx="30" cy="40" rx="27" ry="11"/><ellipse cx="30" cy="39" rx="22" ry="7"/><ellipse cx="30" cy="39" rx="17" ry="3.5"/></g>' +
      '<path d="M26 27q-5 12 0 27M31 27q-5 12 0 27M36 27q-5 12 0 27" stroke="#ff8a80" stroke-width="3.5" stroke-linecap="round"/></g>' +
      '<g transform="rotate(28 49 18)" fill="none" stroke-linecap="round"><rect x="42" y="4" width="14" height="28" rx="7" stroke="#8d99a6" stroke-width="5"/><rect x="41" y="3" width="14" height="28" rx="7" stroke="#cdd6de" stroke-width="2.5"/><path d="M56 13v11" stroke="#2f80ed" stroke-width="6"/></g>',
    /* Open book beside a stack */
    books: '<ellipse cx="32" cy="55" rx="30" ry="5" fill="#e9dfca"/>' +
      '<path d="M2 32L18 27L23 32L36 25L42 46L26 55L21 50L7 53Z" fill="#2f80ed"/>' +
      '<path d="M4 29Q12 22 21 29L25 48Q16 43 8 49Z" fill="#fff"/><path d="M21 29Q27 20 35 22L40 43Q32 43 25 48Z" fill="#eee6d6"/>' +
      '<path d="M8 32l9-1M9.5 37l9-1M11 42l9-1M25 29l8-3M26 34l8-3M27.5 39l8-3" stroke="#a9b4c2" stroke-width="1.6" stroke-linecap="round"/>' +
      '<g transform="translate(40 0)"><path d="M0 44l12 4v8L0 52Z" fill="#177a55"/><path d="M12 48l11-6v8l-11 6Z" fill="#105c40"/><path d="M0 44l11-6 12 4-11 6Z" fill="#2ba676"/>' +
      '<path d="M2 35l12 4v7L2 42Z" fill="#d93f45"/><path d="M14 39l9-5v7l-9 5Z" fill="#ac2b33"/><path d="M2 35l9-5 12 4-9 5Z" fill="#f56a6a"/>' +
      '<path d="M1 26l12 4v7L1 33Z" fill="#e8951f"/><path d="M13 30l10-6v7l-10 6Z" fill="#b97210"/><path d="M1 26l10-6 12 4-10 6Z" fill="#ffbb45"/></g>'
  };

  S.funFacts.forEach(function (fact) {
    var item = el("li");
    var card = el("button", "fact");
    card.type = "button";
    card.setAttribute("aria-pressed", "false");
    if (icons[fact.icon]) card.insertAdjacentHTML("beforeend", '<svg width="96" height="96" viewBox="0 0 64 64" aria-hidden="true">' + icons[fact.icon] + "</svg>");
    var words = el("span", "", "Tap to reveal");
    card.appendChild(words);
    var art = card.querySelector("svg");
    card.addEventListener("click", function () {
      var open = card.getAttribute("aria-pressed") !== "true";
      card.setAttribute("aria-pressed", String(open));
      words.textContent = open ? fact.text : "Tap to reveal";
      if (art) art.toggleAttribute("hidden", open);
    });
    item.appendChild(card);
    $("fact-cards").appendChild(item);
  });

  S.projects.forEach(function (p) {
    var card = el("article", "card");
    if (p.image) {
      var img = el("img");
      img.src = p.image;
      img.alt = p.title + " screenshot";
      card.appendChild(img);
    }
    card.appendChild(el("h3", "", p.title));
    card.appendChild(el("p", "", p.description));
    if (p.tags && p.tags.length) {
      var tags = el("ul", "tags");
      p.tags.forEach(function (t) { tags.appendChild(el("li", "", t)); });
      card.appendChild(tags);
    }
    if (p.demo || p.code) {
      var row = el("div", "links");
      if (p.demo) row.appendChild(link("Live demo", p.demo));
      if (p.code) row.appendChild(link("Code", p.code));
      card.appendChild(row);
    }
    $("project-grid").appendChild(card);
  });

  /* Resume */
  var R = S.resume;
  $("resume-heading").textContent = R.heading;
  $("resume-summary").textContent = R.summary;
  R.experience.forEach(function (j) {
    var d = el("div", "job");
    var head = el("div");
    head.appendChild(el("strong", "", j.role));
    head.appendChild(document.createTextNode(", " + j.company));
    d.appendChild(head);
    if (j.period) d.appendChild(el("span", "period", j.period));
    if (j.note) d.appendChild(el("p", "", j.note));
    $("experience").appendChild(d);
  });
  R.education.forEach(function (e) { $("education").appendChild(el("li", "", e)); });
  R.skills.forEach(function (s) { $("skills").appendChild(el("li", "", s)); });
  $("request-heading").textContent = R.requestHeading;
  $("request-text").textContent = R.requestText;

  /* One sheet at a time, chosen by the address (for example #resume) */
  var pages = Array.prototype.slice.call(document.querySelectorAll(".page"));
  function show() {
    var id = location.hash.slice(1);
    if (!pages.some(function (p) { return p.id === id; })) id = "home";
    pages.forEach(function (p) { p.hidden = p.id !== id; });
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", show);
  show();

  /* Request resume form */
  var form = $("request-form"), status = $("form-status"), btn = $("form-btn");
  function say(msg, cls) { status.textContent = msg; status.className = "status " + (cls || ""); }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    if (!name) { say("Enter your name.", "err"); form.elements.name.focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { say("Enter a valid email address.", "err"); form.elements.email.focus(); return; }
    if (!S.formKey || S.formKey.indexOf("PASTE") === 0) { say("The request form is not set up yet.", "err"); return; }

    btn.disabled = true; btn.textContent = "Sending…"; say("");
    var data = {
      access_key: S.formKey,
      subject: "Resume request from your portfolio",
      from_name: name,
      name: name,
      email: email,
      company: form.elements.company.value.trim(),
      botcheck: ""
    };
    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(data)
    })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j.success) throw new Error(j.message || "failed");
        form.reset();
        say("Thanks. Your request has been sent.", "ok");
      })
      .catch(function () {
        say("Your request did not send. Email " + S.email + " directly.", "err");
      })
      .then(function () { btn.disabled = false; btn.textContent = "Request resume"; });
  });
})();
