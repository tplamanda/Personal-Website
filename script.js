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

  /* Climbing holds for the fun fact cards, used in turn. d is the outline on a
     100 x 100 square. facets are the rock's flat faces, grip is where fingers go. */
  var holds = [
    /* Jug: a chunky rock with one deep scoop */
    { d: "M6 30Q6 22 14 18L32 7Q39 3 48 4L73 8Q82 9 86 16L96 38Q99 45 96 53L92 77Q90 87 81 90L54 98Q45 100 37 96L13 86Q5 82 4 73L2 47Q2 39 6 30Z",
      fill: "#f0a48c", dark: "#c9654d", tint: "#fbe3da", height: 284, top: 108,
      facets: ["M2 46L14 18 40 4 30 22 12 48Z", "M96 38L99 56 90 88 74 70 84 46Z", "M13 86L34 78 66 84 54 98 37 96Z"],
      grip: "M20 24Q34 11 55 14T81 25Q72 36 50 35T20 24Z" },
    /* Crimp: a wide, flat ledge with a thin edge */
    { d: "M2 36Q3 28 11 25L27 21 38 9Q43 4 52 6L63 13 87 16Q96 19 98 29L96 46 99 66Q99 74 92 79L82 92Q76 97 67 95L40 88 19 95Q10 96 8 88L5 68 1 57Z",
      fill: "#8faebd", dark: "#53788b", tint: "#e1ecf1", height: 244, top: 88,
      facets: ["M2 36L27 21 38 9 40 24 8 50Z", "M98 29L96 46 99 68 82 92 80 62 88 38Z", "M19 95L30 78 52 80 40 88Z"],
      grip: "M13 29L44 24 62 28 86 24 89 31 63 37 43 33 17 38Z" },
    /* Pocket: a rounded boulder with two finger holes */
    { d: "M37 3Q46 0 56 3L79 12Q88 16 90 26L97 60Q100 71 95 80L87 90Q81 97 71 97L31 99Q21 99 15 93L5 81Q1 74 3 65L11 27Q13 18 22 13Z",
      fill: "#b98a2e", dark: "#80601b", tint: "#f4e7c6", height: 296, top: 112,
      facets: ["M3 65L22 13 45 1 33 20 16 50Z", "M90 26L99 70 87 90 76 66 82 40Z", "M15 93L34 80 70 84 71 97 31 99Z"],
      grip: "M26 25a11 8.500 -8 1 0 22 0a11 8.500 -8 1 0 -22 0ZM54 23a10 8 10 1 0 20 0a10 8 10 1 0 -20 0Z" }
  ];

  function svgUrl(body) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none">' + body + "</svg>";
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
  }
  /* Scattered grains, the same on every visit */
  function grain(seed, count, opacity) {
    var out = "";
    function next() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    for (var n = 0; n < count; n++) {
      out += '<circle cx="' + (next() * 100).toFixed(1) + '" cy="' + (next() * 100).toFixed(1) + '" r="' + (0.3 + next() * 0.7).toFixed(2) +
        '" fill="' + (n % 2 ? "#fff" : "#3b2a1c") + '" opacity="' + opacity + '"/>';
    }
    return out;
  }
  /* The rock surface: faces, grains, chalk marks and the grip */
  function rock(hold, seed) {
    var faces = hold.facets.map(function (f, n) {
      return '<path d="' + f + '" fill="' + (n ? "#3b2a1c" : "#fff") + '" opacity="' + (n ? 0.13 : 0.24) + '"/>';
    }).join("");
    var chalk = '<g fill="#fff" opacity=".4"><ellipse cx="24" cy="38" rx="7" ry="2.5" transform="rotate(-25 24 38)"/><ellipse cx="76" cy="40" rx="5" ry="2" transform="rotate(30 76 40)"/>' +
      '<circle cx="30" cy="43" r="1.6"/><circle cx="19" cy="45" r="1"/><circle cx="72" cy="46" r="1.3"/></g>';
    var grip = '<path d="' + hold.grip + '" fill="' + hold.dark + '"/><path d="' + hold.grip + '" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.2" transform="translate(0 1.800)"/>';
    return svgUrl(faces + grain(seed, 150, 0.33) + chalk + grip);
  }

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
    card.style.setProperty("--texture", rock(hold, 11 + i * 97));
    card.style.setProperty("--grain", svgUrl(grain(5 + i * 31, 110, 0.16)));
    card.style.height = hold.height + "px";
    cover.style.paddingTop = hold.top + "px";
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
