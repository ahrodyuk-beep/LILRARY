const folders = Array.from(document.querySelectorAll(".folder-tab"));
const slots = [
  { top: "95px", zIndex: "10" },
  { top: "112px", zIndex: "20" },
  { top: "129px", zIndex: "30" },
  { top: "146px", zIndex: "40" },
];

function applySlot(folder, slotNumber) {
  const slot = slots[slotNumber - 1];
  folder.dataset.slot = String(slotNumber);
  folder.style.top = slot.top;
  folder.style.zIndex = slot.zIndex;
}

function setActive(folder) {
  folders.forEach((item) => {
    const isActive = item === folder;
    item.classList.toggle("is-active", isActive);

    const label = item.querySelector(".folder-tab__label");
    const content = item.querySelector(".folder-tab__content");
    if (label) {
      label.setAttribute("aria-pressed", String(isActive));
    }
    if (content) {
      content.hidden = !isActive;
    }
  });
}

function activateFolder(folder) {
  const activeFolder = folders.find((item) => item.classList.contains("is-active"));
  if (!activeFolder || activeFolder === folder) {
    setActive(folder);
    return;
  }

  const activeSlot = Number(activeFolder.dataset.slot);
  const selectedSlot = Number(folder.dataset.slot);

  applySlot(folder, activeSlot);
  applySlot(activeFolder, selectedSlot);
  setActive(folder);
}

folders.forEach((folder) => {
  applySlot(folder, Number(folder.dataset.slot));

  const label = folder.querySelector(".folder-tab__label");
  if (!label) {
    return;
  }

  label.addEventListener("click", () => activateFolder(folder));
  label.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      activateFolder(folder);
    }
  });
});
