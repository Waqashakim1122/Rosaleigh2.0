// Rosaleigh — Shop All page
// Edit the product list below: names, categories, sizes, prices and photos.
{
  const products = [
    { id: 'radiance-aqua-cream',    name: 'Radiance+ Aqua de Face Cream', cat: 'Moisturisers', size: '30g',   price: 68, badge: 'Bestseller',
      desc: 'A weightless, hydrating cream for a fresh and luminous finish.' },
    { id: 'radiance-nourish-cream', name: 'Radiance+ Nourish Cream',      cat: 'Moisturisers', size: '50ml',  price: 82, badge: '',
      desc: 'A rich, cushioning cream for firmer, more resilient-looking skin.' },
    { id: 'egf-fusion-serum',       name: 'EGF Fusion Serum',             cat: 'Serums',       size: '30ml',  price: 95, badge: 'New',
      desc: 'A concentrated serum for smoother, renewed-looking skin.' },
    { id: 'signature-cream',        name: 'Rosaleigh Signature Cream',    cat: 'Moisturisers', size: '50ml',  price: 74, badge: '',
      desc: 'An everyday cream that supports the skin barrier for lasting comfort.' },
    { id: 'heritage-balm',          name: 'Heritage Tallow Balm',         cat: 'Balms',        size: '60ml',  price: 48, badge: '',
      desc: 'A traditional, deeply nourishing balm inspired by British heritage.' },
    { id: 'cleansing-balm',         name: 'Silk Cleansing Balm',          cat: 'Balms',        size: '100ml', price: 42, badge: '',
      desc: 'Melts away make-up and impurities, leaving skin soft and comfortable.' }
  ];

  const cats = ['All', ...new Set(products.map(p => p.cat))];
  let cat = 'All', sort = 'featured';
  const $ = id => document.getElementById(id);
  const gbp = n => '£' + n.toFixed(2);

  const heart = '<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/></svg>';
  const arrow = '<svg viewBox="0 0 18 10" fill="none" stroke="currentColor"><path d="M0 5h17M13 1l4 4-4 4"/></svg>';

  $('chips').innerHTML = cats.map(c =>
    `<button type="button" data-cat="${c}" aria-pressed="${c === cat}">${c}</button>`).join('');

  function render() {
    let list = products.filter(p => cat === 'All' || p.cat === cat);
    if (sort === 'low') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'high') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'az') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    $('count').textContent = list.length + (list.length === 1 ? ' product' : ' products');
    $('grid').innerHTML = list.length ? list.map(p => `
      <li class="card">
        <div class="pic">
          <img src="assets/images/product-${p.id}.jpg" alt="${p.name}" loading="lazy">
          ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
          <button type="button" class="wish" data-wish="${p.id}" aria-pressed="false" aria-label="Add ${p.name} to wishlist">${heart}</button>
        </div>
        <div class="body">
          <p class="cat">${p.cat}</p>
          <h3>${p.name}</h3>
          <p class="desc">${p.desc}</p>
          <div class="meta"><span class="price">${gbp(p.price)}</span><span class="size">${p.size}</span></div>
          <button type="button" class="btn caps add" data-add="${p.id}">Add to Bag ${arrow}</button>
        </div>
      </li>`).join('') : '<li class="empty">No products in this category yet.</li>';
  }

  $('chips').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    cat = b.dataset.cat;
    $('chips').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    render();
  });
  $('sort').addEventListener('change', e => { sort = e.target.value; render(); });

  let timer;
  function toast(msg) {
    const t = $('toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(timer); timer = setTimeout(() => t.classList.remove('show'), 2400);
  }

  $('grid').addEventListener('click', e => {
    const add = e.target.closest('[data-add]');
    if (add) {
      const p = products.find(x => x.id === add.dataset.add);
      window.RosaleighBag?.add(1);
      toast(p.name + ' added to your bag');
    }
    const w = e.target.closest('[data-wish]');
    if (w) w.setAttribute('aria-pressed', w.getAttribute('aria-pressed') !== 'true');
  });

  render();
}
