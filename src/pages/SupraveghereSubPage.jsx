import React from 'react';
import HorecaSolutionPage from './HorecaSolutionPage';
import { SURVEILLANCE_PAGES, SURVEILLANCE_TABS } from '../data/supravegherePages';
import { useLang, pick } from '../lang';

// Surveillance sub-pages (centru comercial, comert, banca, ...). They share the
// solution-page layout with the HoReCa verticals, only the data and tabs differ.
export default function SupraveghereSubPage({ slug }) {
  const lang = useLang();
  const pages = SURVEILLANCE_PAGES[slug];
  const data = pick(lang, pages.ro, pages.ru, pages.en);
  return <HorecaSolutionPage slug={slug} page={data} tabs={SURVEILLANCE_TABS} tabsVariant="subcategories" />;
}
