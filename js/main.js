// Rosaleigh — page scripts
{
  const items = [
    ['PDRN','Skin regeneration<br>&amp; repair'],
    ['Exosomes','Cellular renewal<br>&amp; skin resilience'],
    ['Ceramides','Barrier support<br>&amp; lasting hydration'],
    ['Retinal','Smoother, firmer<br>&amp; more even skin'],
    ['NMN','Cellular energy<br>&amp; visible vitality'],
    ['Peptides','Collagen support<br>&amp; skin resilience']
  ];
  const ing = document.getElementById('ing');
  if (ing) ing.innerHTML = items.map(([n,d],i) =>
    `<li><img src="assets/images/ingredient-${n.toLowerCase()}.webp" alt="${n} ingredient" loading="lazy"><h3>${n}</h3><p>${d}</p></li>`).join('');

  const b = document.getElementById('burger'), m = document.getElementById('menu');
  if (b && m) b.addEventListener('click', () => {
    const open = m.classList.toggle('open');
    b.setAttribute('aria-expanded', open);
  });
  if (m) m.addEventListener('click', e => { if (e.target.tagName === 'A') { m.classList.remove('open'); b.setAttribute('aria-expanded', false); } });

  // Bag counter shared by every page (kept in this browser only)
  const KEY = 'rosaleigh-bag';
  const read = () => { try { return parseInt(localStorage.getItem(KEY), 10) || 0; } catch (e) { return 0; } };
  const show = n => document.querySelectorAll('.icons .count').forEach(c => {
    c.textContent = n;
    const a = c.closest('a'); if (a) a.setAttribute('aria-label', 'Bag, ' + n + (n === 1 ? ' item' : ' items'));
  });
  window.RosaleighBag = {
    add(q) { const n = read() + q; try { localStorage.setItem(KEY, n); } catch (e) {} show(n); }
  };
  show(read());
}
