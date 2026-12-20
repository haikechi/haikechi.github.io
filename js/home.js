/* 메인: WORK / PERSONAL 목록 그리기 */

function projectCard(project) {
  return el("a", { class: "project-card reveal", href: `detail.html#${project.id}` }, [
    media(project.thumbnail, project.title, "project-thumb"),
    el("h3", { class: "project-title", text: project.title }),
  ]);
}

// data.js 에 적힌 순서대로 전부 한 목록에 보여줌 (업무/개인 구분 없이)
function renderList(containerId) {
  const box = document.getElementById(containerId);
  if (!box) return;
  if (PROJECTS.length === 0) {
    box.append(el("p", { class: "empty-note", text: "아직 등록된 작업이 없어요." }));
    return;
  }
  PROJECTS.forEach((p) => box.append(projectCard(p)));
}

renderList("projectList");
revealOnScroll();
