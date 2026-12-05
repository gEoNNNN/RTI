import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import MobileMenu from './components/MobileMenu';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import ProductPage from './pages/ProductPage';
import NotFoundPage from './pages/NotFoundPage';
import {
  NoutatiPage,
  ArticlePage,
  ContactePage,
  DespreNoiPage,
  ConsultatiePage,
  PreturiPage,
  GenericPage,
  ClientiPage,
} from './pages/ContentPages';
import CatSolutiiHoreca from './pages/categories/CatSolutiiHoreca';
import SolutiiHorecaPage from './pages/SolutiiHorecaPage';
import SolutiiHorecaRestaurantPage from './pages/SolutiiHorecaRestaurantPage';
import HorecaSolutionPage from './pages/HorecaSolutionPage';
import SolutiiRetailPage from './pages/SolutiiRetailPage';
import SupraveghereVideoPage from './pages/SupraveghereVideoPage';
import SupraveghereSubPage from './pages/SupraveghereSubPage';
import PanouriSubPage from './pages/PanouriSubPage';
import RetailSubPage from './pages/RetailSubPage';
import ParcareSubPage from './pages/ParcareSubPage';
import SolutiiParcarePage from './pages/SolutiiParcarePage';
import SolutiiPanouriPage from './pages/SolutiiPanouriPage';
import SyrvePricingPage from './pages/SyrvePricingPage';
import OneCPricingPage from './pages/OneCPricingPage';
import AboutPage from './pages/AboutPage';
import ConsultPage from './pages/ConsultPage';
import ContactPage from './pages/ContactPage';
import { to, langFromPath, useLang, t } from './lang';
import { addToCart, addedToCartToast } from './cart';
import CatSolutiiRetail from './pages/categories/CatSolutiiRetail';
import CatEchipamenteDeParcare from './pages/categories/CatEchipamenteDeParcare';
import CatSistemeSupraveghereVideo from './pages/categories/CatSistemeSupraveghereVideo';
import AdminBar from './admin/AdminBar';
import InlineEditor from './admin/InlineEditor';
import AdminPage from './admin/AdminPage';
import { useApplyOverrides } from './admin/overrides';

const DOCUMENT_TITLES = {
  ro: 'Organizarea si automatizarea afacerilor in Moldova | Grupul de companii RTI',
  ru: 'Организация и автоматизация бизнес процессов в Молдове | Группа компаний RTI',
  en: 'Business organization and automation in Moldova | Группа компаний RTI',
};

function DocumentMeta() {
  const lang = useLang();
  useEffect(() => {
    document.title = DOCUMENT_TITLES[lang] || DOCUMENT_TITLES.ro;
    document.documentElement.lang = lang;
  }, [lang]);
  return null;
}

