/* ==========================================================
   Seriden Dizilere · Etkileşim
   İçeriği data.js'ten çizer; menü, animasyonlar ve iletişim formu.
   ========================================================== */
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = n => n.toLocaleString("tr-TR");
  const chips = arr => arr.map(t => `<span>${esc(t)}</span>`).join("");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.documentElement.classList.remove("no-js");

  /* ---------- İkonlar ---------- */
  const ICONS = {
    web: '<path d="M3 5h18v14H3z M3 9h18 M7 7h.01 M10 7h.01"/><path d="M9 13l-2 2 2 2 M15 13l2 2-2 2"/>',
    data: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6 M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
    calc: '<path d="M18 4H7l6 8-6 8h11"/>',
    game: '<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 10v5 M4.5 12.5h5 M16 11h.01 M18 13h.01"/>'
  };
  const icon = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k] || ""}</svg>`;

  /* ---------- İçeriği çiz ---------- */
  $("#facts").innerHTML = FACTS.map(f =>
    `<div class="fact reveal"><strong data-count="${f.value}">0</strong><span>${esc(f.label)}</span></div>`).join("");

  $("#about-intro").textContent = ABOUT.intro;
  $("#about-paras").innerHTML = ABOUT.paragraphs.map(p => `<p>${esc(p)}</p>`).join("");
  $("#timeline").innerHTML = ABOUT.timeline.map(t =>
    `<li class="reveal"><span class="yr">${esc(t.year)}</span><div><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></div></li>`).join("");
  $("#interests").innerHTML = chips(ABOUT.interests);

  $("#services").innerHTML = SERVICES.map(s => `
    <article class="service reveal">
      <div class="ico">${icon(s.icon)}</div>
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.text)}</p>
      <div class="chips">${chips(s.tags)}</div>
    </article>`).join("");

  $("#case-problem").textContent = CASE.problem;
  $("#case-solution").textContent = CASE.solution;
  $("#case-stats").innerHTML = CASE.stats.map(s =>
    `<div><strong data-count="${s.value}">0</strong><span>${esc(s.label)}</span></div>`).join("");
  $("#case-stack").innerHTML = chips(CASE.stack);
  $("#modes").innerHTML = CASE.modes.map(m =>
    `<div class="mode reveal"><b>${esc(m.name)}</b><p>${esc(m.text)}</p></div>`).join("");

  $("#projects").innerHTML = PROJECTS.map((p, i) => `
    <article class="project reveal">
      <span class="status${i === 0 ? " live" : ""}">${esc(p.status)}</span>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.text)}</p>
      <div class="chips">${chips(p.stack)}</div>
    </article>`).join("");

  $("#skills").innerHTML = SKILLS.map(g => `
    <div class="skill-group reveal">
      <h3>${esc(g.group)}</h3>
      <ul>${g.items.map(i => `<li><b>${esc(i.name)}</b><span>${esc(i.note)}</span></li>`).join("")}</ul>
    </div>`).join("");

  $("#process").innerHTML = PROCESS.map(p =>
    `<li class="reveal"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></li>`).join("");

  const mail = $("#c-mail");
  mail.textContent = OWNER.email;
  mail.href = "mailto:" + OWNER.email;
  const gh = $("#c-gh");
  gh.textContent = "github.com/" + OWNER.githubUser;
  gh.href = OWNER.github;
  $("#c-loc").textContent = OWNER.location;
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Sayı animasyonu ---------- */
  const countUp = el => {
    const end = +el.dataset.count;
    if (reduced) { el.textContent = fmt(end); return; }
    const t0 = performance.now(), dur = 1400;
    const step = now => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - (1 - k) ** 3;
      el.textContent = fmt(Math.round(end * e));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  /* ---------- Kaydırınca belirme ---------- */
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      const sibs = [...el.parentElement.children].filter(c => c.classList.contains("reveal"));
      el.style.transitionDelay = Math.min(sibs.indexOf(el), 5) * 70 + "ms";
      el.classList.add("in");
      $$("[data-count]", el).forEach(countUp);
      if (el.matches("[data-count]")) countUp(el);
      revealObs.unobserve(el);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach(el => revealObs.observe(el));
  /* Vaka istatistikleri kendi kutusunda */
  const statObs = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { $$("[data-count]", en.target).forEach(countUp); statObs.unobserve(en.target); }
  }), { threshold: 0.4 });
  statObs.observe($("#case-stats"));

  /* ---------- Menü ---------- */
  const nav = $("#nav"), burger = $("#burger"), menu = $("#menu");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") !== "true";
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
    menu.classList.toggle("open", open);
  });
  $$("a", menu).forEach(a => a.addEventListener("click", () => {
    burger.setAttribute("aria-expanded", "false");
    menu.classList.remove("open");
  }));

  /* Aktif bölümü menüde işaretle */
  const links = $$("a[href^='#']:not(.btn)", menu);
  const spyObs = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  ["hakkimda", "hizmetler", "pitchlab", "projeler", "yetkinlikler", "iletisim"].forEach(id => spyObs.observe($("#" + id)));

  /* ---------- Seri → dizi animasyonu ---------- */
  const N = 10, bars = $("#sc-bars"), sumEl = $("#sc-sum"), arrEl = $("#sc-array");
  bars.innerHTML = "<i></i>".repeat(N);
  const barEls = $$("i", bars);
  let n = 0;
  const tick = () => {
    if (n === N) {
      n = 0;
      barEls.forEach(b => (b.style.height = "0"));
      sumEl.textContent = "0.000";
      arrEl.innerHTML = "[ ]";
      return;
    }
    n++;
    let s = 0;
    const terms = [];
    for (let k = 1; k <= n; k++) { s += 1 / 2 ** k; terms.push(+(1 / 2 ** k).toFixed(3)); }
    barEls[n - 1].style.height = (s * 100) + "%";
    sumEl.textContent = s.toFixed(3);
    arrEl.innerHTML = "dizi = [" + terms.map((t, i) => i === n - 1 ? `<b>${t}</b>` : t).join(", ") + "]";
  };
  if (reduced) { for (let i = 0; i < N; i++) tick(); }
  else { tick(); setInterval(tick, 700); }

  /* ---------- İletişim ---------- */
  $("#copy-mail").addEventListener("click", async e => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(OWNER.email); b.textContent = "Kopyalandı ✓"; }
    catch { b.textContent = "Seçip kopyalayın"; }
    setTimeout(() => (b.textContent = "Kopyala"), 2000);
  });

  const form = $("#contact-form"), msg = $("#form-msg");

  /* Mesajı Supabase'e kaydet (supabase/mesajlar.sql) */
  const sendToDb = async d => {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/mesaj_gonder`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
      body: JSON.stringify({ p_ad: d.name, p_eposta: d.mail, p_konu: d.topic, p_mesaj: d.text })
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(body.message === "LIMIT" ? "LIMIT" : "FAIL");
    }
  };

  /* Veritabanı ayarlı değilse e-posta uygulamasını aç */
  const openMail = d => {
    const subject = `[Seriden Dizilere] ${d.topic} · ${d.name}`;
    const body = `${d.text}\n\n${d.name}\n${d.mail}`;
    location.href = `mailto:${OWNER.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    msg.className = "form-msg ok";
    msg.textContent = `E-posta uygulamanız açılıyor. Açılmazsa mesajınızı ${OWNER.email} adresine gönderebilirsiniz.`;
  };
  form.addEventListener("submit", e => {
    e.preventDefault();
    const f = { name: $("#f-name"), mail: $("#f-mail"), topic: $("#f-topic"), text: $("#f-msg") };
    [f.name, f.mail, f.text].forEach(i => i.classList.remove("invalid"));
    const bad = [];
    if (!f.name.value.trim()) bad.push(f.name);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.mail.value.trim())) bad.push(f.mail);
    if (f.text.value.trim().length < 10) bad.push(f.text);
    if (bad.length) {
      bad.forEach(i => i.classList.add("invalid"));
      bad[0].focus();
      msg.className = "form-msg err";
      msg.textContent = "Lütfen adınızı, geçerli bir e-posta adresini ve en az 10 karakterlik bir mesaj yazın.";
      return;
    }
    const data = { name: f.name.value.trim(), mail: f.mail.value.trim(), topic: f.topic.value, text: f.text.value.trim() };
    const btn = $("#f-send");
    const useDb = typeof SUPABASE_URL === "string" && SUPABASE_URL && typeof SUPABASE_ANON_KEY === "string" && SUPABASE_ANON_KEY;
    if (!useDb) return openMail(data);
    btn.disabled = true;
    btn.textContent = "Gönderiliyor…";
    msg.className = "form-msg";
    msg.textContent = "";
    sendToDb(data).then(() => {
      form.reset();
      msg.className = "form-msg ok";
      msg.textContent = "Teşekkürler, mesajınız ulaştı. En kısa sürede dönüş yapacağım.";
    }).catch(err => {
      msg.className = "form-msg err";
      msg.textContent = err.message === "LIMIT"
        ? "Kısa sürede çok fazla mesaj gönderildi. Lütfen biraz sonra tekrar deneyin."
        : `Mesaj şu an gönderilemedi. Lütfen ${OWNER.email} adresine e-posta ile yazın.`;
    }).finally(() => {
      btn.disabled = false;
      btn.textContent = "Mesajı gönder";
    });
  });
}
