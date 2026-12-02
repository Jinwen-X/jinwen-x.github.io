(() => {
  const controls = document.querySelector(".archive-controls");
  if (!controls) return;
  const search = controls.querySelector("input");
  const buttons = [...controls.querySelectorAll("[data-filter]")];
  const papers = [...document.querySelectorAll(".paper")];
  const years = [...document.querySelectorAll(".year-group")];
  const count = document.querySelector("#result-count");
  const empty = document.querySelector("#empty");
  const filterText = new Map(papers.map(p => [p, p.textContent.toLowerCase()]));
  let group = "all";

  function update() {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    for (const paper of papers) {
      paper.hidden = (group !== "all" && group !== paper.dataset.group) || !filterText.get(paper).includes(query);
      if (!paper.hidden) visible += 1;
    }
    for (const year of years) year.hidden = !year.querySelector(".paper:not([hidden])");
    for (const button of buttons) button.setAttribute("aria-pressed", String(group === button.dataset.filter));
    count.textContent = visible + (visible === 1 ? " work" : " works");
    empty.hidden = visible !== 0;
  }

  function resetFilters() {
    group = "all";
    search.value = "";
    update();
  }

  function openTarget() {
    const id = window.location.hash.slice(1);
    const target = document.getElementById(id);
    if (!target || !target.matches(".paper")) return;
    if (target.hidden) resetFilters();
    target.open = true;
    requestAnimationFrame(() => target.scrollIntoView({block: "start"}));
  }

  for (const button of buttons) button.addEventListener("click", () => { group = button.dataset.filter; update(); });
  search.addEventListener("input", update);
  document.querySelector("#reset").addEventListener("click", () => { resetFilters(); search.focus(); });
  window.addEventListener("hashchange", openTarget);
  controls.hidden = false;
  openTarget();
})();
