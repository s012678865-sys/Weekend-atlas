const searchInput = document.querySelector("#destinationSearch");
const regionSelect = document.querySelector("#regionFilter");
const escapeItems = [...document.querySelectorAll(".escape-item")];
const resultsCount = document.querySelector("#resultsCount");
const emptyState = document.querySelector("#emptyState");
const savedCount = document.querySelector("#savedCount");

function filterEscapes() {
  const query = searchInput.value.trim().toLowerCase();
  const region = regionSelect.value;
  let visibleCount = 0;

  for (const item of escapeItems) {
    const matchesText = !query || item.dataset.search.includes(query);
    const matchesRegion = region === "all" || item.dataset.region === region;
    item.hidden = !(matchesText && matchesRegion);
    if (!item.hidden) visibleCount++;
  }

  resultsCount.textContent = `${visibleCount} ${visibleCount === 1 ? "escape" : "escapes"} to get lost in`;
  emptyState.hidden = visibleCount > 0;
}

function clearFilters() {
  searchInput.value = "";
  regionSelect.value = "all";
  filterEscapes();
  searchInput.focus();
}

searchInput.addEventListener("input", filterEscapes);
regionSelect.addEventListener("change", filterEscapes);
document.querySelector("#clearFilters").addEventListener("click", clearFilters);
document.querySelector("#emptyClear").addEventListener("click", clearFilters);

for (const button of document.querySelectorAll(".save-button")) {
  button.addEventListener("click", () => {
    button.setAttribute("aria-pressed", button.getAttribute("aria-pressed") !== "true");
    const count = document.querySelectorAll('.save-button[aria-pressed="true"]').length;
    savedCount.textContent = count;
    button.setAttribute("aria-label", `${button.getAttribute("aria-pressed") === "true" ? "Unsave" : "Save"} ${button.getAttribute("aria-label").replace(/^(Save|Unsave) /, "")}`);
  });
}