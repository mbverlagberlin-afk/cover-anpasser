// Liest nur die sichtbare Albenliste (Titel und Songzahl). Ändert nichts bei Suno und sendet nichts ins Internet.
let last = "";
setInterval(() => {
  if (!location.pathname.startsWith("/me/albums")) { last = ""; return; }
  const me = (document.querySelector('a[href^="/@"]')?.getAttribute("href") || "").slice(2);
  if (!me) return;
  const found = {};
  for (const a of document.querySelectorAll('a[href^="/album/"]')) {
    const title = a.textContent.trim();
    if (!title) continue;
    let card = a;
    while (card.parentElement && !/\d+\s+songs?/.test(card.textContent)) card = card.parentElement;
    const rest = card.textContent.replace(title, ""), n = rest.match(/(\d+)\s+songs?/);
    if (n && rest.includes(me)) found[a.getAttribute("href").slice(7)] = [title, +n[1]];
  }
  const list = Object.entries(found).map(([id, [t, n]]) => [id, t, n]);
  const now = JSON.stringify(list);
  if (!list.length || now === last) return;
  last = now;
  chrome.storage.local.set({ suno: { stand: Date.now(), list } });
}, 2000);
