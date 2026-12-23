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

  /* Original book drawings for the projects */
  /* cover colour, spine and edge colour, backing under the sticker. Blue is for unfinished (WIP) projects. */
  var reds = [["#c23b3c", "#8c1014", "#fbe3da"], ["#a5252b", "#6f080c", "#fbe3da"]];
  var blue = ["#3f6397", "#27406b", "#e1ecf1"];
  /* Extra details so no two books are alike: a strap, a gold corner, an elastic band */
  var trims = [
    '',
    '<path d="M176 138H216Q222 138 222 146V158Q222 166 216 166H176Q168 166 168 152T176 138Z" fill="DARK"/><circle cx="182" cy="152" r="6" fill="#f5c542"/>',
    '<path d="M170 8H198Q210 8 210 20V48Z" fill="#f5c542"/>',
    '<path d="M198 8H206V244H198Z" fill="#f5c542"/>'
  ];
  function bookArt(colours, trim) {
    var cover = colours[0], dark = colours[1];
    /* Die-cut sticker border: the covers drawn first with a wide white edge and a fine line round it */
    var shape = '<rect x="30" y="20" width="198" height="254" rx="14"/><rect x="14" y="8" width="196" height="236" rx="12"/>';
    return '<svg viewBox="0 -4 242 290" aria-hidden="true">' +
      '<g fill="#cdbb93" stroke="#cdbb93" stroke-width="19" stroke-linejoin="round">' + shape + '</g>' +
      '<g fill="#fff" stroke="#fff" stroke-width="16" stroke-linejoin="round">' + shape + '</g>' +
      '<rect x="30" y="20" width="198" height="254" rx="14" fill="' + dark + '"/>' +
      '<rect x="34" y="22" width="186" height="242" rx="6" fill="#fbf0da"/>' +
      '<path d="M40 248H216M40 255H216M212 30V250" stroke="#d6b98c" stroke-width="2" fill="none"/>' +
      '<path d="M166 236V272L177 262L188 272V236Z" fill="#f5c542"/>' +
      '<rect x="14" y="8" width="196" height="236" rx="12" fill="' + cover + '"/>' +
      '<path d="M26 8H46V244H26Q14 244 14 232V20Q14 8 26 8Z" fill="' + dark + '"/>' +
      '<path d="M14 42H46M14 52H46M14 200H46M14 210H46" stroke="#f5c542" stroke-width="3"/>' +
      trim.replace("DARK", dark) +
      '<rect x="62" y="30" width="132" height="92" rx="10" fill="#fbf3e2"/>' +
      '</svg>';
  }

  S.projects.forEach(function (p, i) {
    var colours = /^\(WIP\)/.test(p.description) ? blue : reds[i % reds.length];
    var item = el("li", "book");
    var id = "book-" + i;
    ["cover", "spine", "tint"].forEach(function (n, k) { item.style.setProperty("--" + n, colours[k]); });

    var cover = el("button", "sticker");
    cover.type = "button";
    cover.setAttribute("aria-haspopup", "dialog");
    var front = el("span", "front");
    front.innerHTML = bookArt(colours, trims[i % trims.length]);
    front.appendChild(el("span", "label", p.title));
    front.appendChild(el("span", "prompt", S.revealPrompt));
    var flap = el("span", "flap");
    flap.setAttribute("aria-hidden", "true");
    cover.appendChild(front);
    cover.appendChild(flap);

    /* The pop-up book: title and first section on the left page, the rest on the right */
    var dialog = el("dialog", "open-book");
    dialog.id = id;
    dialog.setAttribute("aria-labelledby", id + "-title");
    var spread = el("div", "spread");
    var left = el("div", "page-left"), right = el("div", "page-right");
    var heading = el("h3", "", p.title);
    heading.id = id + "-title";
    heading.tabIndex = -1;
    heading.autofocus = true;
    left.appendChild(heading);
    if (p.image) {
      var img = el("img");
      img.src = p.image;
      img.alt = p.title + " screenshot";
      left.appendChild(img);
    }
    if (p.description) left.appendChild(el("p", "", p.description));
    (p.details || []).forEach(function (d, n) {
      var side = n === 0 ? left : right;
      side.appendChild(el("h4", "", d.label));
      side.appendChild(el("p", "", d.text));
    });
    if (p.tags && p.tags.length) {
      var tags = el("ul", "tags");
      p.tags.forEach(function (t) { tags.appendChild(el("li", "", t)); });
      right.appendChild(tags);
    }
    if (p.demo || p.code) {
      var row = el("div", "links");
      if (p.demo) {
        var demo = link(p.demoLabel || p.title, p.demo);
        /* A new tab keeps this page open behind the demo */
        demo.target = "_blank";
        demo.rel = "noopener";
        row.appendChild(demo);
      }
      if (p.code) row.appendChild(link("Code", p.code));
      right.appendChild(row);
    }
    var shut = el("button", "shut", S.closeBookPrompt);
    shut.type = "button";
    right.appendChild(shut);
    spread.appendChild(left);
    spread.appendChild(right);
    dialog.appendChild(spread);

    var stage = el("div", "stage");
    stage.appendChild(cover);
    item.appendChild(stage);
    item.appendChild(dialog);

    /* Peel first, then open the book. Closing it sticks the sticker back on. */
    var timer;
    function stickBack() {
      clearTimeout(timer);
      item.classList.remove("is-open");
    }
    cover.addEventListener("click", function () {
      item.classList.add("is-open");
      var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      timer = setTimeout(function () { dialog.showModal(); }, still ? 0 : 550);
    });
    function close() {
      stickBack();
      if (dialog.open) dialog.close();
    }
    shut.addEventListener("click", close);
    /* A tap outside the book closes it too */
    dialog.addEventListener("click", function (ev) { if (ev.target === dialog) close(); });
    dialog.addEventListener("close", function () {
      stickBack();
      if (!item.closest(".page").hidden) cover.focus({ preventScroll: true });
    });
    window.addEventListener("hashchange", close);
    $("book-list").appendChild(item);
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
