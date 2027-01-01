// Reicht den zuletzt gelesenen Stand an die Künstlerübersicht weiter.
if (location.pathname.includes("/kuenstler/")) {
  const send = suno => suno && window.postMessage({ obrSuno: suno }, location.origin);
  chrome.storage.local.get("suno", d => send(d.suno));
  chrome.storage.onChanged.addListener(c => c.suno && send(c.suno.newValue));
}
