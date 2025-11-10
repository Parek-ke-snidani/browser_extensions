// Slovník náhrad (případně přidej víc)
const replacements = {
  "pobo": "Úplná blbost",
  "Google": "Your mama",
  "Filip Turek": "Mlátič žen a nácek"
};

// Nahrazuje text v textových nodech
function replaceTextInNode(node) {
  let text = node.nodeValue;
  for (const [original, replacement] of Object.entries(replacements)) {
    const regex = new RegExp(original, "gi"); // 'gi' = nezávislé na velikosti, všechny výskyty
    text = text.replace(regex, replacement);
  }
  node.nodeValue = text;
}

// Procházení všech textových uzlů
function walkAndReplace(rootNode) {
  const walker = document.createTreeWalker(
    rootNode,
    NodeFilter.SHOW_TEXT,
    null,
    false
  );

  let node;
  while ((node = walker.nextNode())) {
    replaceTextInNode(node);
  }
}

// První běh po načtení
walkAndReplace(document.body);

// Pozdější změny sledujeme pomocí MutationObserver
const observer = new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    for (const node of mutation.addedNodes) {
      if (node.nodeType === Node.TEXT_NODE) {
        replaceTextInNode(node);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        walkAndReplace(node);
      }
    }
  }
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});

// Opakovaná kontrola během prvních pár sekund (kvůli dynamickým stránkám)
for (let i = 1; i <= 5; i++) {
  setTimeout(() => {
    walkAndReplace(document.body);
  }, i * 1000);
}
