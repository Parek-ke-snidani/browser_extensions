function hideModal() {
  const modal = document.getElementById("ex1");
  if (modal && modal.classList.contains("modal")) {
    modal.style.display = "none";
    modal.remove(); // volitelně úplně odstraní z DOM
  }
}

// Spustí při načtení stránky
hideModal();

// Sleduje změny v DOM (např. když se modal objeví později)
const observer = new MutationObserver(() => {
  hideModal();
});

observer.observe(document.body, { childList: true, subtree: true });

// Volitelně: zablokuj událost kopírování, pokud ji stránka používá k aktivaci modalu
document.addEventListener("copy", (e) => {
  e.stopImmediatePropagation(); // zabrání jiným handlerům reagovat
}, true);
