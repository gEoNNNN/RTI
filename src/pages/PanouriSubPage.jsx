import React from 'react';
import HorecaSolutionPage from './HorecaSolutionPage';
import { PANOURI_PAGES, PANOURI_TABS } from '../data/panouriPages';
import { useLang, pick } from '../lang';

// Digital-signage sub-pages (interior, exterior, transparente, ...).
export default function PanouriSubPage({ slug }) {
  const lang = useLang();
  const pages = PANOURI_PAGES[slug];
  const data = pick(lang, pages.ro, pages.ru, pages.en);
  return <HorecaSolutionPage slug={slug} page={data} tabs={PANOURI_TABS} tabsVariant="subcategories" />;
}
