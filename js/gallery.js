/*
  Photos come from images/manifest.js, which is generated from the photo library.
  Each page reads its own list: images/<page>/thumbs/NNN.jpg for the grid,
  images/<page>/NNN.jpg for the full-screen viewer.
*/
{
  const page = document.body.dataset.gallery;
  const all = (window.GALLERIES && window.GALLERIES[page]) || [];
  const grid = document.getElementById("grid");
  let shown = all;

  const render = () => {
    grid.textContent = "";
    shown.forEach((p, i) => {
      const b = document.createElement("button");
      b.className = "tile";
      b.type = "button";
      b.dataset.i = i;
      b.setAttribute("aria-label", `Open photo ${i + 1}`);
      const img = document.createElement("img");
      img.src = `../images/${page}/thumbs/${p.f}`;
      img.alt = "";
      img.loading = i < 12 ? "eager" : "lazy";
      img.decoding = "async";
      b.appendChild(img);
      grid.appendChild(b);
    });
  };
  render();

  // Filters (Color and Film pages)
  const filters = document.querySelectorAll(".filters button");
  filters.forEach((btn) => btn.addEventListener("click", () => {
    const f = btn.dataset.f;
    filters.forEach((o) => o.setAttribute("aria-pressed", o === btn));
    shown = f ? all.filter((p) => p.t === f) : all;
    render();
  }));

  // Mobile menu
  const top = document.querySelector(".top");
  const btn = document.querySelector(".menu-btn");
  btn.addEventListener("click", () => {
    const open = top.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
    btn.textContent = open ? "Close" : "Menu";
  });

  // Lightbox
  const lb = document.getElementById("lb");
  const lbImg = lb.querySelector("img");
  const count = lb.querySelector(".count");
  let cur = 0;
  const show = (i) => {
    cur = (i + shown.length) % shown.length;
    lbImg.src = `../images/${page}/${shown[cur].f}`;
    count.textContent = `${cur + 1} / ${shown.length}`;
  };
  const close = () => { lb.classList.remove("on"); document.body.style.overflow = ""; };

  grid.addEventListener("click", (e) => {
    const t = e.target.closest(".tile");
    if (!t) return;
    show(+t.dataset.i);
    lb.classList.add("on");
    document.body.style.overflow = "hidden";
  });
  lb.querySelector(".x").addEventListener("click", close);
  lb.querySelector(".prev").addEventListener("click", () => show(cur - 1));
  lb.querySelector(".next").addEventListener("click", () => show(cur + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("on")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "ArrowRight") show(cur + 1);
  });

  document.getElementById("yr").textContent = new Date().getFullYear();
}
