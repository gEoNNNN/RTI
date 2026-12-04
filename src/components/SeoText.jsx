import React from 'react';
import ro from '../data/seo/ro';
import ru from '../data/seo/ru';
import en from '../data/seo/en';
import { useLang, useT } from '../lang';

const TEXTS = { ro, ru, en };

export default function SeoText({ slug }) {
  const lang = useLang();
  const t = useT();
  const html = (TEXTS[lang] && TEXTS[lang][slug]) || ro[slug];
  if (!html) return null;

  return (
    <app-seo-text>
      <div className="seo-text" style={{ borderTop: 'none' }}>
        <div className="seo-content expand">
          <div className="bg-gradient"></div>
          <div dangerouslySetInnerHTML={{ __html: html }} />
        </div>
        <div className="extend-button">
          <div className="button">
            <div>{t('SeoText.expand', 'Extinde')}</div>
            <div className="seo-arrow"></div>
          </div>
        </div>
      </div>
    </app-seo-text>
  );
}
