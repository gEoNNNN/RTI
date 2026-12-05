import React, { useEffect, useState } from 'react';
import { imgUrl } from '../data/helpers';
import productsRo from '../data/products.json';
import productsRu from '../data/ru/products.json';
import productsEn from '../data/en/products.json';
import catsRo from '../data/categories.json';
import { useLang, useTo, pick } from '../lang';

// Static category pages ship the first 16 cards from the live site. The rest of
// the category tree lives in products.json — render it here and let the page's
// "Mai multe" button reveal it (the button was a dead control before).
export default function LoadMoreProducts({ slug }) {
  const lang = useLang();
  const to = useTo();
  const products = pick(lang, productsRo, productsRu, productsEn);
  const cats = Array.isArray(catsRo) ? catsRo : Object.values(catsRo || {});
  const [open, setOpen] = useState(false);
  const [extras, setExtras] = useState([]);

  useEffect(() => {
    const cat = cats.find((c) => c.slug === slug);
    if (!cat) { setExtras([]); return; }
    const ids = new Set([cat.id]);
    cats.filter((c) => c.parent === cat.id).forEach((c) => ids.add(c.id));
    const norm = (v) => (v || '').replace(/\s+/g, ' ').trim();
    const shown = new Set(
      [...document.querySelectorAll('.products-list .product-card__name a')].map((a) => norm(a.textContent))
    );
    setExtras(
      Object.values(products)
        .filter((p) => ids.has(p.category))
        .filter((p) => !shown.has(norm(p.title)))
    );
  }, [slug, lang]);

  useEffect(() => {
    const pag = document.querySelector('.products-view__pagination');
    if (!pag) return undefined;
    const btn = pag.querySelector('.load-more');
    if (!extras.length) {
      pag.style.display = 'none';
      return undefined;
    }
    pag.style.display = '';
    const onClick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      setOpen(true);
      pag.style.display = 'none';
    };
    if (btn) btn.addEventListener('click', onClick);
    return () => { if (btn) btn.removeEventListener('click', onClick); };
  }, [extras.length]);

  if (!extras.length) return null;

  return (
    <div className={'row more-products' + (open ? ' is-open' : '')}>
      {extras.map((p) => (
        <div className="col-md-4 col-sm-6 pb-30 col-lg-3" key={p.slug}>
          <div className="product-card">
            <div itemScope="" className="product-card__image">
              <a
                href={to('/product/' + p.slug)}
                style={{ backgroundImage: `url('${imgUrl(p.images && p.images[0])}')` }}
              ></a>
            </div>
            <div className="product-card-box-meta">
              <div itemScope="" className="product-name">
                <div className="product-card__name">
                  <a href={to('/product/' + p.slug)}>{p.title}</a>
                </div>
              </div>
              <div className="product-card-footer">
                <div className="right">
                  <div className="right-body">
                    <img src="/images/shopping-bag.e9efb.svg" alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
