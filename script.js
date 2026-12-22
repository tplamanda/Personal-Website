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

  /* Climbing holds for the fun fact cards, used in turn */
  var holds = [
    '<path d="M8 36C6 20 20 8 36 10s22 14 20 27-14 19-29 18S10 48 8 36Z" fill="#f0a48c"/>' +
      '<path d="M17 27c6-8 24-10 31 0-7 7-24 8-31 0Z" fill="#d7755c"/><circle cx="32" cy="43" r="5" fill="#fbf3e2"/><circle cx="32" cy="43" r="2.2" fill="#5a4632"/>',
    '<path d="M5 40C10 26 22 30 31 20s27-8 28 7-10 22-27 23S2 52 5 40Z" fill="#8faebd"/>' +
      '<path d="M22 33c8 0 14-12 28-9-4 9-18 15-28 9Z" fill="#628698"/><circle cx="19" cy="41" r="4.5" fill="#fbf3e2"/><circle cx="19" cy="41" r="2" fill="#5a4632"/>',
    '<path d="M32 7c10 0 14 12 21 22s6 26-10 27-31 3-33-10 3-17 9-25S23 7 32 7Z" fill="#b98a2e"/>' +
      '<path d="M22 24c4-9 15-11 20-2-6 4-14 5-20 2Z" fill="#8f6a1f"/><circle cx="33" cy="41" r="5" fill="#fbf3e2"/><circle cx="33" cy="41" r="2.2" fill="#5a4632"/>'
  ];

  S.funFacts.forEach(function (fact, i) {
    var item = el("li");
    var card = el("button", "fact");
    card.type = "button";
    card.setAttribute("aria-pressed", "false");
    var under = el("span", "under", fact);
    var cover = el("span", "cover");
    cover.insertAdjacentHTML("beforeend", '<svg width="72" height="72" viewBox="0 0 64 64" aria-hidden="true">' + holds[i % holds.length] + "</svg>");
    cover.appendChild(el("span", "", S.revealPrompt));
    var flap = el("span", "flap");
    flap.setAttribute("aria-hidden", "true");
    function set(open) {
      card.setAttribute("aria-pressed", String(open));
      under.setAttribute("aria-hidden", String(!open));
      cover.setAttribute("aria-hidden", String(open));
    }
    set(false);
    card.addEventListener("click", function () { set(card.getAttribute("aria-pressed") !== "true"); });
    card.appendChild(under);
    card.appendChild(cover);
    card.appendChild(flap);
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
