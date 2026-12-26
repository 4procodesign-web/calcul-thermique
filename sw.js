// Mode hors ligne de la version en ligne : on affiche la copie locale tout de suite,
// puis on la met à jour en arrière-plan. Une nouvelle version apparaît à la deuxième ouverture.
const PREFIXE = "calcul-thermique-", CACHE = PREFIXE + "v1";
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.add("./")).then(() => self.skipWaiting())));
// Ne supprime que les anciens caches de cette application : d'autres peuvent partager la même adresse
self.addEventListener("activate", e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIXE) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.mode !== "navigate") return;
  // Seule l'application elle-même est concernée, pas les autres fichiers du dossier
  const page = new URL(e.request.url).pathname.replace(/index\.html$/, "");
  if (page !== new URL(self.registration.scope).pathname) return;
  const reseau = caches.open(CACHE).then(c => fetch("./", { cache: "no-cache" }).then(async r => { if (r.ok) await c.put("./", r.clone()); return r; }));
  e.waitUntil(reseau.catch(() => {}));
  e.respondWith(caches.open(CACHE).then(c => c.match("./")).then(r => r || reseau));
});
