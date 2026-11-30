(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const euros = (n) => n.toLocaleString("fr-FR") + " €";

  /* Liens de contact */
  $("#mail-link").href = `mailto:${SITE.email}`;
  document.querySelectorAll(".insta-link").forEach((a) => (a.href = `https://instagram.com/${SITE.instagram}`));
  $("#year").textContent = new Date().getFullYear();

  /* Navigation : fond opaque après l'accueil, menu mobile, lien actif */
  const nav = $("#nav");
  const toggle = $(".nav__toggle");
  const onScroll = () => nav.classList.toggle("is-solid", window.scrollY > window.innerHeight * 0.85);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open);
    toggle.textContent = open ? "Fermer" : "Menu";
  });
  document.querySelectorAll(".nav__menu a").forEach((a) =>
    a.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", false);
      toggle.textContent = "Menu";
    })
  );
  const links = [...document.querySelectorAll(".nav__menu a")];
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) links.forEach((l) => l.classList.toggle("is-active", l.hash === "#" + e.target.id));
    }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  document.querySelectorAll("main section[id]").forEach((s) => io.observe(s));

  /* Portfolio */
  const gallery = $("#gallery");
  PORTFOLIO.forEach((p, i) => {
    const b = document.createElement("button");
    b.className = "gallery__item";
    b.dataset.serie = p.serie;
    b.dataset.index = i;
    b.setAttribute("aria-label", `Agrandir : ${p.titre}`);
    b.innerHTML = `<img src="${p.src}" alt="${p.titre}" loading="lazy"><span>${p.titre}</span>`;
    gallery.appendChild(b);
  });

  const filters = $(".filters");
  const series = ["Tout", ...new Set(PORTFOLIO.map((p) => p.serie))];
  series.forEach((s, i) => {
    const b = document.createElement("button");
    b.textContent = s;
    b.setAttribute("aria-pressed", i === 0);
    b.addEventListener("click", () => {
      filters.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
      gallery.querySelectorAll(".gallery__item").forEach((it) => (it.hidden = s !== "Tout" && it.dataset.serie !== s));
    });
    filters.appendChild(b);
  });
  if (series.length < 3) filters.remove();

  /* Visionneuse */
  const lb = $("#lightbox");
  const lbImg = $("img", lb);
  const lbCap = $("figcaption", lb);
  let current = 0;
  const visible = () => [...gallery.querySelectorAll(".gallery__item:not([hidden])")].map((b) => +b.dataset.index);
  const show = (i) => {
    current = i;
    lbImg.src = PORTFOLIO[i].src;
    lbImg.alt = PORTFOLIO[i].titre;
    lbCap.textContent = `${PORTFOLIO[i].titre}, ${PORTFOLIO[i].serie}`;
  };
  const step = (d) => {
    const v = visible();
    show(v[(v.indexOf(current) + d + v.length) % v.length]);
  };
  gallery.addEventListener("click", (e) => {
    const b = e.target.closest(".gallery__item");
    if (!b) return;
    show(+b.dataset.index);
    lb.showModal();
  });
  $(".lightbox__close").addEventListener("click", () => lb.close());
  $(".lightbox__prev").addEventListener("click", () => step(-1));
  $(".lightbox__next").addEventListener("click", () => step(1));
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  /* Boutique */
  const shop = $("#shop");
  TIRAGES.forEach((t, i) => {
    const el = document.createElement("article");
    el.className = "print";
    const opts = t.formats.map((f, j) => `
      <label><input type="radio" name="format-${i}" value="${j}" ${j === 0 ? "checked" : ""}><span>${f.nom}</span></label>`).join("");
    el.innerHTML = `
      <figure class="print__img"><img src="${t.src}" alt="${t.titre}" loading="lazy"></figure>
      <h3>${t.titre}</h3>
      <p class="print__desc">${t.description}</p>
      <p class="print__edition">Édition limitée à ${t.edition} exemplaires</p>
      <fieldset><legend>Format</legend>${opts}</fieldset>
      <div class="print__buy">
        <span class="print__price"></span>
        <a class="btn" target="_blank" rel="noopener">Commander</a>
      </div>`;
    const price = $(".print__price", el);
    const buy = $(".btn", el);
    const update = () => {
      const f = t.formats[+$("input:checked", el).value];
      price.textContent = euros(f.prix);
      if (f.lienPaiement) {
        buy.href = f.lienPaiement;
      } else {
        const subject = `Commande de tirage : ${t.titre}, ${f.nom}`;
        const body = `Bonjour Médusa,\n\nJe souhaite commander le tirage « ${t.titre} » au format ${f.nom} (${euros(f.prix)}).\n\nNom :\nAdresse de livraison :\n\nMerci !`;
        buy.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      }
    };
    el.addEventListener("change", update);
    update();
    shop.appendChild(el);
  });
})();
