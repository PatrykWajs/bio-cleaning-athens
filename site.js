// Job list on the home page: counts become the message on the contact page.
(() => {
  const one = { sofa: n => n + (n === 1 ? ' θέση καναπέ' : ' θέσεις καναπέ'), bed: n => n + (n === 1 ? ' στρώμα' : ' στρώματα'), rug: n => n + (n === 1 ? ' χαλί' : ' χαλιά') };
  const job = document.querySelector('[data-job]');
  if (job) {
    const go = job.querySelector('[data-go]'), base = go.getAttribute('href'), n = {};
    job.querySelectorAll('[data-item]').forEach(li => {
      const k = li.dataset.item, out = li.querySelector('output'), [less, more] = li.querySelectorAll('button');
      n[k] = 0;
      const set = d => {
        n[k] = Math.max(0, Math.min(20, n[k] + d)); out.textContent = n[k]; less.disabled = n[k] === 0; more.disabled = n[k] === 20;
        const q = Object.keys(n).filter(x => n[x]).map(x => x + '=' + n[x]).join('&'); go.href = base + (q ? '?' + q : '');
        if (d) document.querySelectorAll('[data-pic]').forEach(p => p.classList.toggle('on', p.dataset.pic === k));
      };
      less.onclick = () => set(-1); more.onclick = () => set(1); li.querySelector('.step').hidden = false; set(0);
    });
  }
  const msg = document.querySelector('[data-msg]');
  if (msg) {
    const q = new URLSearchParams(location.search), area = document.querySelector('[data-area]'); let typed = false;
    const list = Object.keys(one).filter(k => +q.get(k) > 0).map(k => one[k](Math.min(20, parseInt(q.get(k), 10))));
    const write = () => { if (typed) return; msg.value = 'Γεια σας, θέλω προσφορά για βιολογικό καθαρισμό στο σπίτι.\n\nΤι θέλω να καθαριστεί: ' + (list.join(', ') || '') + '\nΠεριοχή: ' + area.value + '\nΛεκέδες ή οσμές: \nΜέρες που με βολεύουν: \n\nΣτέλνω και φωτογραφίες.'; links(); };
    const links = () => document.querySelectorAll('[data-sms]').forEach(a => { a.href = 'sms:' + a.dataset.sms + '?&body=' + encodeURIComponent(msg.value); });
    msg.oninput = () => { typed = true; links(); }; area.onchange = write; write();
    const b = document.querySelector('[data-copy]'), say = document.querySelector('[data-said]'); b.hidden = false;
    b.onclick = async () => { try { await navigator.clipboard.writeText(msg.value); say.textContent = 'Το μήνυμα αντιγράφηκε.'; } catch { msg.select(); say.textContent = 'Επιλέξτε «Αντιγραφή» από το μενού της συσκευής σας.'; } };
  }
})();
