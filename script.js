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

  /* Climbing hold shapes for the fun fact cards, used in turn.
     d is the outline on a 100 x 100 square; the rest are colours. */
  var holds = [
    { d: "M8 30C10 10 30 12 44 5s34-2 40 14 16 20 13 40-8 17-18 28-30 14-45 8S18 86 9 74 2 62 4 52 6 42 8 30Z", fill: "#f0a48c", dark: "#d7755c", tint: "#fbe3da" },
    { d: "M3 48C1 30 22 28 30 14S55 2 66 10s28 4 30 24-4 20 0 36-14 28-32 24-24 6-40 2S5 68 3 48Z", fill: "#8faebd", dark: "#628698", tint: "#e1ecf1" },
    { d: "M46 4C62 0 76 2 86 14s8 20 12 34-2 20-6 32-20 18-34 16-24 4-38-2S0 76 3 58s-2-22 5-36S28 8 46 4Z", fill: "#b98a2e", dark: "#8f6a1f", tint: "#f4e7c6" }
  ];

  S.funFacts.forEach(function (fact, i) {
    var item = el("li");
    var card = el("button", "fact");
    card.type = "button";
    card.setAttribute("aria-pressed", "false");
    var hold = holds[i % holds.length];
    /* The hold outline, and the same outline mirrored for the underside of the peeled corner */
    function mask(transform) {
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><path transform="' + transform + '" d="' + hold.d + '"/></svg>';
      return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
    }
    card.style.setProperty("--shape", mask(""));
    card.style.setProperty("--mirror", mask("matrix(0 -1 -1 0 100 100)"));
    ["fill", "dark", "tint"].forEach(function (c) { card.style.setProperty("--" + c, hold[c]); });
    var under = el("span", "under", fact);
    var cover = el("span", "cover");
    cover.appendChild(el("span", "lip"));
    cover.appendChild(el("span", "bolt"));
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
    var shape = el("span", "shape");
    shape.appendChild(under);
    shape.appendChild(cover);
    shape.appendChild(flap);
    card.appendChild(shape);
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
  $("resume-next").textContent = R.nextStep || "";
  $("resume-next").hidden = !R.nextStep;
  R.experience.forEach(function (j) {
    var d = el("div", "job");
    var head = el("div");
    head.appendChild(el("strong", "", j.role));
    head.appendChild(document.createTextNode(", " + j.company));
    d.appendChild(head);
    if (j.period) d.appendChild(el("span", "period", j.period));
    var notes = el("ul", "plain");
    (j.notes || []).forEach(function (n) { notes.appendChild(el("li", "", n)); });
    d.appendChild(notes);
    $("experience").appendChild(d);
  });
  ["experience", "education", "software"].forEach(function (k) { $(k + "-heading").textContent = R[k + "Heading"]; });
  R.education.forEach(function (e) {
    var li = el("li");
    li.appendChild(el("strong", "", e.school));
    li.appendChild(el("span", "", e.course));
    $("education").appendChild(li);
  });
  R.software.forEach(function (s) { $("software").appendChild(el("li", "", s)); });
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

  /* Stickers peel up at the lower right corner on hover, focus or press */
  var NS = "http://www.w3.org/2000/svg";
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  Array.prototype.forEach.call(document.querySelectorAll(".stk"), function (a, i) {
    var svg = a.querySelector(".die"), art = svg.querySelector(".art");
    var fold = +svg.getAttribute("data-fold");
    function make(tag, attrs, parent) {
      var e = document.createElementNS(NS, tag);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      parent.appendChild(e);
      return e;
    }
    /* Everything above and left of the fold line stays stuck down */
    var clip = make("clipPath", { id: "keep-" + i, clipPathUnits: "userSpaceOnUse" }, svg);
    var keep = make("polygon", {}, clip);
    var stuck = make("g", { "clip-path": "url(#keep-" + i + ")" }, svg);
    stuck.appendChild(art);
    /* The flap is the same shape mirrored over the fold, showing its backing */
    var flap = make("g", { "clip-path": "url(#keep-" + i + ")" }, svg);
    var back = make("use", { href: "#die-" + i }, make("g", { filter: "url(#backing)" }, flap));

    var depth = 0, frame;
    function draw() {
      var c = depth ? fold + 24 - depth : 900;
      keep.setAttribute("points", "-60,-60 " + (c + 60) + ",-60 -60," + (c + 60));
      back.setAttribute("transform", "matrix(0 -1 -1 0 " + c + " " + c + ")");
      flap.style.display = depth ? "" : "none";
    }
    function peel(to) {
      cancelAnimationFrame(frame);
      if (still) { depth = to; draw(); return; }
      (function step() {
        depth += (to - depth) * 0.22;
        if (Math.abs(to - depth) < 0.6) depth = to;
        draw();
        if (depth !== to) frame = requestAnimationFrame(step);
      })();
    }
    ["pointerenter", "focus", "pointerdown"].forEach(function (t) { a.addEventListener(t, function () { peel(56); }); });
    ["pointerleave", "blur", "pointercancel", "click"].forEach(function (t) { a.addEventListener(t, function () { peel(0); }); });
    draw();
  });
})();
