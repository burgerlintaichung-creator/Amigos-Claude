(function () {
  const THUMB = "assets/images/thumbs/";
  const $ = (s, el = document) => el.querySelector(s);

  /* ---------- "VIEW ALL PRODUCTS" link ---------- */
  const orderLink = $("#order-link");
  if (window.SITE && SITE.orderFormUrl) {
    orderLink.href = SITE.orderFormUrl;
    orderLink.target = "_blank";
    orderLink.rel = "noopener";
  }

  /* ---------- Collection: title + photo grid per category ---------- */
  const plainName = (g) => g.items.map((it) => it.en).join(" / ");

  $("#collection-groups").innerHTML = COLLECTION.map((g, i) => `
    <div class="collection-group">
      <div class="group-head">
        <h3 class="group-title">
          ${g.items.map((it) => `
            <span class="group-item">
              <span class="item-en">${it.en}</span>
              ${it.price ? `<span class="item-price">${it.price}</span>` : ""}
            </span>`).join("")}
        </h3>
        ${g.info ? `<button class="info-link" data-group="${i}">${g.info.linkText} <span aria-hidden="true">›</span></button>` : ""}
      </div>
      <div class="photo-grid">
        ${g.photos.map((ph) => `<img src="${THUMB}${g.folder}/${ph}.jpg" alt="${plainName(g)}" loading="lazy">`).join("")}
      </div>
    </div>`).join("");

  /* ---------- 款式及尺寸表 popup ---------- */
  const modal = $("#info-modal");
  let lastFocus = null;

  function renderSection(s) {
    let body = "";
    if (s.rows) {
      body = `<ul class="info-rows">${s.rows.map(([k, v]) => `<li><span class="info-key">${k}</span><span>${v}</span></li>`).join("")}</ul>`;
    } else if (s.tags) {
      body = `<p class="info-sizes">${s.tags.map((t) => `<span>${t}</span>`).join("")}</p>`;
    } else if (s.text) {
      body = `<p class="info-text">${s.text.join("<br>")}</p>`;
    } else if (s.chart) {
      const c = s.chart;
      body = `
        <table class="size-chart">
          <thead><tr><th>${c.unit}</th>${c.cols.map((x) => `<th>${x}</th>`).join("")}</tr></thead>
          <tbody>${c.rows.map(([label, ...vals]) => `<tr><th>${label}</th>${vals.map((v) => `<td>${v}</td>`).join("")}</tr>`).join("")}</tbody>
        </table>`;
    }
    return `<h4 class="info-h">${s.h}</h4>${body}`;
  }

  function renderInfo(g) {
    return `
      <p class="info-cat">AMIGOS COLLECTION</p>
      <h3 id="info-title" class="info-title">${g.items.map((it) => it.en).join(" & ")}　${g.info.linkText}</h3>
      ${g.info.sections.map(renderSection).join("")}`;
  }

  function openInfo(g) {
    lastFocus = document.activeElement;
    $("#info-body").innerHTML = renderInfo(g);
    modal.hidden = false;
    document.body.classList.add("modal-open");
    $(".modal-close", modal).focus();
  }
  function closeInfo() {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocus) lastFocus.focus();
  }

  $("#collection-groups").addEventListener("click", (e) => {
    const b = e.target.closest(".info-link");
    if (b) openInfo(COLLECTION[+b.dataset.group]);
  });
  modal.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]")) closeInfo();
  });
  document.addEventListener("keydown", (e) => {
    if (!modal.hidden && e.key === "Escape") closeInfo();
  });

  /* ---------- Mobile nav ---------- */
  const toggle = $(".nav-toggle");
  const nav = $(".main-nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", false);
  });

  $("#year").textContent = new Date().getFullYear();
})();
