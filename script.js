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
    ["Visa", [S.visa]],
    ["Languages", S.languages],
    ["Hobbies", S.hobbies]
  ].forEach(function (item) {
    var values = (item[1] || []).filter(Boolean);
    if (!values.length) return;
    locationList.appendChild(el("dt", "", item[0]));
    var dd = el("dd");
    values.forEach(function (v) { dd.appendChild(el("span", "", v)); });
    locationList.appendChild(dd);
  });

  /* Hobby drawings for the fun fact cards */
  var icons = {
    yarn: '<path d="M44 46Q58 52 52 58T62 58" fill="none" stroke="#a8509c" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="30" cy="32" r="22" fill="#a8509c"/>' +
      '<g fill="none" stroke="#fbf3e2" stroke-width="2.5" stroke-linecap="round"><path d="M12 24Q30 24 44 49"/><path d="M19 15Q40 20 51 38"/><path d="M9 34Q22 37 31 53"/><path d="M15 47Q21 27 45 15"/></g>',
    climbing: '<path d="M8 17Q17 4 29 10Q38 17 29 27Q17 34 9 28Q4 23 8 17Z" fill="#d7463c"/>' +
      '<path d="M40 27Q52 18 59 30Q62 43 51 46Q38 45 36 37Q35 31 40 27Z" fill="#35527f"/>' +
      '<path d="M10 49Q16 39 27 45Q37 54 27 59Q11 63 10 49Z" fill="#b98a2e"/>' +
      '<g fill="#fbf3e2"><circle cx="19" cy="18" r="3.5"/><circle cx="49" cy="33" r="3.5"/><circle cx="21" cy="52" r="3.5"/></g>',
    books: '<rect x="12" y="44" width="44" height="12" rx="2" fill="#1f6248"/>' +
      '<rect x="7" y="31" width="44" height="12" rx="2" fill="#d7463c"/>' +
      '<rect x="14" y="18" width="40" height="12" rx="2" fill="#35527f"/>' +
      '<g stroke="#fbf3e2" stroke-width="2.5"><path d="M19 44v12M14 31v12M46 18v12"/></g>'
  };

  S.funFacts.forEach(function (fact) {
    var item = el("li");
    var card = el("button", "fact");
    card.type = "button";
    card.setAttribute("aria-pressed", "false");
    if (icons[fact.icon]) card.insertAdjacentHTML("beforeend", '<svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">' + icons[fact.icon] + "</svg>");
    var words = el("span", "", "Tap to reveal");
    card.appendChild(words);
    card.addEventListener("click", function () {
      var open = card.getAttribute("aria-pressed") !== "true";
      card.setAttribute("aria-pressed", String(open));
      words.textContent = open ? fact.text : "Tap to reveal";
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
