/* 入口の「動く壁」：9本の予告（3.5秒・無音・1本120KBほど）を同時に回す。
 * 動きを減らす設定・データ節約の時は表紙の絵のまま。画面の外に出たら止める。 */
(() => {
  const wall = document.querySelector(".wall");
  if (!wall) return;
  const num = wall.querySelector(".wall-num");
  const G = window.MOTION_GALLERY;
  if (num && G && Array.isArray(G.items)) num.textContent = G.items.filter((g) => !g.hidden).length;
  const off = matchMedia("(prefers-reduced-motion: reduce)").matches || !!(navigator.connection && navigator.connection.saveData);
  if (off) return;
  const vids = [...wall.querySelectorAll("video[data-src]")].filter((v) => v.offsetParent !== null);
  const start = (v, i) => setTimeout(() => {
    if (!v.getAttribute("src")) v.src = v.dataset.src;
    const p = v.play();
    if (p && p.then) p.then(() => v.parentElement.classList.add("on")).catch(() => {});
  }, i * 110);
  if (!("IntersectionObserver" in window)) { vids.forEach(start); return; }
  let live = false;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !live) { live = true; vids.forEach(start); }
    else if (!e.isIntersecting && live) { live = false; vids.forEach((v) => v.pause()); }
  }, { threshold: 0.05 }).observe(wall);
})();
