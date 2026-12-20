/* 공통 유틸 + 헤더 스크롤 효과 */

// 요소 만들기: el("div", { class: "a" }, [자식...])
function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === undefined || value === null || value === false) continue;
    if (key === "class") node.className = value;
    else if (key === "text") node.textContent = value;
    else node.setAttribute(key, value);
  }
  for (const child of [].concat(children)) {
    if (child) node.append(child);
  }
  return node;
}

// 이미지가 있으면 <img>, 없으면 회색 자리표시(아이콘)
const PLACEHOLDER_ICON =
  '<svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">' +
  '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>';

function media(src, alt, className) {
  const box = el("div", { class: `media ${className || ""}`.trim() });
  if (src) {
    box.append(el("img", { src, alt: alt || "", loading: "lazy" }));
  } else {
    box.classList.add("is-empty");
    box.innerHTML = PLACEHOLDER_ICON;
  }
  return box;
}

// 헤더: 스크롤하면 흰 배경
(function headerOnScroll() {
  const header = document.getElementById("siteHeader");
  if (!header || header.classList.contains("is-solid")) return;
  const update = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
  update();
  window.addEventListener("scroll", update, { passive: true });
})();

// 화면에 들어올 때 살짝 떠오르는 효과
function revealOnScroll(root = document) {
  const items = root.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((n) => n.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -10% 0px" }
  );
  items.forEach((n) => io.observe(n));
}
