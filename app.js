(function () {
  "use strict";
  const S = CONTENT.shared;
  const KEY = "snow-cave-lang";
  const $ = (id) => document.getElementById(id);

  /* state kept across language changes */
  const state = {
    lang: "ar", menu: false, sector: "all", work: "all",
    form: { who: "company", service: "", type: "", city: "", details: "" }, error: false
  };
  let T;

  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? "" : v);
    }
    el.append(...kids.flat().filter((k) => k !== null && k !== undefined));
    return el;
  }
  const fill = (id, ...kids) => $(id).replaceChildren(...kids.flat().filter(Boolean));
  const num = (text) => h("bdi", { dir: "ltr", class: "num" }, String(text));
  const period = (x) => (x.to
    ? [T.contracts.range.replace("{from}", x.from).replace("{to}", x.to)]
    : [h("span", {}, T.contracts.since.replace("{from}", x.from)), " ", h("span", { class: "badge" }, T.contracts.badge)]);
  const waLink = (text) => "https://wa.me/" + S.whatsapp + (text ? "?text=" + encodeURIComponent(text) : "");
  const figure = (key, cls) => h("figure", { class: cls },
    h("img", { src: S.photos[key], alt: T.photos[key] }),
    h("figcaption", {}, T.photos[key]));

  function goToForm(patch) {
    Object.assign(state.form, patch);
    state.error = false;
    renderContact();
    $("quote").scrollIntoView();
    $("f-service").focus({ preventScroll: true });
  }

  function icon(kind, i) {
    const box = h("span", { class: "icon", "aria-hidden": "true" });
    box.innerHTML = '<svg viewBox="0 0 48 48" focusable="false">' + (ICONS[kind][i] || "") + "</svg>";
    return box;
  }

  /* ---------- sections ---------- */
  function renderTop() {
    const links = Object.entries(T.nav).map(([id, label]) =>
      h("a", { href: "#" + id, onclick: () => setMenu(false) }, label));
    const other = state.lang === "ar" ? "en" : "ar";
    fill("top", h("div", { class: "bar" },
      h("a", { class: "logo", href: "#hero" }, h("img", { src: "assets/snow-cave-logo.jpg", alt: T.logoAlt, width: 1280, height: 698 })),
      h("nav", { id: "nav", class: "nav", "aria-label": T.menu }, links,
        h("a", { class: "nav-call", href: "tel:" + S.tel }, T.call)),
      h("div", { class: "actions" },
        h("button", { type: "button", class: "btn quiet", id: "lang", lang: other, onclick: () => setLang(other, true) }, T.switchTo),
        h("a", { class: "btn line call", href: "tel:" + S.tel }, T.call),
        h("a", { class: "btn solid", href: waLink(), target: "_blank", rel: "noopener" }, T.whatsapp),
        h("button", { type: "button", class: "btn line menu", id: "menu", "aria-controls": "nav", onclick: () => setMenu(!state.menu) }, T.menu))));
    setMenu(state.menu);
  }
  function setMenu(open) {
    state.menu = open;
    $("nav").classList.toggle("open", open);
    $("menu").setAttribute("aria-expanded", String(open));
  }

  function renderHero() {
    const word = (n, forms) => (n >= 3 && n <= 10 ? forms.few : forms.many);
    const p = S.projects.length, c = S.contracts.length;
    const card = (cls, ...kids) => h("li", { class: cls }, ...kids);
    fill("hero", h("div", { class: "panel" },
      h("div", { class: "hero-text" },
        h("h1", {}, T.hero.name),
        h("p", {}, T.hero.text),
        h("div", { class: "row" },
          h("a", { class: "btn solid", href: "#quote" }, T.hero.quote),
          h("a", { class: "btn line", href: "#projects" }, T.hero.work))),
      h("div", { class: "hero-side" },
        h("img", { src: S.photos.van, alt: T.photos.van }),
        h("ul", { class: "facts" },
          card("f1", h("span", {}, T.stats.since), h("b", {}, num(S.founded))),
          card("f2", h("span", {}, T.stats.done), h("b", {}, num(p)), h("span", {}, word(p, T.stats.projects))),
          card("f3", h("span", {}, T.stats.done), h("b", {}, num(c)), h("span", {}, word(c, T.stats.contracts)))))));
  }

  function renderAbout() {
    fill("about", figure("unit", "about-photo"),
      h("div", {}, h("h2", {}, T.about.title), h("p", { class: "lead" }, T.about.text)));
  }

  const svcTitle = (i) => [].concat(T.services.items[i])[0];
  const svcFull = (i) => [].concat(T.services.items[i]).join(state.lang === "ar" ? "، " : ". ");

  function renderServices() {
    const V = T.services;
    fill("services", h("h2", {}, V.title),
      h("ul", { class: "grid" }, V.items.map((item, i) => {
        const rel = S.services[i], text = [].concat(item)[1];
        const linked = rel.projects || rel.contracts;
        return h("li", {}, icon("service", i), h("h3", { id: "s" + i }, svcTitle(i)), text && h("p", {}, text),
          h("button", { type: "button", class: "link", "aria-describedby": "s" + i,
            onclick: () => (linked ? openService(i) : goToForm({ service: String(i) })) },
            rel.projects ? V.seeProjects : rel.contracts ? V.seeContracts : T.hero.quote));
      })));
  }
  function openService(i) {
    const V = T.services, rel = S.services[i], d = $("dialog");
    const list = rel.projects ? rel.projects.map((n) => T.projects.items[n - 1]) : T.contracts.items;
    d.replaceChildren(h("h2", { id: "dialog-title" }, svcTitle(i)),
      h("p", { class: "label" }, rel.projects ? V.relatedProjects : V.relatedContracts),
      h("ul", { class: "plain" }, list.map((t) => h("li", {}, t))),
      h("div", { class: "row" },
        h("button", { type: "button", class: "btn solid", onclick: () => { d.close(); goToForm({ service: String(i) }); } }, V.ask),
        h("button", { type: "button", class: "btn line", onclick: () => d.close() }, V.close)));
    d.showModal();
    d.scrollTop = 0;
  }

  function renderTypes() {
    fill("types", h("div", { class: "wrap" },
      h("h2", {}, T.types.title), h("p", { class: "hint" }, T.types.hint),
      h("ul", {}, T.types.items.map((t, i) => h("li", {},
        h("button", { type: "button", onclick: () => goToForm({ type: String(i) }) }, icon("type", i), h("span", {}, t)))))));
  }

  function renderProjects() {
    const P = T.projects;
    const group = (key, label, options) => h("div", { class: "filter", role: "group", "aria-label": label },
      h("span", { class: "label" }, label),
      h("div", { class: "chips" }, [["all", P.all], ...Object.entries(options)].map(([v, text]) =>
        h("button", { type: "button", "data-key": key, "data-value": v, onclick: () => { state[key] = v; applyFilter(); } }, text))));
    const years = [...new Set(S.projects.map((p) => p.year).filter(Boolean))].sort((a, b) => b - a);
    const block = (title, year) => h("section", { class: "year" },
      h("h3", {}, title),
      h("ul", {}, S.projects.map((p, i) => (p.year !== year ? null :
        h("li", { "data-i": i }, h("p", {}, P.items[i]),
          h("p", { class: "meta" }, [P.sectors[p.sector], ...p.works.map((w) => P.works[w])].join(" · ")))))));
    fill("projects", h("div", { class: "wrap" }, h("h2", {}, P.title),
      h("div", { class: "filters" }, group("sector", P.sector, P.sectors), group("work", P.work, P.works)),
      h("div", { class: "years" }, years.map((y) => block(num(y), y)), S.projects.some((p) => !p.year) && block(P.undated, null)),
      h("div", { class: "empty", id: "empty" }, h("p", {}, P.empty),
        h("button", { type: "button", class: "btn line", onclick: () => { state.sector = state.work = "all"; applyFilter(); } }, P.reset))));
    applyFilter();
  }
  function applyFilter() {
    let n = 0;
    document.querySelectorAll("#projects [data-i]").forEach((li) => {
      const p = S.projects[li.dataset.i];
      const show = (state.sector === "all" || p.sector === state.sector) && (state.work === "all" || p.works.includes(state.work));
      li.classList.toggle("off", !show);
      if (show) n++;
    });
    document.querySelectorAll("#projects .year").forEach((y) => y.classList.toggle("off", !y.querySelector("li:not(.off)")));
    document.querySelectorAll("#projects [data-key]").forEach((b) =>
      b.setAttribute("aria-pressed", String(state[b.dataset.key] === b.dataset.value)));
    $("empty").classList.toggle("off", n > 0);
  }

  function renderContracts() {
    const C = T.contracts;
    const comma = state.lang === "ar" ? "، " : ", ";
    const item = (c, i) => {
      const [name, ...place] = C.items[i].split(comma);
      return h("li", {},
        c.to ? null : h("span", { class: "badge" }, C.badge),
        h("strong", {}, name),
        place.length ? h("span", {}, place.join(comma)) : null,
        h("p", { class: "when" }, c.to ? period(c) : C.since.replace("{from}", c.from)));
    };
    const group = (title, cls, ongoing) => {
      const list = S.contracts.map((c, i) => (!c.to === ongoing ? item(c, i) : null)).filter(Boolean);
      return list.length ? [h("h4", {}, title), h("ul", { class: "deals " + cls }, list)] : [];
    };
    fill("contracts",
      h("div", { class: "c-top" }, h("div", {}, h("h2", {}, C.title), h("p", { class: "lead" }, C.text)), figure("cleaning", "c-photo")),
      h("div", { class: "clients" }, h("h3", {}, C.clients), group(C.current, "live", true), group(C.past, "past", false)));
  }

  function renderMaintenance() {
    const M = T.maintenance;
    fill("maintenance", h("div", { class: "wrap" },
      h("h2", {}, M.title), h("p", { class: "hint" }, M.intro),
      h("ul", { class: "names" }, M.items.map((t) => h("li", {}, t))),
      h("p", { class: "hint" }, M.outro),
      h("div", { class: "apps" }, h("h2", {}, T.apps.title),
        h("dl", {}, T.apps.items.map((t, i) => h("div", {}, h("dt", {}, t), h("dd", {}, period(S.apps[i]))))))));
  }

  function details() {
    const C = T.contact, L = C.labels;
    const row = (label, value) => h("div", {}, h("dt", {}, label), h("dd", {}, value));
    return h("dl", { class: "details" },
      row(L.mobile, h("a", { href: "tel:" + S.tel }, num(C.mobile))),
      row(L.whatsapp, h("a", { href: waLink(), target: "_blank", rel: "noopener" }, num(C.whatsapp))),
      row(L.fax, num(C.fax)),
      row(L.email, h("a", { href: "mailto:" + S.email }, num(S.email))),
      row(L.address, h("a", { href: S.map, target: "_blank", rel: "noopener" }, C.address)),
      row(L.cr, num(S.cr)));
  }

  function renderContact() {
    const F = T.form, f = state.form;
    const set = (k) => (e) => { f[k] = e.target.value; if (k === "service" && f.service) showError(false); };
    const radio = (v, label) => h("label", {}, h("input", { type: "radio", name: "who", value: v, checked: f.who === v, onchange: set("who") }), h("span", {}, label));
    const select = (id, k, blank, items) => {
      const el = h("select", { id, onchange: set(k) }, h("option", { value: "" }, blank), items.map((t, i) => h("option", { value: String(i) }, [].concat(t)[0])));
      el.value = f[k];
      return el;
    };
    const city = h("input", { id: "f-city", type: "text", autocomplete: "address-level2", maxlength: 60, oninput: set("city") });
    city.value = f.city;
    const text = h("textarea", { id: "f-details", rows: 4, maxlength: 600, oninput: set("details") });
    text.value = f.details;
    const field = (id, label, control) => h("div", { class: "field" }, h("label", { for: id }, label), control);
    const service = select("f-service", "service", F.choose, [...T.services.items, F.other]);
    service.setAttribute("aria-describedby", "f-error");
    fill("contact",
      h("div", { class: "c-info" }, h("h2", {}, T.contact.title), details(),
        h("div", { class: "row" },
          h("a", { class: "btn line", href: S.map, target: "_blank", rel: "noopener" }, T.contact.map),
          S.pdf[state.lang]
            ? h("a", { class: "btn line", href: S.pdf[state.lang], target: "_blank", rel: "noopener" }, T.pdf)
            : h("button", { type: "button", class: "btn line", onclick: () => window.print() }, T.pdf))),
      h("form", { id: "quote", novalidate: true, onsubmit: (e) => { e.preventDefault(); send("wa"); } },
        h("h2", {}, T.contact.formTitle),
        h("fieldset", {}, h("legend", {}, F.who), radio("company", F.company), radio("person", F.person)),
        h("div", { class: "field" }, h("label", { for: "f-service" }, F.service), service,
          h("p", { id: "f-error", class: "error", role: "alert" })),
        field("f-type", F.type, select("f-type", "type", F.anyType, T.types.items)),
        field("f-city", F.city, city),
        field("f-details", F.details, text),
        h("div", { class: "row" },
          h("button", { type: "submit", class: "btn solid" }, F.send),
          h("button", { type: "button", class: "btn line", onclick: () => send("mail") }, F.mail)),
        h("p", { class: "note" }, F.note)));
    showError(state.error);
  }
  function showError(on) {
    state.error = on;
    $("f-error").textContent = on ? T.form.needService : "";
    $("f-service").setAttribute("aria-invalid", String(on));
  }
  function message() {
    const F = T.form, f = state.form;
    const lines = [F.greeting, "",
      F.who + ": " + F[f.who],
      F.service + ": " + (T.services.items[f.service] ? svcFull(f.service) : F.other),
      F.type + ": " + (f.type === "" ? F.anyType : T.types.items[f.type])];
    if (f.city.trim()) lines.push(F.city + ": " + f.city.trim());
    if (f.details.trim()) lines.push(F.details + ": " + f.details.trim());
    return lines.join("\n");
  }
  function send(how) {
    if (state.form.service === "") { showError(true); $("f-service").focus(); return; }
    if (how === "wa") window.open(waLink(message()), "_blank", "noopener");
    else window.location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent(T.form.subject) +
      "&body=" + encodeURIComponent(message().replace(/\n/g, "\r\n"));
  }

  function renderFoot() {
    const C = T.contact;
    fill("foot", h("div", { class: "wrap" },
      h("strong", {}, T.title),
      h("p", {}, h("a", { href: S.map, target: "_blank", rel: "noopener" }, C.address)),
      h("p", { class: "foot-line" },
        h("span", {}, C.labels.mobile + ": ", h("a", { href: "tel:" + S.tel }, num(C.mobile))),
        h("span", {}, C.labels.whatsapp + ": ", h("a", { href: waLink(), target: "_blank", rel: "noopener" }, num(C.whatsapp))),
        h("span", {}, C.labels.fax + ": ", num(C.fax)),
        h("span", {}, h("a", { href: "mailto:" + S.email }, num(S.email))),
        h("span", {}, C.labels.cr + ": ", num(S.cr)))));
  }

  /* ---------- language ---------- */
  function setLang(lang, byUser) {
    // remember which section the visitor is reading, and where in it
    let mark = null;
    if (byUser) {
      const line = $("top").offsetHeight + 1;
      for (const s of document.querySelectorAll("main > section, footer")) {
        const r = s.getBoundingClientRect();
        if (r.bottom > line) { mark = { s, line, part: (line - r.top) / r.height, atTop: window.scrollY < 5 }; break; }
      }
    }
    if ($("dialog").open) $("dialog").close();
    state.lang = lang;
    T = CONTENT[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = T.title;
    $("skip").textContent = T.skip;
    [renderTop, renderHero, renderAbout, renderServices, renderTypes, renderProjects,
      renderContracts, renderMaintenance, renderContact, renderFoot].forEach((f) => f());
    if (!byUser) return;
    try { localStorage.setItem(KEY, lang); } catch (e) { /* storage blocked */ }
    try {
      const u = new URL(location.href);
      u.searchParams.set("lang", lang);
      history.replaceState(null, "", u);
    } catch (e) { /* not allowed for local files in some browsers */ }
    if (mark && !mark.atTop) {
      const r = mark.s.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + r.top + mark.part * r.height - mark.line, behavior: "instant" });
    }
    $("lang").focus({ preventScroll: true });
  }

  /* ---------- start ---------- */
  for (const l of ["ar", "en"]) for (const k of ["projects", "services", "contracts", "apps"])
    if (CONTENT[l][k].items.length !== S[k].length) console.warn("content.js: " + l + "." + k + " does not match shared." + k);

  let lang = new URLSearchParams(location.search).get("lang");
  if (lang !== "ar" && lang !== "en") { try { lang = localStorage.getItem(KEY); } catch (e) { lang = null; } }
  setLang(lang === "en" ? "en" : "ar", false);
  if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && state.menu) { setMenu(false); $("menu").focus(); } });
})();
