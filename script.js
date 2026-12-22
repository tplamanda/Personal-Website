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
    yarn: '<path d="M38 52Q44 61 52 56T62 59" fill="none" stroke="#a8509c" stroke-width="2.5" stroke-linecap="round"/>' +
      '<path d="M37 27L56 7q4-3 6 0t-3 4" fill="none" stroke="#b98a2e" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="28" cy="36" r="21" fill="#a8509c"/>' +
      '<g fill="none" stroke="#fbf3e2" stroke-width="1.8" stroke-linecap="round"><path d="M10 27Q23 30 33 17M9 34Q27 37 41 21M11 42Q29 44 46 27"/><path d="M19 52Q21 42 30 36M26 55Q28 46 38 39M34 55Q37 49 45 45"/></g>',
    climbing: '<g fill="none" stroke-linecap="round"><g stroke="#35527f" stroke-width="3.5"><ellipse cx="22" cy="34" rx="15" ry="26"/><ellipse cx="22" cy="34" rx="9.5" ry="21"/><ellipse cx="22" cy="34" rx="4" ry="16"/><path d="M27 17Q42 23 36 44T43 60"/></g>' +
      '<path d="M7 24l30 3M7 30l30 3M7 36l30 3" stroke="#f0a48c" stroke-width="4.5"/>' +
      '<path d="M47 9q11-6 14 4l-4 25q-4 9-10 3t-4-22q1-7 4-10z" stroke="#b98a2e" stroke-width="4" stroke-linejoin="round"/><path d="M57 37l3-20" stroke="#b98a2e" stroke-width="2"/></g>',
    books: '<path d="M3 24Q13 19 22 25Q31 19 41 24V52Q31 48 22 54Q13 48 3 52Z" fill="#fff" stroke="#35527f" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M22 25V54M8 31l9 2M8 38l9 2M27 33l9-2M27 40l9-2" fill="none" stroke="#35527f" stroke-width="2" stroke-linecap="round"/>' +
      '<rect x="44" y="44" width="18" height="9" rx="1.5" fill="#1f6248"/><rect x="45" y="34" width="16" height="9" rx="1.5" fill="#d7463c"/><rect x="43" y="24" width="17" height="9" rx="1.5" fill="#b98a2e"/>'
  };

  S.funFacts.forEach(function (fact) {
    var item = el("li");
    var card = el("button", "fact");
    card.type = "button";
    card.setAttribute("aria-pressed", "false");
    if (icons[fact.icon]) card.insertAdjacentHTML("beforeend", '<svg width="88" height="88" viewBox="0 0 64 64" aria-hidden="true">' + icons[fact.icon] + "</svg>");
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
