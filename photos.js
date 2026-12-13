// Namuna suratlar: Unsplash (bepul litsenziya). Haqiqiy maskanlar suratlari emas.
// now / ad: bugungi va reklama surati. vows: 5 ta va'daning isboti, app.js dagi tartibda (narxda surat yo'q).
const PHOTOS = {
  tog: { ad: '1638985787285-46f05ff063f2', now: '1578222784726-7e10e19e00f9', vows: ['1646780257605-39d2ba5f004e', '1727706572437-4fcda0cbd66f', '1789121274502-84fe89234993', '1767545066603-ae917e13f6b8'] },
  archa: { ad: '1577138565420-9780b78b0ee1', now: '1550503736-c1a2c9033c03', vows: ['1767798426108-215be29507cc', '1795460024710-9bc66a4258ce', '1664917555352-f3f66e57ccc2', '1769311488008-939eb9de2869'] },
  kok: { ad: '1619688137428-851529e61a0f', now: '1511489731872-324afc650052', vows: ['1764911703843-ab1547450636', '1574790413799-c2a5a4ba4d02', '1646974400439-8472d58bb19e', '1676177698161-d9cc5fa210e0'] },
  zumrad: { ad: '1572331165267-854da2b10ccc', now: '1710526418295-c520e6a1781d', vows: ['1646178767716-2288d0db4128', '1775595224318-83ad712fe52e', '1767385734289-527ca5b95d37', '1613214759287-f9afdbc7b212'] }
};
const photoUrl = (id, w) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;
const photo = (id, alt, w = 900, eager) => `<img src="${photoUrl(id, w)}" srcset="${photoUrl(id, Math.round(w / 2))} ${Math.round(w / 2)}w, ${photoUrl(id, w)} ${w}w, ${photoUrl(id, w * 2)} ${w * 2}w" sizes="(min-width: 900px) ${w}px, 100vw" alt="${alt}" ${eager ? '' : 'loading="lazy"'}>`;
