// Joy manzaralari. Haqiqiy rasmlar yig'ilguncha prototip uchun chizilgan illyustratsiyalar.
function scene(o) {
  const w = o.season === 'winter';
  const c = w
    ? { sky: o.glossy ? '#8fcdf0' : '#c3d0d6', far: '#8ea3ad', cap: '#fff', hill: '#dfe8ea', ground: '#f3f7f8', tree: '#31564f', lake: '#6f929c' }
    : { sky: '#39b6f2', far: '#5c87a8', cap: '#eef8ff', hill: '#4fae58', ground: '#7ccb55', tree: '#1e7a45', lake: '#10b8c4' };
  const tree = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 0h6v12h-6z" fill="#6b4a35"/><path d="M0-58L20-18H-20zM0-38L25 3H-25z" fill="${c.tree}"/>${w ? '<path d="M0-58L9-40l-8 4-9-3zM0-38l11 18-11 5-11-5z" fill="#fff"/>' : ''}</g>`;
  const cabin = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-38 0L0-72 38 0z" fill="#a4683c"/><path d="M-13 0v-28h26V0z" fill="#ffdf8a"/><path d="M-1 0v-28h2V0z" fill="#75452a"/><path d="M0-82L46 2H35L0-62-35 2h-11z" fill="${w ? '#fff' : '#5b3323'}"/></g>`;
  const hotel = () => {
    let win = '';
    for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++)
      win += `<path d="M${207 + i * 27} ${112 + r * 25}h17v15h-17z" fill="${o.worn && (i + r) % 4 === 0 ? '#59656a' : '#4d8fb0'}"/>`;
    return `<path d="M196 100h176v96H196z" fill="${o.worn ? '#c9c2b4' : '#fff6e4'}"/><path d="M188 92h192v10H188z" fill="${w ? '#fff' : '#d9653b'}"/>${win}${o.worn ? '<path d="M196 166l22 5-9 21h-13zM372 120l-14 8 5 16-8 12 17 9z" fill="#a39b8b"/>' : ''}`;
  };
  const water = { open: '#18c8dc', steam: '#36aebd', covered: '#77858a' }[o.pool];
  const pool = o.pool ? `<path d="M74 236h196l42 44H38z" fill="${w ? '#cfd9db' : '#fff1d6'}"/><path d="M84 242h178l30 32H54z" fill="${water}"/>` +
    (o.pool === 'covered' ? '<path d="M120 242l-22 32M160 242l-10 32M200 242l4 32M236 242l18 32" stroke="#5d6a6e" stroke-width="3"/><path d="M66 262q50-12 92 0t70 12H54z" fill="#e9eff0"/>' :
     o.pool === 'steam' ? '<path d="M110 250q-12-12 0-24t0-22M170 250q-12-12 0-24t0-22M230 250q-12-12 0-24t0-22" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/>' :
     '<path d="M100 252h44M180 262h60M120 267h30" stroke="#b9f5fa" stroke-width="4" stroke-linecap="round"/>') : '';
  const hue = ['#c43d4f', '#2d5d9b', '#e0a022', '#3d7d54', '#7b4b8e'];
  let people = '';
  for (let i = 0; i < (o.people || 0); i++) {
    const x = 24 + (i * 67) % 360, y = 214 + (i * 13) % 16;
    people += `<g transform="translate(${x} ${y})"><circle cy="-19" r="5" fill="#e8b48f"/><path d="M-6-13h12l2 16H-8z" fill="${hue[i % 5]}"/><path d="M-5 3h4v9h-4zM1 3h4v9H1z" fill="#2b3a40"/></g>`;
  }
  let snow = '';
  if (w && !o.glossy) for (let i = 0; i < 34; i++) snow += `<circle cx="${(i * 83) % 400}" cy="${(i * 47) % 290}" r="${1.5 + i % 3 * .7}" fill="#fff" class="flake"/>`;
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${o.alt}"><path d="M0 0h400v300H0z" fill="${c.sky}"/>` +
    (w && !o.glossy ? '<path d="M0 34q70-24 130 0t130-4 140 6V0H0z" fill="#aebdc4"/>' : '<circle cx="62" cy="44" r="22" fill="#ffd84d"/>') +
    `<path d="M-10 170L70 72l46 48 66-84 76 92 52-50 100 100z" fill="${c.far}"/><path d="M182 36l27 33-15 9-12-9-14 12-11-13zM70 72l18 19-12 7-8-7-9 6-6-5zM310 78l20 19-11 8-9-6-10 6-9-9z" fill="${c.cap}"/>` +
    `<path d="M0 158q90-34 190-6t210-14v162H0z" fill="${c.hill}"/>` +
    (o.lake ? `<path d="M0 168q110-12 210 2t190-4v34H0z" fill="${c.lake}"/>` : '') +
    `<path d="M0 192q120-16 220-6t180-4v118H0z" fill="${c.ground}"/>` +
    tree(22, 196, .9) + tree(172, 186, .7) +
    (o.house === 'hotel' ? hotel() + tree(48, 206, 1.1) : cabin(240, 204, 1) + cabin(334, 208, 1.15) + cabin(106, 198, .75) + tree(388, 212, 1.2)) +
    pool + people + snow + '</svg>';
}

