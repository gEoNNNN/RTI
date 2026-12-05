import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { imgUrl } from '../data/helpers';
import { Partners, richText } from './HomePage';
import { PricingBox } from './SyrvePricingPage';
import SolutionTabs from '../components/SolutionTabs';
import { HORECA_PAGES } from '../data/horecaPages';
import { useLang, useT, to, pick } from '../lang';

/* widget-dual-title-video: title + copy on the left, video thumbnail on the right.
   Clicking the thumbnail plays the clip inside the page (YouTube embed overlay). */
function DualTitleVideo({ data }) {
  const [playing, setPlaying] = useState(false);
  const yt = data.video && data.video.url ? String(data.video.url).match(/([\w-]{11})/) : null;
  return (
    <div className="dual-item widget-background">
      <div className="container flex-item">
        <div className="title-parent">
          <div className="title container" dangerouslySetInnerHTML={{ __html: richText(data.title) }} />
          <div className="content container">
            <div className="sectionDescription" dangerouslySetInnerHTML={{ __html: richText(data.description) }} />
          </div>
        </div>
        <div className="video-container">
          {data.video && data.video.image ? (
            <div
              className={'video-placeholder' + (yt ? ' is-playable' : '')}
              role={yt ? 'button' : undefined}
              tabIndex={yt ? 0 : undefined}
              onClick={() => yt && setPlaying(true)}
              onKeyDown={(e) => yt && (e.key === 'Enter' || e.key === ' ') && setPlaying(true)}
            >
              <img alt="" src={imgUrl(data.video.image.path)} />
              {yt && <span className="video-play-triangle" />}
            </div>
          ) : (
            <div className="video-placeholder video-placeholder--empty">
              <svg viewBox="0 0 24 24" width="110" height="110" aria-hidden="true" focusable="false">
                <rect x="2" y="4.5" width="20" height="15" rx="2.6" fill="#dcdcdc" />
                <circle cx="7.6" cy="9.3" r="1.5" fill="#c6c6c6" />
                <path d="M4 18l5-5.4 3.2 3.6 2.6-2.6 3.7 4.4z" fill="#c6c6c6" />
                <circle cx="12" cy="12" r="4" fill="#7d7d7d" />
                <path d="M10.7 10.1l3.6 1.9-3.6 1.9z" fill="#fff" />
              </svg>
            </div>
          )}
        </div>
      </div>
      {playing && yt && (
        <div className="video-modal" onClick={() => setPlaying(false)}>
          <div className="video-modal__frame" onClick={(e) => e.stopPropagation()}>
            <iframe
              src={'https://www.youtube.com/embed/' + yt[1] + '?autoplay=1&rel=0'}
              title="Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
            />
            <button type="button" className="video-modal__close" aria-label="Close" onClick={() => setPlaying(false)}>
              ×
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* widget-solution-item-description: numbered steps with an image and an arrow */
function Steps({ data }) {
  return (
    <div className="item-box container">
      <div className="title">{data.title}</div>
      <div className="flex-item">
        {(data.cards || []).map((c, i) => (
          <div className="item-card" key={i}>
            <div className="item-image">
              {c.image && <img alt="" src={imgUrl(c.image.path)} />}
              {i < data.cards.length - 1 && (
                <div className="arrow-next">
                  <svg width="10" height="16" viewBox="0 0 10 16" fill="none">
                    <path d="M2 14L8 8L2 2" stroke="#E1E1E1" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
                  </svg>
                </div>
              )}
            </div>
            <div className="item-content">
              <div className="title-card">{c.title}</div>
              <div className="title-description">{c.description}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Banner({ data }) {
  return (
    <div className="widgetBanner">
      <div className="container">
        <div className="d-flex">
          <div className="left">
            <div className="content">
              <h4 className="bannerTitle">{data.title}</h4>
              <div className="description" dangerouslySetInnerHTML={{ __html: richText(data.description) }} />
            </div>
          </div>
          <div className="right">{data.image && <img alt="" src={imgUrl(data.image.path)} />}</div>
        </div>
      </div>
    </div>
  );
}

/* widget-news-slider: one large photo per project, captioned and stepped */
function NewsSlider({ data }) {
  const [idx, setIdx] = useState(0);
  const slides = data.slides || [];
  if (!slides.length) return null;
  const slide = slides[idx];
  const go = (d) => setIdx((idx + d + slides.length) % slides.length);
  return (
    <div className="horeca-news">
      <div className="container">
        <div className="news-title">{data.title}</div>
        <div className="news-photo">
          {slide.image && <img alt="" src={imgUrl(slide.image.path)} key={idx} />}
          <div className="news-caption">
            <img alt="" src="/images/red-leave.e9efb.svg" />
            <span>{slide.title}</span>
          </div>
          <button type="button" className="news-arrow prev" onClick={() => go(-1)} aria-label="Previous">
            <svg width="10" height="16" viewBox="0 0 10 16" fill="none"><path d="M8 2L2 8l6 6" stroke="#161616" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button type="button" className="news-arrow next" onClick={() => go(1)} aria-label="Next">
            <svg width="10" height="16" viewBox="0 0 10 16" fill="none"><path d="M2 2l6 6-6 6" stroke="#161616" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}

/* widget-news-slider (live sub-page variant): big project photo with the
   project title/description beside it and the next project as a thumbnail. */
function ProjectsSlider({ data }) {
  const slides = data.slides || [];
  const [idx, setIdx] = useState(0);
  if (!slides.length) return null;
  const slide = slides[idx];
  const next = slides[(idx + 1) % slides.length];
  const go = (d) => setIdx((idx + d + slides.length) % slides.length);
  return (
    <div className="single-post container">
      <div className="widget-title">{data.title}</div>
      <div className="photo">
        <div className="over-bg">
          <div className="carousel-slider">
            <div className="slide">
              {slide.image && <img className="current-image" key={idx} alt="" src={imgUrl(slide.image.path)} />}
              <div className="description-next">
                <img className="red-leave" alt="" src="/images/red-leave.e9efb.svg" />
                <div className="cover-title">{slide.title}</div>
                <div className="cover-description">{slide.description}</div>
                {next.image && (
                  <div className="next-cover">
                    <img className="next-cover-img" alt="" src={imgUrl(next.image.path)} />
                    <div className="over-bg-cover"></div>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="navigation">
            <div className="btn-nav left" role="button" tabIndex={0} onClick={() => go(-1)}>
              <svg width="10" height="16" viewBox="0 0 10 16" fill="none"><path d="M8 2L2 8l6 6" stroke="#e72d35" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <div className="btn-nav right" role="button" tabIndex={0} onClick={() => go(1)}>
              <svg width="10" height="16" viewBox="0 0 10 16" fill="none"><path d="M2 2l6 6-6 6" stroke="#e72d35" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SeoText({ description }) {
  const t = useT();
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="container">
      <div className="seo-text">
        <div className="seo-content collapsed" style={expanded ? { maxHeight: 'none' } : { maxHeight: 300, overflow: 'hidden', position: 'relative' }}>
          {!expanded && (
            <div className="bg-gradient" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 80, background: 'linear-gradient(transparent, #fff)' }}></div>
          )}
          <div dangerouslySetInnerHTML={{ __html: richText(description) }} />
        </div>
        <div className="extend-button">
          <div className="button" onClick={() => setExpanded(!expanded)} style={{ cursor: 'pointer' }}>
            <div>{expanded ? t('SeoText.restrict', 'Restrânge') : t('SeoText.expand', 'Extinde')}</div>
            <div className="seo-arrow" style={{ transform: expanded ? 'rotate(180deg)' : undefined }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Breadcrumbs({ items }) {
  if (!items || !items.length) return null;
  return (
    <div className="bottom-breadcrumbs">
      <div className="container">
        <nav aria-label="breadcrumb" className="border-bottom">
          <ul className="breadcrumb">
            {items.map((c, i) => {
              const last = i === items.length - 1;
              return (
                <li key={i} className={'bc-item' + (last ? ' active' : '')} aria-current={last ? 'page' : undefined}>
                  {c.link && !last ? <Link to={c.link}>{c.title}</Link> : <span>{c.title}</span>}
                  {!last && (
                    <svg className="bc-arrow" viewBox="0 0 320 512" width="10" height="16" aria-hidden="true"><path fill="currentColor" d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z" /></svg>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}

export default function HorecaSolutionPage({ slug, page, tabs, tabsVariant }) {
  const lang = useLang();
  const pages = HORECA_PAGES[slug];
  const data = page || pick(lang, pages.ro, pages.ru, pages.en);

  return (
    <div className={'site__body horeca-solution-page' + (tabsVariant === 'subcategories' ? ' solution-subpage' : '')}>
      {data.blocks.map((b, i) => {
        if (b.type === 'hero') {
          return (
            <div key={i}>
              <div
                className="page-header widget bg-image horeca-hero"
                style={{ backgroundImage: b.bgImage ? `url("${imgUrl(b.bgImage.path)}")` : undefined }}
              >
                <div className="overlay" style={{ background: b.overlay || 'transparent' }}></div>
                <div className="page-header__container container">
                  <div className="page-header__title">
                    <h1>{b.title}</h1>
                  </div>
                </div>
              </div>
              <SolutionTabs active={slug} tabs={tabs} variant={tabsVariant} />
            </div>
          );
        }
        if (b.type === 'breadcrumbs') return <Breadcrumbs key={i} items={b.items} />;
        if (b.type === 'intro') return <DualTitleVideo key={i} data={b} />;
        if (b.type === 'offers') {
          return (
            <div className="widget-red-features horeca-offers" key={i}>
              <div className="container">
                <div className="over-bg">
                  <div className="header">
                    {b.button && <Link className="black-btn" to={to(b.button.link, lang)}>{b.button.text}</Link>}
                  </div>
                  <div className="body">
                    <div className="row">
                      {(b.information || []).map((info, k) => (
                        <div className="col-md-6 col-lg-4 item-info" key={k}>
                          <div className="info-block">
                            <div className="body">
                              {info.number && <div className="number">{info.number}</div>}
                              <div className="title">{info.title}</div>
                              <div className="description">{info.description}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="background"></div>
                <div className="bullet-mask"></div>
              </div>
            </div>
          );
        }
        if (b.type === 'pricing') return <PricingBox key={i} data={b} />;
        if (b.type === 'steps') return <Steps key={i} data={b} />;
        if (b.type === 'banner') return <Banner key={i} data={b} />;
        if (b.type === 'products') {
          return (
            <div className="widgetBusinessAutomatization" key={i}>
              <div className="container">
                <div className="sectionTitle">{b.title}</div>
                <p className="sectionDescription">{b.description}</p>
                <div className="productsWrap">
                  {(b.products || []).map((p, k) => (
                    <app-product-item key={k}>
                      <div className="productItem">
                        <div className="imageBg">
                          {p.image && <img alt="productImage" className="image-loaded" src={imgUrl(p.image.path)} />}
                        </div>
                        <h4 className="productItemTitle">{p.title}</h4>
                        <p className="description" dangerouslySetInnerHTML={{ __html: richText(p.description) }} />
                        {p.target && p.target.url && (
                          <Link className="btn btn-primary btn-sm" to={to(p.target.url, lang)}>{p.target.text}</Link>
                        )}
                      </div>
                    </app-product-item>
                  ))}
                </div>
              </div>
            </div>
          );
        }
        if (b.type === 'news') return <NewsSlider key={i} data={b} />;
        if (b.type === 'projects') return <ProjectsSlider key={i} data={b} />;
        if (b.type === 'partners') return <Partners key={i} data={b} />;
        if (b.type === 'title') return <div className="dual-widgets" key={i}><div className="container"><h2 className="horeca-title" dangerouslySetInnerHTML={{ __html: richText(b.title) }} /></div></div>;
        if (b.type === 'logos') {
          return (
            <div className="horeca-logos container" key={i}>
              {(b.images || []).map((im, k) => <img key={k} alt="" src={imgUrl(im.path)} />)}
            </div>
          );
        }
        if (b.type === 'ctaText') {
          return (
            <div className="widgetEntrust horeca-cta" key={i}>
              <div className="left-side"></div>
              <div className="container">
                <div className="header">
                  <div className="row">
                    <div className="col-lg-7 title" dangerouslySetInnerHTML={{ __html: richText(b.title) }} />
                    <div className="col-lg-5 description" dangerouslySetInnerHTML={{ __html: richText(b.description) }} />
                  </div>
                </div>
              </div>
            </div>
          );
        }
        if (b.type === 'seo') return <SeoText key={i} description={b.description} />;
        return null;
      })}
    </div>
  );
}
