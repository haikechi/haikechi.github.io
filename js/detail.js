/* 상세페이지: 주소 끝 #이름 으로 프로젝트를 찾아서 그리기
   원본 이미지를 자르지 않고 원래 비율 그대로 크게 보여줘요. */

const root = document.getElementById("detail");
// 주소 끝 #work-1 처럼 붙은 이름으로 프로젝트를 찾아요 (예전 ?id= 주소도 지원)
function currentId() {
  return decodeURIComponent(location.hash.slice(1)) || new URLSearchParams(location.search).get("id") || "";
}

// 원본 이미지 한 장 (누르면 새 탭에서 원본 크기로 열림)
function artwork(src, alt, className = "") {
  if (!src) return null;
  return el("figure", { class: `artwork ${className}`.trim() },
    el("button", { type: "button", class: "artwork-zoom", "data-src": src, "aria-label": "원본 크게 보기" },
      el("img", { src, alt: alt || "", decoding: "async" })
    )
  );
}

// 이미지가 비어 있는 칸은 아예 그리지 않음
function block(b, title) {
  const list = [].concat(b.src || []).filter(Boolean);
  switch (b.type) {
    case "image":
      // full: true 이면 작은 이미지도 본문 너비에 꽉 맞춤
      return list[0] ? el("div", { class: `container block reveal${b.full ? " is-full" : ""}` }, artwork(list[0], title)) : null;
    case "row": {
      // 여러 장을 같은 높이로 나란히 (각 이미지 비율만큼 폭을 나눠 가짐)
      if (!list.length) return null;
      const r = b.ratio || [];
      return el("div", { class: "container block art-row reveal" },
        list.map((s, i) => {
          const f = artwork(s, title);
          f.style.flex = `${r[i] || 1} 1 0`;
          return f;
        }));
    }
    case "wide":
      return list[0] ? el("div", { class: "container block reveal" }, media(list[0], title, "ratio-wide")) : null;
    case "pair":
      return list.length ? el("div", { class: "container block grid-2 reveal" }, list.map((s) => media(s, title, "ratio-tall"))) : null;
    case "triple":
      return list.length ? el("div", { class: "container block grid-3 reveal" }, list.map((s) => media(s, title, "ratio-portrait"))) : null;
    case "bleed":
      return list[0] ? el("div", { class: "block block-bleed reveal" }, media(list[0], title, "ratio-bleed")) : null;
    case "statement":
      return b.text ? el("div", { class: "container statement reveal" }, [
        el("p", { class: "statement-text", text: b.text }),
        b.sub ? el("p", { class: "statement-sub", text: b.sub }) : null,
      ]) : null;
    default:
      return null;
  }
}

function renderDetail(p) {
  document.title = `${p.title} — WOO HEEWON`;
  const src = p.cover || p.thumbnail;
  const extra = (p.blocks || DEFAULT_BLOCKS).map((b) => block(b, p.title)).filter(Boolean);

  const parts = [
    // ① 원본 작품
    el("section", { class: "artwork-stage" },
      src ? artwork(src, p.title, "artwork-main") : media("", p.title, "ratio-cover")
    ),

    // ② 제목 · 유형 · 소개
    el("section", { class: "container project-head" }, [
      el("div", { class: "project-head-title" }, [
        el("h1", { text: p.title }),
        p.subtitle ? el("p", { class: "project-subtitle", text: p.subtitle }) : null,
      ]),
      el("div", { class: "project-head-meta" }, [
        el("dl", { class: "meta-type" }, [
          el("dt", { text: "유형" }),
          el("dd", { text: CATEGORY_LABEL[p.category] || "" }),
        ]),
        p.description ? el("p", { class: "project-desc", text: p.description }) : null,
      ]),
    ]),

    // ③ 추가 이미지 (있을 때만)
    extra.length ? el("div", { class: "blocks" }, extra) : null,

    // ④ 목록으로
    el("div", { class: "back-wrap" },
      el("a", { class: "btn-outline", href: "index.html#work", text: "← 목록으로" })
    ),
  ];
  root.append(...parts.filter(Boolean));   // 비어 있는 칸(null)은 빼고 붙이기
  revealOnScroll(root);
}

// 그림을 누르면 화면 가득 크게 보기 (배경이나 Esc 를 누르면 닫힘)
const viewer = el("div", { class: "viewer", hidden: "hidden", role: "dialog", "aria-label": "원본 보기" },
  el("img", { alt: "" }));
document.body.append(viewer);
const closeViewer = () => { viewer.hidden = true; document.body.style.overflow = ""; };
document.addEventListener("click", (e) => {
  const z = e.target.closest(".artwork-zoom");
  if (z) {
    viewer.querySelector("img").src = z.dataset.src;
    viewer.hidden = false;
    document.body.style.overflow = "hidden";
  } else if (e.target.closest(".viewer")) closeViewer();
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeViewer(); });

function render() {
  const id = currentId();
  const project = PROJECTS.find((p) => p.id === id) || (id ? null : PROJECTS[0]);
  root.replaceChildren();
  closeViewer();
  window.scrollTo(0, 0);
  if (project) renderDetail(project);
  else showNotFound();
}

function showNotFound() {
  root.append(
    el("section", { class: "container not-found" }, [
      el("p", { text: "작업을 찾을 수 없어요." }),
      el("a", { class: "btn-outline", href: "index.html", text: "← 메인으로" }),
    ])
  );
}

render();
window.addEventListener("hashchange", render);
