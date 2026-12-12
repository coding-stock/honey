(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Intro: once per visit */
  const intro = $("#intro");
  let seen = false;
  try { seen = sessionStorage.getItem("honey-intro") === "1"; sessionStorage.setItem("honey-intro", "1"); } catch (e) {}
  if (seen || still) intro.remove();
  else {
    const hide = () => { intro.classList.add("gone"); setTimeout(() => intro.remove(), 900); };
    setTimeout(hide, 1700); intro.addEventListener("click", hide);
  }

  /* Header + mobile nav */
  const top = $("#top"), burger = $("#burger");
  const onScroll = () => top.classList.toggle("solid", scrollY > 60);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const setNav = open => { top.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); document.body.classList.toggle("lock", open); };
  burger.addEventListener("click", () => setNav(!top.classList.contains("open")));
  $$("#nav a").forEach(a => a.addEventListener("click", () => setNav(false)));

  /* Open now (Kigali time) */
  const openEl = $("#open");
  const mins = () => { const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Kigali", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date()); return +p[0].value * 60 + +p[2].value; };
  const m = mins(), isOpen = m >= 420 && m < 1320;
  openEl.textContent = isOpen ? "Open now, until 22:00" : "Closed now, opens at 7:00";
  openEl.classList.toggle("on", isOpen);

  /* Hero glow follows the pointer on desktop */
  const hero = $("#hero");
  if (!still && matchMedia("(pointer: fine)").matches) {
    hero.addEventListener("pointermove", e => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", (e.clientX - r.left) + "px");
      hero.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  }

  /* Menu */
  const fmt = p => p.split(" / ").map(v => (+v).toLocaleString("en-US")).join(" / ");
  const tabs = $("#tabs"), list = $("#list"), note = $("#note");
  let group = "food", cat = "Special Breakfast";
  const drawList = () => {
    list.innerHTML = MENU[group][cat].map(i =>
      `<article class="dish"><div><h3>${i.n}</h3>${i.d ? `<p>${i.d}</p>` : ""}</div><b>${fmt(i.p)}</b></article>`).join("");
    list.classList.remove("swap"); void list.offsetWidth; list.classList.add("swap");
  };
  const drawTabs = () => {
    tabs.innerHTML = Object.keys(MENU[group]).map(c =>
      `<button role="tab" aria-selected="${c === cat}" data-c="${c}">${c}</button>`).join("");
    note.hidden = group !== "food";
  };
  tabs.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    cat = b.dataset.c; drawTabs(); drawList();
  });
  $$(".switch button").forEach(b => b.addEventListener("click", () => {
    group = b.dataset.g; cat = Object.keys(MENU[group])[0];
    $$(".switch button").forEach(x => x.setAttribute("aria-selected", x === b));
    drawTabs(); drawList();
  }));
  drawTabs(); drawList();

  /* Reserve panel */
  const dlg = $("#dlg");
  $$("[data-reserve]").forEach(b => b.addEventListener("click", () => { setNav(false); dlg.showModal(); }));
  $("#close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

  /* Gallery: staggered reveal + lightbox */
  const grid = $(".grid"), lb = $("#lb"), lbImg = $("#lbImg"), cells = $$(".cell");
  if (still || !("IntersectionObserver" in window)) grid.classList.add("in");
  else {
    const gio = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      cells.forEach((c, i) => setTimeout(() => { c.style.opacity = 1; c.style.transform = "none"; }, i * 80));
      gio.disconnect();
    }, { threshold: .1 });
    gio.observe(grid);
  }
  cells.forEach(c => c.addEventListener("click", () => {
    const img = c.querySelector("img");
    if (!img) return; // placeholder, no photo yet
    lbImg.src = img.src; lbImg.alt = img.alt;
    lb.showModal(); document.body.classList.add("lock");
  }));
  lb.addEventListener("click", e => { if (e.target !== lbImg) lb.close(); });
  lb.addEventListener("close", () => document.body.classList.remove("lock"));

  /* Photo reveals */
  const rv = $$(".rv");
  if (still || !("IntersectionObserver" in window)) rv.forEach(el => el.classList.add("in"));
  else {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .2 });
    rv.forEach(el => io.observe(el));
  }
})();
