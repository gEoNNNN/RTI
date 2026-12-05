import React from 'react';
import HorecaSolutionPage from './HorecaSolutionPage';
import { RETAIL_PAGES, RETAIL_TABS } from '../data/solutionSubPages';
import { useLang, pick } from '../lang';

// Retail verticals (hypermarket, food retail, textile, ...).
export default function RetailSubPage({ slug }) {
  const lang = useLang();
  const pages = RETAIL_PAGES[slug];
  const data = pick(lang, pages.ro, pages.ru, pages.en);
  return <HorecaSolutionPage slug={slug} page={data} tabs={RETAIL_TABS} tabsVariant="subcategories" />;
}
