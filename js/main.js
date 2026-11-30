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

  /* Carrousel de couverture */
  const slides = $("#slides");
  const dots = $("#slide-dots");
  let actuelle = 0, minuteur = null;
  const imgs = COUVERTURES.map((c, i) => {
    const img = document.createElement("img");
    img.className = "hero__slide" + (i === 0 ? " is-active" : "");
    img.src = c.src;
    img.alt = c.alt || "";
    if (c.position) img.style.objectPosition = c.position;
    if (i > 0) { img.loading = "lazy"; img.setAttribute("aria-hidden", "true"); }
    slides.appendChild(img);
    return img;
  });
  const montre = (n) => {
    actuelle = (n + imgs.length) % imgs.length;
    imgs.forEach((img, i) => {
      img.classList.toggle("is-active", i === actuelle);
      img.toggleAttribute("aria-hidden", i !== actuelle);
      if (i === actuelle) img.loading = "eager";
    });
    dots.querySelectorAll("button").forEach((d, i) => d.setAttribute("aria-current", i === actuelle));
  };
  if (imgs.length > 1) {
    $("#slides-controls").hidden = false;
    imgs.forEach((_, i) => {
      const d = document.createElement("button");
      d.setAttribute("aria-label", `Photo ${i + 1} sur ${imgs.length}`);
      d.setAttribute("aria-current", i === 0);
      d.addEventListener("click", () => { montre(i); relance(); });
      dots.appendChild(d);
    });
    $("#slide-prev").addEventListener("click", () => { montre(actuelle - 1); relance(); });
    $("#slide-next").addEventListener("click", () => { montre(actuelle + 1); relance(); });
    // Défilement automatique toutes les 6 s, en pause au survol ou si l'onglet est caché
    const auto = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const arrete = () => { clearInterval(minuteur); minuteur = null; };
    const relance = () => { arrete(); if (auto) minuteur = setInterval(() => montre(actuelle + 1), 6000); };
    const hero = $(".hero");
    hero.addEventListener("mouseenter", arrete);
    hero.addEventListener("mouseleave", relance);
    hero.addEventListener("focusin", arrete);
    document.addEventListener("visibilitychange", () => (document.hidden ? arrete() : relance()));
    // Balayage sur téléphone
    let x0 = null;
    hero.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
    hero.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) { montre(actuelle + (dx < 0 ? 1 : -1)); relance(); }
      x0 = null;
    });
    relance();
  }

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
  const projets = typeof PROJETS !== "undefined" ? PROJETS : [];
  const series = ["Tout", ...new Set([...projets, ...PORTFOLIO.map((p) => p.serie)])];
  const vide = $("#gallery-empty");
  series.forEach((s, i) => {
    const b = document.createElement("button");
    b.textContent = s;
    b.setAttribute("aria-pressed", i === 0);
    b.addEventListener("click", () => {
      filters.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
      let n = 0;
      gallery.querySelectorAll(".gallery__item").forEach((it) => {
        it.hidden = s !== "Tout" && it.dataset.serie !== s;
        if (!it.hidden) n++;
      });
      vide.hidden = n > 0;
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

/* ==========================================================
   Animations au défilement
   ========================================================== */
(() => {
  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduit || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("anim");

  // Éléments qui apparaissent, avec un léger décalage entre voisins
  const groupes = [
    [".section__head .lead"],
    [".filters"],
    [".print", 0.12],
    [".shop__note"],
    [".about__img"],
    [".about__text p", 0.1],
    [".contact .lead"],
    [".contact__links"],
  ];
  groupes.forEach(([sel, pas]) => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add("reveal");
      if (typeof pas === "number") el.style.setProperty("--d", (i % 4) * pas + "s");
    });
  });

  const vus = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const cible = e.target.dataset.titre ? e.target.querySelector(":scope > h2") : e.target;
      cible.classList.add("is-in");
      vus.unobserve(e.target);
    }),
    { rootMargin: "0px 0px -12% 0px", threshold: 0.05 }
  );
  document.querySelectorAll(".reveal, .gallery__item").forEach((el) => vus.observe(el));
  // Un titre masqué n'est pas « vu » par le navigateur : on surveille son conteneur
  document.querySelectorAll(".section h2").forEach((h) => {
    h.parentElement.dataset.titre = "1";
    vus.observe(h.parentElement);
  });

  // Profondeur : l'image d'accueil et le portrait défilent plus lentement
  const heroImg = document.querySelector(".hero__slides");
  const heroTxt = document.querySelector(".hero__text");
  const aboutImg = document.querySelector(".about__img img");
  const about = document.querySelector(".about");
  let attente = false;
  const bouge = () => {
    attente = false;
    const y = window.scrollY, h = window.innerHeight;
    if (y < h * 1.2) {
      heroImg.style.transform = `translateY(${y * 0.35}px) scale(1.08)`;
      heroTxt.style.transform = `translateY(${y * -0.12}px)`;
      heroTxt.style.opacity = Math.max(0, 1 - y / (h * 0.8));
    }
    const r = about.getBoundingClientRect();
    if (r.top < h && r.bottom > 0) {
      const p = (r.top + r.height / 2 - h / 2) / h; // -1 … 1
      aboutImg.style.transform = `translateY(${p * 40}px) scale(1.1)`;
    }
  };
  window.addEventListener("scroll", () => {
    if (!attente) { attente = true; requestAnimationFrame(bouge); }
  }, { passive: true });
  bouge();
})();
