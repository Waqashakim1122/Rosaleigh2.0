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
  document.getElementById('ing').innerHTML = items.map(([n,d],i) =>
    `<li><img src="assets/images/ingredient-${n.toLowerCase()}.png" alt="${n} ingredient" loading="lazy"><h3>${n}</h3><p>${d}</p></li>`).join('');

  const b = document.getElementById('burger'), m = document.getElementById('menu');
  b.addEventListener('click', () => {
    const open = m.classList.toggle('open');
    b.setAttribute('aria-expanded', open);
  });
  m.addEventListener('click', e => { if (e.target.tagName === 'A') { m.classList.remove('open'); b.setAttribute('aria-expanded', false); } });
}
