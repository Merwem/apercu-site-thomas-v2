(() => {
  const regles = {
    nom: v => /\p{L}/u.test(v) ? '' : 'Indiquez votre nom.',
    ville: v => /[\p{L}\d]/u.test(v) ? '' : 'Indiquez la ville du chantier.',
    tel: v => {
      if (!v.trim()) return 'Indiquez votre numéro de téléphone.';
      const n = (v.trim().startsWith('+') ? '+' : '') + v.replace(/\D/g, ''), fr = n.replace(/^(?:\+33|0033|33)0?(?=[1-9]\d{8}$)/, '0');
      return !/\p{L}/u.test(v) && (/^0[1-9]\d{8}$/.test(fr) || /^(?:\+|00)(?!33)[1-9]\d{7,14}$/.test(n)) ? '' : 'Vérifiez le numéro : 10 chiffres, ou l’indicatif du pays avec un +.';
    },
  };
  const verifier = c => {
    const m = regles[c.dataset.regle](c.value);
    document.getElementById('e-' + c.id).textContent = m;
    c.setAttribute('aria-invalid', String(!!m));
    return !m;
  };
  document.querySelectorAll('form').forEach(f => {
    const aVerifier = [...f.querySelectorAll('[data-regle]')];
    aVerifier.forEach(c => {
      c.addEventListener('blur', () => { if (c.value.trim()) verifier(c); });
      c.addEventListener('input', () => { if (c.getAttribute('aria-invalid') === 'true') verifier(c); });
    });
    f.addEventListener('submit', e => {
      e.preventDefault();
      const faux = aVerifier.filter(c => !verifier(c));
      if (faux.length) { faux[0].focus({ preventScroll: true }); faux[0].closest('.champ').scrollIntoView({ block: 'center' }); return; }
      const lignes = new Map();
      [...f.elements].forEach(c => {
        if (!c.name || (c.type === 'checkbox' && !c.checked) || !c.value.trim()) return;
        lignes.set(c.dataset.nom, [lignes.get(c.dataset.nom), c.value.trim()].filter(Boolean).join(', '));
      });
      const fini = document.createElement('div'), titre = document.createElement('h2'), p = document.createElement('p'), dl = document.createElement('dl'), b = document.createElement('button');
      fini.className = 'fini ' + f.className; titre.tabIndex = -1; titre.textContent = 'Le formulaire fonctionne';
      p.textContent = 'Ce site est une ébauche : rien n’a été envoyé. Voici ce que Thomas recevra.';
      lignes.forEach((v, k) => { const d = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd'); dt.textContent = k; dd.textContent = v; d.append(dt, dd); dl.append(d); });
      b.type = 'button'; b.textContent = 'Refaire un essai';
      b.addEventListener('click', () => { fini.remove(); f.hidden = false; f.reset(); aVerifier[0].focus(); });
      fini.append(titre, p, dl, b); f.hidden = true; f.after(fini);
      titre.focus({ preventScroll: true }); titre.scrollIntoView({ block: 'start' });
    });
    f.querySelectorAll('button').forEach(b => { b.disabled = false; });
  });
  // devis.html?travaux=peinture coche la bonne case
  const cle = new URLSearchParams(location.search).get('travaux');
  document.querySelectorAll('[data-cle]').forEach(c => { if (c.dataset.cle === cle) c.checked = true; });
  const tiroir = document.querySelector('.tiroir');
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && tiroir.open) { tiroir.open = false; tiroir.querySelector('summary').focus(); } });
  tiroir.addEventListener('focusout', e => { if (e.relatedTarget && !tiroir.contains(e.relatedTarget)) tiroir.open = false; });
  document.addEventListener('click', e => { if (!tiroir.contains(e.target)) tiroir.open = false; });
})();