// Bitta va'daning yaqindan olingan surati (isbot)
function shot(kind, ok, alt) {
  const art = {
    pool: ok
      ? '<path d="M0 0h160v120H0z" fill="#c9d8dc"/><path d="M0 38h160v82H0z" fill="#e9eff0"/><path d="M22 50h116l22 70H0z" fill="#36aebd"/><path d="M40 72h34M84 90h44M30 104h36" stroke="#b9f0f5" stroke-width="4" stroke-linecap="round"/><path d="M50 60q-9-10 0-20t0-18M84 60q-9-10 0-20t0-18M116 60q-9-10 0-20t0-18" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/>'
      : '<path d="M0 0h160v120H0z" fill="#b9c6cb"/><path d="M0 38h160v82H0z" fill="#e3e9ea"/><path d="M22 50h116l22 70H0z" fill="#77858a"/><path d="M48 50l-16 70M80 50v70M112 50l16 70" stroke="#5d6a6e" stroke-width="4"/><path d="M0 120q36-28 74-12t86 12z" fill="#fff"/>',
    room: ok
      ? '<path d="M0 0h160v120H0z" fill="#e7c79c"/><path d="M0 92h160v28H0z" fill="#8d5a36"/><path d="M96 14h46v38H96z" fill="#bfe0ee" stroke="#fff" stroke-width="5"/><path d="M14 46h8v60h-8z" fill="#5b3323"/><path d="M20 66h104v34H20z" fill="#fff"/><path d="M52 66h72v34H52z" fill="#0f7a80"/><path d="M26 58h24v14H26z" fill="#dcebec"/>'
      : '<path d="M0 0h160v120H0z" fill="#b5afa3"/><path d="M0 92h160v28H0z" fill="#6d6257"/><path d="M96 14h46v38H96z" fill="#8d9aa0" stroke="#d6d1c6" stroke-width="5"/><path d="M30 0l10 18-7 10 12 16M70 0l-6 14 8 9" fill="none" stroke="#7d766a" stroke-width="3"/><path d="M14 46h8v60h-8z" fill="#4b3a30"/><path d="M20 70q52 14 104 0v30H20z" fill="#cfc8ba"/><path d="M60 74q30 6 64-4v30H60z" fill="#7c6f7a"/>',
    clean: ok
      ? '<path d="M0 0h160v120H0z" fill="#d6ecec"/><path d="M0 40h160M0 80h160M40 0v120M80 0v120M120 0v120" stroke="#fff" stroke-width="3"/><path d="M34 84h92v18H34z" fill="#fff"/><path d="M40 66h80v18H40z" fill="#7cc4c6"/><path d="M46 48h68v18H46z" fill="#fff"/><path d="M34 102h92v6H34z" fill="#0a5a60"/>'
      : '<path d="M0 0h160v120H0z" fill="#bdbdae"/><path d="M0 40h160M0 80h160M40 0v120M80 0v120M120 0v120" stroke="#8c8a78" stroke-width="3"/><path d="M52 60q8-24 34-14t14 30-34 14-14-30z" fill="#8a7a56"/><circle cx="122" cy="34" r="9" fill="#8a7a56"/><path d="M0 120q14-34 40 0z" fill="#746a50"/>',
    parking: '<path d="M0 0h160v120H0z" fill="#dfe8ea"/><path d="M0 34h160v86H0z" fill="#76848a"/><path d="M40 34L24 120M80 34v86M120 34l16 86" stroke="#fff" stroke-width="4"/><path d="M44 72l6-16h20l6 16v22H44z" fill="#c43d4f"/><path d="M52 60h16l4 12H48z" fill="#d9eef5"/><path d="M48 92h8v8h-8zM66 92h8v8h-8z" fill="#222c30"/>',
    sled: '<path d="M0 0h160v120H0z" fill="#b5cad3"/><path d="M0 40Q80 20 160 92v28H0z" fill="#fff"/><path d="M18 42Q84 34 150 100" fill="none" stroke="#c9dbe0" stroke-width="9"/><g transform="rotate(27 92 66)"><path d="M66 66h52" stroke="#a4683c" stroke-width="7" stroke-linecap="round"/><path d="M62 76h56q10 0 8-12" fill="none" stroke="#5b3323" stroke-width="4" stroke-linecap="round"/></g>'
  }[kind];
  return `<svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${alt}">${art}</svg>`;
}