function CartClickHandler() {
  const { pathname } = useLocation();

  useEffect(() => {
    function handleClick(e) {
      if (document.body.classList.contains('admin-edit')) return;
      // SEO "Extinde/Restrange" toggle — same behavior as live (app-seo-text)
      const seoBtn = e.target.closest('.extend-button .button');
      if (seoBtn) {
        const wrap = seoBtn.closest('app-seo-text');
        const content = wrap && wrap.querySelector('.seo-content');
        if (content) {
          const lang = langFromPath(pathname);
          const collapsed = content.classList.toggle('expand');
          const grad = content.querySelector('.bg-gradient');
          if (grad) grad.style.display = collapsed ? '' : 'none';
          const label = seoBtn.querySelector('div');
          if (label) {
            label.textContent = collapsed
              ? ' ' + t(lang, 'SeoText.expand', 'Extinde') + ' '
              : ' ' + t(lang, 'SeoText.restrict', 'Restrange') + ' ';
          }
          const arrow = seoBtn.querySelector('.seo-arrow');
          if (arrow) arrow.classList.toggle('down-arrow', !collapsed);
        }
        return;
      }
      const bag = e.target.closest('.product-card .right-body');
      const addBtn = e.target.closest('.add-to-card-btn');
      if (!bag && !addBtn) return;
      const lang = langFromPath(pathname);
      let slug = null;
      if (bag) {
        const card = bag.closest('.product-card');
        const a = card && card.querySelector('a[href*="/product/"]');
        const href = a && a.getAttribute('href');
        const m = href && href.match(/\/product\/([^/"]+)/);
        slug = m && m[1];
      } else {
        const m = pathname.match(/\/product\/([^/]+)/);
        slug = m && m[1];
      }
      if (!slug) return;
      const product = addToCart(slug, lang);
      if (product) addedToCartToast(product, lang);
    }
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [pathname]);

  return null;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function LinkInterceptor() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    function handleClick(e) {
      if (document.body.classList.contains('admin-edit')) return;
      const anchor = e.target.closest('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (
        href &&
        href.startsWith('/') &&
        !href.startsWith('//') &&
        !anchor.target &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.shiftKey
      ) {
        e.preventDefault();
        navigate(to(href, langFromPath(pathname)));
      }
    }
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [navigate, pathname]);

  return null;
}

// [path, element] pairs — rendered once per language prefix ('', '/ru', '/en').
// Components detect the active language from the URL via useLang().
const ROUTES = [
  ['/', <HomePage />],
  ['/index', <HomePage />],

  /* All 49 imported category pages */
  ['/category/:slug', <CategoryPage />],
  ['/category/:parent/:slug', <CategoryPage />],

  /* Product detail pages */
  ['/product/:slug', <ProductPage />],

  /* News */
  ['/noutati', <NoutatiPage />],
  ['/noutati/:slug', <ArticlePage />],

  /* Content pages */
  ['/contacte', <ContactPage />],
  ['/despre-noi', <AboutPage />],
  ['/consultation-free', <ConsultPage />],
  ['/preturi-soft-syrve', <SyrvePricingPage />],
  ['/preturi-soft-1c', <OneCPricingPage />],

  /* Solution pages mapped to matching imported categories */
  ['/solutii-automatizare-horeca', <SolutiiHorecaPage />],
  ['/solutii-horeca-restaurant', <SolutiiHorecaRestaurantPage />],
  ['/solutii-horeca-cafenea', <HorecaSolutionPage slug="/solutii-horeca-cafenea" />],
  ['/solutii-horeca-bar', <HorecaSolutionPage slug="/solutii-horeca-bar" />],
  ['/solutii-automatizare-fast-food', <HorecaSolutionPage slug="/solutii-automatizare-fast-food" />],
  ['/solutii-horeca-sala-de-evenimente', <HorecaSolutionPage slug="/solutii-horeca-sala-de-evenimente" />],
  ['/solutii-horeca-livrare', <HorecaSolutionPage slug="/solutii-horeca-livrare" />],
  ['/automatizare-retail', <CatSolutiiRetail />],
  ['/automatizarea-magazinelor-si-retelelor-de-vanzare-cu-amanuntul', <SolutiiRetailPage />],
  ['/solutii-sisteme-parcare', <SolutiiParcarePage />],
  ['/supraveghere-video', <CatSistemeSupraveghereVideo />],
  ['/instalarea-sistemelor-de-supraveghere-video-pentru-casa-si-afacere', <SupraveghereVideoPage />],

  /* Surveillance sub-pages (one per vertical) */
  ['/solutii-supraveghere-pt-centrul-comercial', <SupraveghereSubPage slug="/solutii-supraveghere-pt-centrul-comercial" />],
  ['/supraveghere-pentru-comert', <SupraveghereSubPage slug="/supraveghere-pentru-comert" />],
  ['/supraveghere-pentru-spatiu-public', <SupraveghereSubPage slug="/supraveghere-pentru-spatiu-public" />],
  ['/supraveghere-video-pentru-banca', <SupraveghereSubPage slug="/supraveghere-video-pentru-banca" />],
  ['/sisteme-de-supraveghere-video-pentru-oficii', <SupraveghereSubPage slug="/sisteme-de-supraveghere-video-pentru-oficii" />],
  ['/supraveghere-video-pentru-gara-si-aeroport', <SupraveghereSubPage slug="/supraveghere-video-pentru-gara-si-aeroport" />],
  ['/supraveghere-video-pentru-santier', <SupraveghereSubPage slug="/supraveghere-video-pentru-santier" />],
  ['/supraveghere-video-pentru-fabrica', <SupraveghereSubPage slug="/supraveghere-video-pentru-fabrica" />],

  /* Retail verticals (cards on the retail solution page) */
  ['/automatizare-retail-hypermarkete', <RetailSubPage slug="/automatizare-retail-hypermarkete" />],
  ['/automatizare-retail-food-retail', <RetailSubPage slug="/automatizare-retail-food-retail" />],
  ['/automatizare-retail-textile', <RetailSubPage slug="/automatizare-retail-textile" />],
  ['/automatizare-retail-constructii', <RetailSubPage slug="/automatizare-retail-constructii" />],
  ['/automatizare-retail-peco', <RetailSubPage slug="/automatizare-retail-peco" />],
  ['/automatizare-retail-altele', <RetailSubPage slug="/automatizare-retail-altele" />],

  /* Parking types (cards on the parking solution page) */
  ['/sisteme-parcare-automata', <ParcareSubPage slug="/sisteme-parcare-automata" />],
  ['/sisteme-parcare-cu-operator', <ParcareSubPage slug="/sisteme-parcare-cu-operator" />],
  ['/sisteme-parcare-reversibila', <ParcareSubPage slug="/sisteme-parcare-reversibila" />],
  ['/sisteme-parcare-publica', <ParcareSubPage slug="/sisteme-parcare-publica" />],
  ['/sisteme-parcare-centru-comercial', <ParcareSubPage slug="/sisteme-parcare-centru-comercial" />],
  ['/sisteme-parcare-garaaeroport', <ParcareSubPage slug="/sisteme-parcare-garaaeroport" />],

  /* Remaining informational pages */
  ['/panouri-digitale', <SolutiiPanouriPage />],

  /* Digital signage sub-pages (one per type) */
  ['/panouri-digitale-pentru-interior', <PanouriSubPage slug="/panouri-digitale-pentru-interior" />],
  ['/panouri-digitale-pentru-exterior', <PanouriSubPage slug="/panouri-digitale-pentru-exterior" />],
  ['/panouri-digitale-transparente', <PanouriSubPage slug="/panouri-digitale-transparente" />],
  ['/panouri-perete-video', <PanouriSubPage slug="/panouri-perete-video" />],
  ['/panouri-chiosc', <PanouriSubPage slug="/panouri-chiosc" />],
  ['/panouri-interactive', <PanouriSubPage slug="/panouri-interactive" />],
  ['/politica-de-confidentialitate', <GenericPage titleKey="footer.policyPrivacy" title="Politica de confidențialitate" />],
  ['/termeni-si-conditii', <GenericPage titleKey="footer.termsAndCond" title="Termeni și condiții" />],
  ['/account/profilul-meu', <GenericPage titleKey="account.global.login" title="Profilul meu" />],
  ['/clienti', <ClientiPage />],
];

const LANG_PREFIXES = ['', '/ru', '/en'];

function ContentOverrides() {
  useApplyOverrides();
  return null;
}

function Site() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isAdminPage = pathname === '/admin';

  return (
    <>
      <ScrollToTop />
      <LinkInterceptor />
      <CartClickHandler />
      <DocumentMeta />
      <ContentOverrides />
      <AdminBar />
      <InlineEditor />
      {isAdminPage ? (
        <AdminPage />
      ) : (
        <div className="site">
          <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
          <Header onOpenMobileMenu={() => setMobileMenuOpen(true)} />
          <Routes>
            {LANG_PREFIXES.map((prefix) =>
              ROUTES.map(([path, element], i) => (
                <Route key={(prefix || 'ro') + i} path={prefix + (path === '/' ? '' : path) || '/'} element={element} />
              ))
            )}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          <Footer />
        </div>
      )}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Site />
    </BrowserRouter>
  );
}
