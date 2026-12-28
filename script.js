/* =========================================================
   YOUR SERIES LIST — this builds the Series dropdown on every page.
   To add a series: copy a line, change the name and the folder,
   and make that folder inside "series" (copy an existing one).
   ========================================================= */
const SERIES = [
  { name: "unholy-matrimony", folder: "unholy-matrimony" },
  { name: "starlet",  folder: "starlet" },
  { name: "summerbreakers", folder: "summerbreakers" },
];

/* ---------- Series dropdown ---------- */
const ROOT = document.body.dataset.root || "";
document.querySelectorAll(".dropdown").forEach(dd => {
  const list = dd.querySelector(".dropdown-list");
  SERIES.forEach(s => {
    const li = document.createElement("li");
    li.innerHTML = `<a href="${ROOT}series/${s.folder}/">${s.name}</a>`;
    list.appendChild(li);
  });
  dd.querySelector("button").addEventListener("click", () => dd.classList.toggle("open"));
  document.addEventListener("click", e => { if (!dd.contains(e.target)) dd.classList.remove("open"); });
});

/* =========================================================
   AVA TANG — site interactions
   You don't need to edit this file. Photos are added in the HTML.
   ========================================================= */

/* ---------- 1. Fade photos in as they load ---------- */
document.querySelectorAll(".grid img").forEach(img => {
  if (img.complete) img.classList.add("loaded");
  img.addEventListener("load", () => img.classList.add("loaded"));
  img.addEventListener("error", () => img.classList.add("loaded"));
});

/* ---------- 2. Click a portfolio photo to see it big ---------- */
const gridPhotos = [...document.querySelectorAll(".grid img")];
if (gridPhotos.length) {
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.innerHTML = `
    <span class="lb-count"></span>
    <button class="lb-btn lb-close" aria-label="Close">×</button>
    <button class="lb-btn lb-prev" aria-label="Previous">‹</button>
    <img alt="">
    <button class="lb-btn lb-next" aria-label="Next">›</button>`;
  document.body.appendChild(lb);
  const big = lb.querySelector("img"), count = lb.querySelector(".lb-count");
  let i = 0;

  const show = n => {
    i = (n + gridPhotos.length) % gridPhotos.length;
    big.src = gridPhotos[i].src;
    big.alt = gridPhotos[i].alt;
    count.textContent = `${i + 1} / ${gridPhotos.length}`;
  };
  const close = () => { lb.classList.remove("open"); document.body.style.overflow = ""; };

  gridPhotos.forEach((img, n) => img.addEventListener("click", () => {
    show(n); lb.classList.add("open"); document.body.style.overflow = "hidden";
  }));
  lb.querySelector(".lb-close").onclick = close;
  lb.querySelector(".lb-prev").onclick = () => show(i - 1);
  lb.querySelector(".lb-next").onclick = () => show(i + 1);
  big.onclick = () => show(i + 1);
  lb.addEventListener("click", e => { if (e.target === lb) close(); });
  document.addEventListener("keydown", e => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") show(i + 1);
    if (e.key === "ArrowLeft") show(i - 1);
  });
  let tx = null;
  lb.addEventListener("touchstart", e => (tx = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", e => {
    if (tx !== null && Math.abs(e.changedTouches[0].clientX - tx) > 50) show(e.changedTouches[0].clientX < tx ? i + 1 : i - 1);
    tx = null;
  });
}

