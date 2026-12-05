import React from 'react';
import { Link, useParams } from 'react-router-dom';
import articlesRo from '../data/articles.json';
import articlesRu from '../data/ru/articles.json';
import articlesEn from '../data/en/articles.json';
import widgetsRo from '../data/widgets.json';
import widgetsRu from '../data/ru/widgets.json';
import widgetsEn from '../data/en/widgets.json';
import { imgUrl } from '../data/helpers';
import { useLang, useT, useTo, pick } from '../lang';
import { PageHeader, StaticPage } from './StaticPages';
import NotFoundPage from './NotFoundPage';

const ARTICLES = { ro: articlesRo, ru: articlesRu, en: articlesEn };
const WIDGETS = { ro: widgetsRo, ru: widgetsRu, en: widgetsEn };

const MONTHS = {
  ro: ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'],
  ru: ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};

function postDate(value, lang) {
  const d = new Date(value);
  if (isNaN(d.getTime())) return '';
  return MONTHS[lang][d.getMonth()] + ' ' + d.getFullYear();
}

const ShareIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M15 6.66675C16.3807 6.66675 17.5 5.54746 17.5 4.16675C17.5 2.78604 16.3807 1.66675 15 1.66675C13.6193 1.66675 12.5 2.78604 12.5 4.16675C12.5 5.54746 13.6193 6.66675 15 6.66675Z" stroke="#ACACAC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M5 12.5C6.38071 12.5 7.5 11.3807 7.5 10C7.5 8.61929 6.38071 7.5 5 7.5C3.61929 7.5 2.5 8.61929 2.5 10C2.5 11.3807 3.61929 12.5 5 12.5Z" stroke="#ACACAC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M15 18.3333C16.3807 18.3333 17.5 17.214 17.5 15.8333C17.5 14.4525 16.3807 13.3333 15 13.3333C13.6193 13.3333 12.5 14.4525 12.5 15.8333C12.5 17.214 13.6193 18.3333 15 18.3333Z" stroke="#ACACAC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M7.15833 11.2583L12.85 14.575" stroke="#ACACAC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12.8417 5.42505L7.15833 8.74172" stroke="#ACACAC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ArrowIcon = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
    <path d="M10.9418 20.4562L17.7379 13.6601L10.9418 6.86401" stroke="#D8242C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function NoutatiPage() {
  const lang = useLang();
  const t = useT();
  const to = useTo();
  const articles = pick(lang, ARTICLES.ro, ARTICLES.ru, ARTICLES.en);
  const newsLabel = t('blog.categoryPage.title', 'Noutăți');
  return (
    <div className="site__body">
      <PageHeader title={newsLabel} crumbs={[{ label: newsLabel }]} />
      <div className="block">
        <div className="container" style={{ paddingTop: 30, paddingBottom: 60 }}>
          <div className="row">
            {articles.map((a) => (
              <div className="col-md-6" key={a.slug}>
                <div className="small-post">
                  <Link to={to('/noutati/' + a.slug)}>
                    <div className="body">
                      <div className="left">
                        <div className="background" style={{ backgroundImage: `url("${imgUrl(a.image, '/images/shopping-bag.e9efb.svg')}")` }} />
                      </div>
                      <div className="right">
                        <div className="content">
                          <div className="left">
                            <div className="date"><span>{postDate(a.createdAt, lang)}</span></div>
                            <div className="title"><h4>{a.title}</h4></div>
                          </div>
                          <div className="right"><div className="share"><ShareIcon /></div></div>
                        </div>
                        <div className="footer">
                          <div className="position-arrow-btn">
                            <div className="arrow-btn"><ArrowIcon /></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ArticlePage() {
  const { slug } = useParams();
  const lang = useLang();
  const t = useT();
  const to = useTo();
  const articles = pick(lang, ARTICLES.ro, ARTICLES.ru, ARTICLES.en);
  const article = articles.find((a) => a.slug === slug);
  if (!article) return <NotFoundPage />;
  const newsLabel = t('blog.categoryPage.title', 'Noutăți');
  return (
    <div className="site__body article-page">
      <PageHeader
        title={article.title}
        crumbs={[{ label: newsLabel, to: to('/noutati') }, { label: article.title }]}
        containerStyle={{ maxWidth: 890 }}
      />
      <div className="block">
        <div className="container" style={{ paddingTop: 0, paddingBottom: 60 }}>
          <div style={{ maxWidth: 860, margin: '0 auto' }}>
            {article.image && (
              <img
                src={imgUrl(article.image)}
                alt={article.title}
                style={{ width: '100%', marginBottom: 32 }}
              />
            )}
            <div
              className="typography"
              dangerouslySetInnerHTML={{ __html: article.content || article.description || '' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContactePage() {
  return (
    <StaticPage title="Contacte" crumbs={[{ label: 'Contacte' }]}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32 }}>
        <div>
          <h3>Date de contact</h3>
          <p>
            <strong>Telefon:</strong>{' '}
            <a href="tel:+37369116121" style={{ color: '#1976d2' }}>+373 69 116 121</a>
          </p>
          <p>
            <strong>Adresă:</strong> Chișinău, Republica Moldova
          </p>
          <p>
            <strong>Program:</strong> Luni – Vineri: 09:00 – 18:00
          </p>
        </div>
        <div>
          <h3>Despre companie</h3>
          <p>
            RTI — marca companiei Plasma RTI SRL. Distribuitor de echipamente pentru afaceri în
            Chișinău: sisteme POS, echipamente fiscale, cântare comerciale, sisteme de supraveghere
            video, control acces și software de automatizare.
          </p>
          <p>
            <Link to="/consultation-free" style={{ color: '#1976d2' }}>
              Solicită consultație gratuită →
            </Link>
          </p>
        </div>
      </div>
    </StaticPage>
  );
}

export function DespreNoiPage() {
  return (
    <StaticPage title="Despre noi" crumbs={[{ label: 'Despre noi' }]}>
      <h3>Grupul de companii RTI</h3>
      <p>
        Compania RTI este furnizor de servicii și echipamente pentru afaceri din domeniul comerțului,
        producerii, industriei ușoare și al serviciilor alimentare. Timp de peste 19 ani de
        activitate, compania a furnizat peste 200.000 de echipamente și a deservit peste 600 de
        clienți în toată Moldova.
      </p>
      <p>
        Oferim soluții complexe pentru automatizarea afacerilor: sisteme POS, echipamente fiscale,
        cântare comerciale, scanere de coduri de bare, sisteme antifurt, supraveghere video, control
        acces, sisteme audio și software de gestiune.
      </p>
      <h3>Avantajele noastre</h3>
      <ul>
        <li>Distribuitor oficial al producătorilor mondiali</li>
        <li>Garanție dublă și suport tehnic autorizat</li>
        <li>Soluții individuale pentru fiecare proiect</li>
        <li>Serviciu de mentenanță pentru toată gama de produse</li>
        <li>Livrare rapidă și sigură</li>
      </ul>
      <p>
        <Link to="/contacte" style={{ color: '#1976d2' }}>Contactați-ne →</Link>
      </p>
    </StaticPage>
  );
}

export function ConsultatiePage() {
  return (
    <StaticPage title="Consultație gratuită" crumbs={[{ label: 'Consultație gratuită' }]}>
      <p>
        Specialiștii RTI vă oferă consultație gratuită pentru alegerea echipamentelor și soluțiilor
        software potrivite afacerii dumneavoastră.
      </p>
      <p>
        Sunați-ne la{' '}
        <a href="tel:+37369116121" style={{ color: '#1976d2' }}>+373 69 116 121</a> sau vizitați
        pagina de <Link to="/contacte" style={{ color: '#1976d2' }}>contacte</Link>.
      </p>
    </StaticPage>
  );
}

export function PreturiPage({ soft }) {
  const name = soft === '1c' ? '1C' : 'Syrve';
  return (
    <StaticPage
      title={`Prețuri soft ${name}`}
      crumbs={[{ label: 'Prețuri soft' }, { label: name }]}
    >
      <p>
        Pentru informații actualizate despre prețurile soluțiilor software {name}, contactați
        departamentul vânzări RTI.
      </p>
      <p>
        <a href="tel:+37369116121" style={{ color: '#1976d2' }}>+373 69 116 121</a>
      </p>
      <p>
        <Link to="/contacte" style={{ color: '#1976d2' }}>Formular de contact →</Link>
      </p>
    </StaticPage>
  );
}

export function GenericPage({ titleKey, title }) {
  const t = useT();
  const localized = titleKey ? t(titleKey, title) : title;
  return (
    <StaticPage title={localized} crumbs={[{ label: localized }]}>
      <p>
        {t('global.pageInProgress', 'Informațiile pentru această secțiune sunt în curs de actualizare. Pentru detalii, contactați echipa RTI.')}
      </p>
      <p>
        <Link to="/contacte" style={{ color: '#1976d2' }}>{t('contacts.title', 'Contacte')}</Link> ·{' '}
        <a href="tel:+37369116121" style={{ color: '#1976d2' }}>+373 69 116 121</a>
      </p>
    </StaticPage>
  );
}

export function ClientiPage() {
  const lang = useLang();
  const t = useT();
  const widgets = pick(lang, WIDGETS.ro, WIDGETS.ru, WIDGETS.en);
  const pw = widgets.find((w) => w.type === 'partners-widget');
  const partners = (pw && pw.payload && pw.payload.partners) || [];
  const title = t('contacts.breadcrumbs.clients', 'Clienți');
  return (
    <div className="site__body">
      <PageHeader title={title} crumbs={[{ label: title }]} />
      <div className="block">
        <div className="container" style={{ paddingTop: 30, paddingBottom: 60 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
              gap: 24,
              alignItems: 'center',
            }}
          >
            {partners.map((p, i) => (
              <div
                key={i}
                style={{
                  border: '1px solid #ececec',
                  borderRadius: 4,
                  padding: 16,
                  height: 110,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: '#fff',
                }}
              >
                <img
                  src={imgUrl(p.image && p.image.path)}
                  alt="Client logo"
                  loading="lazy"
                  style={{ maxWidth: '100%', maxHeight: 80, objectFit: 'contain' }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
