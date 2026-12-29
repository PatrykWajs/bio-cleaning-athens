// Cookie choice. Google Analytics loads only after "Αποδοχή", and only when data-ga holds a measurement ID.
(() => {
  const box = document.querySelector('[data-ck]'); if (!box) return;
  const KEY = 'mb-cookies', DAYS = 180, ga = /^G-[A-Z0-9]+$/.test(box.dataset.ga) ? box.dataset.ga : ''; let back = null, now = null;
  const read = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); return v && Date.now() - v.t < DAYS * 864e5 ? v.ok : null; } catch { return null; } };
  const load = () => {
    if (!ga || window.gtag) return;
    window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    gtag('js', new Date()); gtag('config', ga, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ga; document.head.append(s);
  };
  const clear = () => {
    const h = location.hostname.split('.');
    document.cookie.split('; ').map(c => c.split('=')[0]).filter(n => /^_ga(_|$)/.test(n)).forEach(n => {
      document.cookie = n + '=; Max-Age=0; path=/';
      for (let i = 0; i < h.length - 1; i++) document.cookie = n + '=; Max-Age=0; path=/; domain=.' + h.slice(i).join('.');
    });
  };
  const show = from => { back = from || null; box.hidden = false; box.querySelector('[data-ck-now]').textContent = now === null ? '' : now ? 'Τώρα ισχύει: αποδοχή.' : 'Τώρα ισχύει: απόρριψη.'; if (from) box.querySelector('button').focus(); };
  const choose = ok => {
    now = ok; try { localStorage.setItem(KEY, JSON.stringify({ ok, t: Date.now() })); } catch {}
    box.hidden = true; if (back) back.focus();
    if (ok) load(); else { const ran = !!window.gtag; if (ga) window['ga-disable-' + ga] = true; clear(); if (ran) location.reload(); }
  };
  box.querySelector('[data-ck-no]').onclick = () => choose(false); box.querySelector('[data-ck-yes]').onclick = () => choose(true);
  document.addEventListener('click', e => { const o = e.target.closest('[data-ck-open], a[href$="#cookies"]'); if (o) { e.preventDefault(); show(o); } });
  now = read(); if (now === null) show(); else if (now) load();
})();
