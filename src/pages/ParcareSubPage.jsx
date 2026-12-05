import React from 'react';
import HorecaSolutionPage from './HorecaSolutionPage';
import { PARCARE_PAGES, PARCARE_TABS } from '../data/solutionSubPages';
import { useLang, pick } from '../lang';

// Parking types (automatic, with operator, reversible, ...).
export default function ParcareSubPage({ slug }) {
  const lang = useLang();
  const pages = PARCARE_PAGES[slug];
  const data = pick(lang, pages.ro, pages.ru, pages.en);
  return <HorecaSolutionPage slug={slug} page={data} tabs={PARCARE_TABS} tabsVariant="subcategories" />;
}
