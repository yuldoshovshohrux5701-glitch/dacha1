'use strict';
// Xarita: Leaflet + OpenStreetMap. Joylar namuna, nuqtalar data.js dagi lat/lng.
let map = null;

const pin = p => L.divIcon({
  className: '',
  html: `<span class="map-pin ${score(p) < 50 ? 'low' : ''}"><b>${score(p)}</b></span>`,
  iconSize: [40, 40], iconAnchor: [20, 46], popupAnchor: [0, -42]
});
const popup = p => `<div class="map-pop"><b>${esc(p.name)}</b><span class="soft">${t(p.area)} · ${som(p.price)} / ${t('kecha')}</span>
  <span>${t('Ishonch balli {0}', '')}${num(p)}</span><button class="btn" data-go="place/${p.id}">${t('Batafsil')}</button></div>`;

function unmountMap() { if (map) { map.remove(); map = null; } }

// list: topilgan joylar, single: bitta joy sahifasi
function mountMap(places, single) {
  unmountMap();
  const box = document.getElementById('map');
  if (!box) return;
  if (!window.L) { box.innerHTML = `<p class="map-off">${t('Xarita yuklanmadi. Internetni tekshiring.')}</p>`; return; }
  const list = places.filter(p => p.lat && p.lng), at = p => [p.lat, p.lng];
  map = L.map(box, { scrollWheelZoom: false });
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);
  list.forEach(p => {
    const m = L.marker(at(p), { icon: pin(p), title: p.name, alt: `${p.name}, ${score(p)}` }).addTo(map);
    if (!single) m.bindPopup(popup(p));
  });
  if (single && list[0]) map.setView(at(list[0]), 11);
  else if (list.length) map.fitBounds(L.latLngBounds(list.map(at)), { padding: [50, 50], maxZoom: 12 });
  else map.setView([41.6, 70.0], 10);
}
