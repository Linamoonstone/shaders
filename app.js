(function () {
  const slug = s => s.replace(/\.ini$/i, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const enc = p => p.split("/").map(encodeURIComponent).join("/");

  // normalise data
  COLLECTIONS.forEach(c => {
    c.presets = c.presets.map(p => Array.isArray(p)
      ? { name: p[0].replace(/^\d+\s+/, ""), file: `${c.name} by Lou - ${p[0]}.ini`, img: slug(`${c.name} - ${p[0]}`), color: p[1] }
      : { ...p, img: p.img || slug(p.file) });
    if (c.zip === undefined) c.zip = `downloads/${c.name.replace(/ /g, "-")}-by-Lou.zip`;
  });

  const list = document.getElementById("collection-list");
  const filter = document.getElementById("filter");
  const filters = [["all", "All"], ["light", "Bright & pastel"], ["dark", "Dark"]];
  filters.forEach(([key, label], i) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = label; b.dataset.key = key;
    b.setAttribute("role", "tab"); b.setAttribute("aria-selected", i === 0);
    b.onclick = () => {
      filter.querySelectorAll("button").forEach(x => x.setAttribute("aria-selected", x === b));
      list.querySelectorAll(".collection").forEach(s => s.hidden = key !== "all" && s.dataset.tag !== key);
    };
    filter.appendChild(b);
  });

  let cardIndex = 0;
  COLLECTIONS.forEach(c => {
    const sec = document.createElement("section");
    sec.className = "collection" + (c.tag === "dark" ? " dark" : "");
    sec.dataset.tag = c.tag;
    const dots = c.presets.map(p => `<i style="background:${p.color}"></i>`).join("");
    sec.innerHTML = `
      <div class="collection-head">
        <div>
          <h2>${c.name}</h2>
          <div class="dots">${dots}</div>
        </div>
        ${c.zip ? `<a class="btn glass" href="${enc(c.zip)}" download>Download all (.zip)</a>` : ""}
      </div>
      <div class="grid"></div>`;
    const grid = sec.querySelector(".grid");
    c.presets.forEach(p => {
      const card = document.createElement("article");
      card.className = "card glass";
      card.style.setProperty("--i", cardIndex++);
      card.style.setProperty("--c", p.color);
      const img = `images/${p.img}.jpg`;
      const horse = p.horse || c.horse || "";
      card.innerHTML = `
        <div class="shot">
          <img src="${enc(img)}" alt="${p.name} preview in Star Stable Online" loading="lazy">
          <span class="swatch-label">${p.name}</span>
          <span class="ingame">1:1 in-game</span>
        </div>
        <div class="card-body">
          <div>
            <h3>${p.name}</h3>
            ${horse ? `<p class="horse">${horse}</p>` : ""}
          </div>
          <a class="dl" href="${enc("presets/" + p.file)}" download>Download .ini</a>
        </div>`;
      const im = card.querySelector("img");
      im.onerror = () => { im.remove(); card.classList.add("no-photo"); };
      im.onload = () => card.classList.add("has-photo");
      im.title = "Click to enlarge";
      im.onclick = () => openLightbox({ src: im.src, name: p.name, horse, collection: c.name, file: p.file });
      grid.appendChild(card);
    });
    list.appendChild(sec);
  });

  // Lightbox: click a photo to see it big
  function openLightbox(item) {
    let lb = document.getElementById("lightbox");
    if (!lb) {
      lb = document.createElement("dialog");
      lb.id = "lightbox";
      lb.innerHTML = `
        <button class="lb-close" type="button" aria-label="Close">✕</button>
        <img alt="">
        <div class="lb-info glass">
          <div><h3></h3><p class="lb-meta"></p></div>
          <a class="dl lb-dl" download>Download .ini</a>
        </div>`;
      document.body.appendChild(lb);
      lb.querySelector(".lb-close").onclick = () => lb.close();
      lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
    }
    lb.querySelector("img").src = item.src;
    lb.querySelector("img").alt = `${item.name} – full size in-game screenshot`;
    lb.querySelector("h3").textContent = item.name;
    lb.querySelector(".lb-meta").textContent = [item.collection, item.horse].filter(Boolean).join(" · ");
    lb.querySelector(".lb-dl").href = enc("presets/" + item.file);
    lb.showModal();
  }

  // Visitor stats via GoatCounter (page views + every download click as an event)
  if (typeof GOATCOUNTER === "string" && GOATCOUNTER) {
    const s = document.createElement("script");
    s.async = true; s.src = "https://gc.zgo.at/count.js";
    s.dataset.goatcounter = `https://${GOATCOUNTER}.goatcounter.com/count`;
    document.head.appendChild(s);
    document.addEventListener("click", e => {
      const a = e.target.closest("a[download], #discord-btn, .discord-link, .promo a");
      if (!a || !window.goatcounter || !window.goatcounter.count) return;
      const file = !a.hasAttribute("download") ? "Discord" : decodeURIComponent((a.getAttribute("href") || "").split("/").pop());
      window.goatcounter.count({ path: "download: " + file, title: file, event: true });
    });
  }

  // Discord
  const d =document.getElementById("discord-btn");
  document.querySelectorAll(".discord-link").forEach(a => {
    if (DISCORD_INVITE) a.href = DISCORD_INVITE; else a.closest(".notify")?.remove();
  });
  if (DISCORD_INVITE) d.href = DISCORD_INVITE;
  else { d.textContent = "Discord link coming soon"; d.classList.add("disabled"); d.removeAttribute("href"); }

  // "New! Discord" pop-up – shown once per visitor (until closed)
  const POPUP_KEY = "popup-discord-v1";
  let seen = false;
  try { seen = localStorage.getItem(POPUP_KEY) === "1"; } catch {}
  if (DISCORD_INVITE && !seen) {
    const pop = document.createElement("aside");
    pop.className = "promo glass";
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-label", "News");
    pop.innerHTML = `
      <button class="promo-close" type="button" aria-label="Close">✕</button>
      <span class="promo-badge">New!</span>
      <h3>Our Discord server is open ☾</h3>
      <p>Join Moonstone Shaders for custom shader requests, sneak peeks and new collections first.</p>
      <a class="btn primary small" href="${DISCORD_INVITE}" target="_blank" rel="noopener">Join the Discord</a>`;
    document.body.appendChild(pop);
    const close = () => { pop.classList.remove("show"); try { localStorage.setItem(POPUP_KEY, "1"); } catch {} setTimeout(() => pop.remove(), 400); };
    pop.querySelector(".promo-close").onclick = close;
    pop.querySelector("a").addEventListener("click", close);
    setTimeout(() => pop.classList.add("show"), 1200);
  }

  // copy template
  const cb = document.getElementById("copy-btn");
  cb.onclick = async () => {
    try { await navigator.clipboard.writeText(document.getElementById("tpl").textContent); cb.textContent = "Copied ♥"; }
    catch { cb.textContent = "Select & copy manually"; }
    setTimeout(() => cb.textContent = "Copy template", 2000);
  };

  // rainbow reflection: feed the scroll position into CSS (--scroll), throttled with rAF
  const root = document.documentElement;
  let ticking = false;
  const update = () => { root.style.setProperty("--scroll", window.scrollY.toFixed(1)); ticking = false; };
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }
})();