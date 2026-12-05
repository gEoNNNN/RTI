import React from 'react';
import { Link } from 'react-router-dom';
import { useT, useTo } from '../lang';

// Shared page header matching the original site's page-header/breadcrumb design
const CrumbArrow = () => (
  <svg viewBox="0 0 320 512" width="5" height="8" aria-hidden="true" style={{ margin: '0 6px', color: '#737373' }}>
    <path fill="currentColor" d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z" />
  </svg>
);

export function PageHeader({ title, crumbs = [], containerStyle }) {
  const t = useT();
  const to = useTo();
  return (
    <div className="header">
      <div className="page-header">
        <div className="page-header__container container" style={containerStyle}>
          <div className="page-header__breadcrumb">
            <nav aria-label="breadcrumb">
              <ul className="breadcrumb">
                <li className="bc-item">
                  <Link to={to('/')}>{t('contacts.breadcrumbs.home', 'Principala')}</Link>
                  <CrumbArrow />
                </li>
                {crumbs.map((c, i) => (
                  <li className="bc-item" key={i}>
                    {c.to ? <Link to={c.to}>{c.label}</Link> : <span>{c.label}</span>}
                    {i < crumbs.length - 1 && <CrumbArrow />}
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="page-header__title">
            <h1>{title}</h1>
          </div>
        </div>
      </div>
    </div>
  );
}

export function StaticPage({ title, crumbs, children }) {
  return (
    <div className="site__body">
      <PageHeader title={title} crumbs={crumbs} />
      <div className="block">
        <div className="container">
          <div className="document" style={{ maxWidth: 960, margin: '0 auto', padding: '30px 0 60px' }}>
            <div className="document__content typography">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
