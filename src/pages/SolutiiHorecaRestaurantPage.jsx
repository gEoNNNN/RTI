import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { imgUrl } from '../data/helpers';
import { BusinessBranch, Entrust, richText } from './HomePage';
import { PricingBox } from './SyrvePricingPage';
import SolutionTabs from '../components/SolutionTabs';
import pageRo from '../data/horeca_restaurant_page.json';
import pageRu from '../data/ru/horeca_restaurant_page.json';
import pageEn from '../data/en/horeca_restaurant_page.json';
import { useLang, useT, to, pick } from '../lang';


function SeoText({ description }) {
  const t = useT();
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="container">
      <div className="seo-text">
        <div className={'seo-content' + (expanded ? '' : ' collapsed')} style={expanded ? undefined : { maxHeight: 300, overflow: 'hidden', position: 'relative' }}>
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

export default function SolutiiHorecaRestaurantPage() {
  const lang = useLang();
  const page = pick(lang, pageRo, pageRu, pageEn);
  const { hero, entrust, offers, pricing, gallery, equipment, advantages, cta, seo } = page;

  return (
    <div className="site__body horeca-solution-page horeca-restaurant-page">
      <BusinessBranch data={hero} />

      <SolutionTabs active="/solutii-horeca-restaurant" />

      <Entrust data={entrust} />

      <div className="widget-red-features">
        <div className="container">
          <div className="over-bg">
            <div className="header">
              {offers.button && <Link className="black-btn" to={to(offers.button.link, lang)}>{offers.button.text}</Link>}
            </div>
            <div className="body">
              <div className="row">
                {(offers.information || []).map((info, i) => (
                  <div className="col-md-6 col-lg-4 item-info" key={i}>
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

      <PricingBox data={pricing} />

      <div className="widgetImages">
        <div className="container">
          <div className="body">
            <div className="images">
              <div className="row flex">
                {(gallery.images || []).map((im, i) => (
                  <div className="custom-column" style={{ alignSelf: 'center' }} key={i}>
                    <a>
                      <img alt="" style={{ maxHeight: 245, maxWidth: 245 }} src={imgUrl(im.image && im.image.path)} />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="widgetBusinessAutomatization">
        <div className="container">
          <div className="sectionTitle">{equipment.title}</div>
          <p className="sectionDescription">{equipment.description}</p>
          <div className="productsWrap">
            {(equipment.products || []).map((p, i) => (
              <app-product-item key={i}>
                <div className="productItem">
                  <div className="imageBg">
                    {p.image && <img alt="productImage" className="image-loaded" src={imgUrl(p.image.path)} />}
                  </div>
                  <h4 className="productItemTitle">{p.title}</h4>
                  <p className="description">{p.description}</p>
                  {p.target && p.target.url && (
                    <Link className="btn btn-primary btn-sm" to={to(p.target.url, lang)}>{p.target.text}</Link>
                  )}
                </div>
              </app-product-item>
            ))}
          </div>
        </div>
      </div>

      <div className="dual-widgets">
        <div className="container">
          <div className="dualWidgetWrap">
            <div className="left">
              <div className="dualWidgetBody">
                <div className="widgetAdvantages">
                  <div className="container">
                    <div className="ourAdvantages">
                      <div className="header">
                        <h2>{advantages.title}</h2>
                      </div>
                      <div className="advantagesList">
                        {(advantages.advantages || []).map((a, i) => (
                          <div className="advantageItem" key={i}>
                            <div className="header">
                              <span>{i + 1}</span>
                              <h4>{a.title}</h4>
                            </div>
                            <p className="description">{a.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="right">
              <div className="dualWidgetBody">
                <div className="widgetImages">
                  <div className="body">
                    <div className="images">
                      <div className="row flex">
                        {advantages.image && (
                          <div className="custom-column">
                            <a><img alt="" src={imgUrl(advantages.image.path)} /></a>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="widget-red-features">
        <div className="container">
          <div className="over-bg">
            <div className="header">
              <h3>{cta.title}</h3>
              {cta.button && <Link className="black-btn" to={to(cta.button.link, lang)}>{cta.button.text}</Link>}
            </div>
          </div>
          <div className="background"></div>
          <div className="bullet-mask"></div>
        </div>
      </div>

      <div className="empty-space widget-background" style={{ height: 32 }}></div>

      <SeoText description={seo.description} />
    </div>
  );
}
