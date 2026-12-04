import React from 'react';
import { Link } from 'react-router-dom';
import { useLang, to } from '../lang';

export const SOLUTION_TABS = [
  { url: '/solutii-horeca-restaurant', ro: 'Restaurant', ru: 'Ресторан', en: 'Restaurant' },
  { url: '/solutii-horeca-cafenea', ro: 'Cafenea', ru: 'Кафе', en: 'Café' },
  { url: '/solutii-horeca-bar', ro: 'Bar', ru: 'Бар', en: 'Bar' },
  { url: '/solutii-automatizare-fast-food', ro: 'Fast Food', ru: 'Фастфуд', en: 'Fast Food' },
  { url: '/solutii-horeca-sala-de-evenimente', ro: 'Sala de evenimente', ru: 'Зал для мероприятий', en: 'Event hall' },
  { url: '/solutii-horeca-livrare', ro: 'Livrare', ru: 'Доставка', en: 'Delivery' },
];

export default function SolutionTabs({ active, tabs = SOLUTION_TABS, variant }) {
  const lang = useLang();
  if (variant === 'subcategories') {
    return (
      <div className="solution-tabs solution-tabs--scroll">
        <div className="container">
          <div className="tabs">
            {tabs.map((t) => (
              <Link to={to(t.url, lang)} key={t.url} className={'subCategory-card' + (t.url === active ? ' active' : '')}>
                <div className="subCategory-title">{t[lang] || t.ro}</div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="solution-tabs">
      <div className="container">
        <div className="tabs">
          {tabs.map((t) => (
            <Link key={t.url} to={to(t.url, lang)} className={'subCategory-card' + (t.url === active ? ' active' : '')}>
              <div className="subCategory-title">{t[lang] || t.ro}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
