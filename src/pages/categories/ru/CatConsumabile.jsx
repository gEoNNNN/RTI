import React from 'react';
import SeoText from '../../../components/SeoText';
import { Link } from 'react-router-dom';

export default function CatConsumabile() {
  return (
    <div className="site__body">
      <app-product-category>
      <app-product-category>
        <div className="header">
          <app-page-header>
            <div className="page-header product-category bg-image" style={{ backgroundImage: 'url("/images/0882be65-5c09-4250-b11d-20fe92fe733d.jpg")' }}>
              <div className="overlay" style={{ background: 'transparent' }}></div>
              <div id="links" className="page-header__container container">
                <div className="page-header__title">
                  <h1>
                    Расходные материалы
                  </h1>
                </div>
              </div>
            </div>
          </app-page-header>
          <div className="background-gradient">
            <div className="container">
              <div className="subcategories">
                <div className="box-margin">
                  <a className="subCategory-card subCategory-card-all active" href="/ru/category/consumabile">
                    <div className="subCategory-title">
                      Все
                    </div>
                  </a>
                </div>
                <div className="box-margin">
                  <a routerlinkactive="active" className="subCategory-card" href="/ru/category/consumabile/etichete-cu-imagine-prealabila">
                    <div className="subCategory-title">
                      Этикетка с предпечатью
                    </div>
                  </a>
                </div>
                <div className="box-margin">
                  <a routerlinkactive="active" className="subCategory-card" href="/ru/category/consumabile/etichete-termice">
                    <div className="subCategory-title">
                      Термоэтикетки
                    </div>
                  </a>
                </div>
                <div className="box-margin">
                  <a routerlinkactive="active" className="subCategory-card" href="/ru/category/consumabile/hartie-termica">
                    <div className="subCategory-title">
                      Лента кассовая
                    </div>
                  </a>
                </div>
                <div className="box-margin">
                  <a routerlinkactive="active" className="subCategory-card" href="/ru/category/consumabile/riboane">
                    <div className="subCategory-title">
                      Риббоны
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <app-page-header>
            <div className="page-header" style={{ backgroundImage: 'url()' }}>
              <div className="overlay" style={{ background: 'transparent' }}></div>
              <div id="links" className="page-header__container container"></div>
            </div>
            <div className="bottom-breadcrumbs">
              <div className="container">
                <nav ariaLabel="breadcrumb">
                  <ul className="breadcrumb">
                    <li className="bc-item">
                      <a href="/ru/">
                        Главная
                      </a>
                      <fa-icon size="1" className="ng-fa-icon bc-arrow">
                        <svg role="img" ariaHidden="true" focusable="false" data-prefix="fas" data-icon="chevron-right" className="svg-inline--fa fa-chevron-right fa-w-10 fa-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">
                          <path fill="currentColor" d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z"></path>
                        </svg>
                      </fa-icon>
                    </li>
                    <li aria-current="page" className="bc-item active">
                      Расходные материалы
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </app-page-header>
        </div>
        <div className="page full-background">
          <app-page-subheader>
            <div className="container">
              <div className="page-subheader">
                <h2>
                  Все
                </h2>
              </div>
            </div>
          </app-page-subheader>
          <div className="container">
            <div className="shop-layout shop-layout--sidebar--start">
              <div className="shop-layout__content full-width">
                <div className="block">
                  <products-view offcanvas="mobile">
                    <div className="products-view">
                      <div className="products-view__list products-list">
                        <div className="row">
                          <div className="col-md-4 col-sm-6 pb-30 col-lg-3">
                            <app-product-card>
                              <div className="product-card">
                                <div itemscope="" className="product-card__image">
                                  <a href="/ru/product/role-de-hartie-termica-57x40" style={{backgroundImage: "url('/images/bb7de18b-4a47-4dda-8759-4241c99bc134.jpg')"}}></a>
                                </div>
                                <div className="product-card-box-meta">
                                  <div itemscope="" className="product-name">
                                    <div className="product-card__name">
                                      <link itemprop="url" href="/ru/product,role-de-hartie-termica-57x40" />
                                      <meta itemprop="name" content="Лента кассовая 57x40" />
                                      <a href="/ru/product/role-de-hartie-termica-57x40">
                                        Лента кассовая 57x40
                                      </a>
                                    </div>
                                  </div>
                                  <div className="product-card-footer">
                                    <div className="left">
                                      <meta itemprop="price" content="" />
                                      <meta itemprop="priceCurrency" content="" />
                                      <meta itemprop="sku" content="" />
                                      <product-price-view>
                                        <div className="priceBox small">
                                          <div className="no-price"></div>
                                        </div>
                                      </product-price-view>
                                    </div>
                                    <div className="right">
                                      <div className="right-body">
                                        <img src="/images/shopping-bag.e9efb.svg" alt="" />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </app-product-card>
                          </div>
                          <div className="col-md-4 col-sm-6 pb-30 col-lg-3">
                            <app-product-card>
                              <div className="product-card">
                                <div itemscope="" className="product-card__image">
                                  <a href="/ru/product/role-de-hartie-termica-59x40" style={{backgroundImage: "url('/images/d01ada75-bd02-44b0-802c-28de3bbca5b5.jpg')"}}></a>
                                </div>
                                <div className="product-card-box-meta">
                                  <div itemscope="" className="product-name">
                                    <div className="product-card__name">
                                      <link itemprop="url" href="/ru/product,role-de-hartie-termica-59x40" />
                                      <meta itemprop="name" content="Лента кассовая 59x40" />
                                      <a href="/ru/product/role-de-hartie-termica-59x40">
                                        Лента кассовая 59x40
                                      </a>
                                    </div>
                                  </div>
                                  <div className="product-card-footer">
                                    <div className="left">
                                      <meta itemprop="price" content="" />
                                      <meta itemprop="priceCurrency" content="" />
                                      <meta itemprop="sku" content="" />
                                      <product-price-view>
                                        <div className="priceBox small">
                                          <div className="no-price"></div>
                                        </div>
                                      </product-price-view>
                                    </div>
                                    <div className="right">
                                      <div className="right-body">
                                        <img src="/images/shopping-bag.e9efb.svg" alt="" />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </app-product-card>
                          </div>
                          <div className="col-md-4 col-sm-6 pb-30 col-lg-3">
                            <app-product-card>
                              <div className="product-card">
                                <div itemscope="" className="product-card__image">
                                  <a href="/ru/product/role-de-hartie-termica-8040" style={{backgroundImage: "url('/images/2df1d1f3-5bcc-43c1-b478-a320b5ff1066.jpg')"}}></a>
                                </div>
                                <div className="product-card-box-meta">
                                  <div itemscope="" className="product-name">
                                    <div className="product-card__name">
                                      <link itemprop="url" href="/ru/product,role-de-hartie-termica-8040" />
                                      <meta itemprop="name" content="Лента кассовая 80x40" />
                                      <a href="/ru/product/role-de-hartie-termica-8040">
                                        Лента кассовая 80x40
                                      </a>
                                    </div>
                                  </div>
                                  <div className="product-card-footer">
                                    <div className="left">
                                      <meta itemprop="price" content="" />
                                      <meta itemprop="priceCurrency" content="" />
                                      <meta itemprop="sku" content="" />
                                      <product-price-view>
                                        <div className="priceBox small">
                                          <div className="no-price"></div>
                                        </div>
                                      </product-price-view>
                                    </div>
                                    <div className="right">
                                      <div className="right-body">
                                        <img src="/images/shopping-bag.e9efb.svg" alt="" />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </app-product-card>
                          </div>
                          <div className="col-md-4 col-sm-6 pb-30 col-lg-3">
                            <app-product-card>
                              <div className="product-card">
                                <div itemscope="" className="product-card__image">
                                  <a href="/ru/product/eticheta-termica-eco-5860-700pcs" style={{backgroundImage: "url('/images/12fd6495-4ea2-4e8e-bcd4-092fe97ee1b4.jpg')"}}></a>
                                </div>
                                <div className="product-card-box-meta">
                                  <div itemscope="" className="product-name">
                                    <div className="product-card__name">
                                      <link itemprop="url" href="/ru/product,eticheta-termica-eco-5860-700pcs" />
                                      <meta itemprop="name" content="Термоэтикетки ЭКО 58x60" />
                                      <a href="/ru/product/eticheta-termica-eco-5860-700pcs">
                                        Термоэтикетки ЭКО 58x60
                                      </a>
                                    </div>
                                  </div>
                                  <div className="product-card-footer">
                                    <div className="left">
                                      <meta itemprop="price" content="" />
                                      <meta itemprop="priceCurrency" content="" />
                                      <meta itemprop="sku" content="" />
                                      <product-price-view>
                                        <div className="priceBox small">
                                          <div className="no-price"></div>
                                        </div>
                                      </product-price-view>
                                    </div>
                                    <div className="right">
                                      <div className="right-body">
                                        <img src="/images/shopping-bag.e9efb.svg" alt="" />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </app-product-card>
                          </div>
                          <div className="col-md-4 col-sm-6 pb-30 col-lg-3">
                            <app-product-card>
                              <div className="product-card">
                                <div itemscope="" className="product-card__image">
                                  <a href="/ru/product/eticheta-termica-eco-5840700pcs" style={{backgroundImage: "url('/images/ebe8e6df-7628-4950-8f54-a35d6a363015.jpg')"}}></a>
                                </div>
                                <div className="product-card-box-meta">
                                  <div itemscope="" className="product-name">
                                    <div className="product-card__name">
                                      <link itemprop="url" href="/ru/product,eticheta-termica-eco-5840700pcs" />
                                      <meta itemprop="name" content="Термоэтикетки ЭКО 58x40" />
                                      <a href="/ru/product/eticheta-termica-eco-5840700pcs">
                                        Термоэтикетки ЭКО 58x40
                                      </a>
                                    </div>
                                  </div>
                                  <div className="product-card-footer">
                                    <div className="left">
                                      <meta itemprop="price" content="" />
                                      <meta itemprop="priceCurrency" content="" />
                                      <meta itemprop="sku" content="" />
                                      <product-price-view>
                                        <div className="priceBox small">
                                          <div className="no-price"></div>
                                        </div>
                                      </product-price-view>
                                    </div>
                                    <div className="right">
                                      <div className="right-body">
                                        <img src="/images/shopping-bag.e9efb.svg" alt="" />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </app-product-card>
                          </div>
                          <div className="col-md-4 col-sm-6 pb-30 col-lg-3">
                            <app-product-card>
                              <div className="product-card">
                                <div itemscope="" className="product-card__image">
                                  <a href="/ru/product/eticheta-termica-eco-40252000pcs" style={{backgroundImage: "url('/images/6d57cc2d-b130-4996-8489-ace11bd948f7.jpg')"}}></a>
                                </div>
                                <div className="product-card-box-meta">
                                  <div itemscope="" className="product-name">
                                    <div className="product-card__name">
                                      <link itemprop="url" href="/ru/product,eticheta-termica-eco-40252000pcs" />
                                      <meta itemprop="name" content="Термоэтикетка ЭКО 40x25" />
                                      <a href="/ru/product/eticheta-termica-eco-40252000pcs">
                                        Термоэтикетка ЭКО 40x25
                                      </a>
                                    </div>
                                  </div>
                                  <div className="product-card-footer">
                                    <div className="left">
                                      <meta itemprop="price" content="" />
                                      <meta itemprop="priceCurrency" content="" />
                                      <meta itemprop="sku" content="" />
                                      <product-price-view>
                                        <div className="priceBox small">
                                          <div className="no-price"></div>
                                        </div>
                                      </product-price-view>
                                    </div>
                                    <div className="right">
                                      <div className="right-body">
                                        <img src="/images/shopping-bag.e9efb.svg" alt="" />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </app-product-card>
                          </div>
                          <div className="col-md-4 col-sm-6 pb-30 col-lg-3">
                            <app-product-card>
                              <div className="product-card">
                                <div itemscope="" className="product-card__image">
                                  <a href="/ru/product/eticheta-termica-tor-5840700pcs" style={{backgroundImage: "url('/images/346d230e-d6b1-4e3e-a251-86531f7ed74c.jpg')"}}></a>
                                </div>
                                <div className="product-card-box-meta">
                                  <div itemscope="" className="product-name">
                                    <div className="product-card__name">
                                      <link itemprop="url" href="/ru/product,eticheta-termica-tor-5840700pcs" />
                                      <meta itemprop="name" content="Термоэтикетки ТОР 58x40" />
                                      <a href="/ru/product/eticheta-termica-tor-5840700pcs">
                                        Термоэтикетки ТОР 58x40
                                      </a>
                                    </div>
                                  </div>
                                  <div className="product-card-footer">
                                    <div className="left">
                                      <meta itemprop="price" content="" />
                                      <meta itemprop="priceCurrency" content="" />
                                      <meta itemprop="sku" content="" />
                                      <product-price-view>
                                        <div className="priceBox small">
                                          <div className="no-price"></div>
                                        </div>
                                      </product-price-view>
                                    </div>
                                    <div className="right">
                                      <div className="right-body">
                                        <img src="/images/shopping-bag.e9efb.svg" alt="" />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </app-product-card>
                          </div>
                          <div className="col-md-4 col-sm-6 pb-30 col-lg-3">
                            <app-product-card>
                              <div className="product-card">
                                <div itemscope="" className="product-card__image">
                                  <a href="/ru/product/eticheta-de-pret-verde-fluorescenta-fluorescent-green-26121000pcs" style={{backgroundImage: "url('/images/23bc6de6-21a5-4a09-8ea2-f6dc838679c6.png')"}}></a>
                                </div>
                                <div className="product-card-box-meta">
                                  <div itemscope="" className="product-name">
                                    <div className="product-card__name">
                                      <link itemprop="url" href="/ru/product,eticheta-de-pret-verde-fluorescenta-fluorescent-green-26121000pcs" />
                                      <meta itemprop="name" content="Ценники флуоресцентные" />
                                      <a href="/ru/product/eticheta-de-pret-verde-fluorescenta-fluorescent-green-26121000pcs">
                                        Ценники флуоресцентные
                                      </a>
                                    </div>
                                  </div>
                                  <div className="product-card-footer">
                                    <div className="left">
                                      <meta itemprop="price" content="" />
                                      <meta itemprop="priceCurrency" content="" />
                                      <meta itemprop="sku" content="" />
                                      <product-price-view>
                                        <div className="priceBox small">
                                          <div className="no-price"></div>
                                        </div>
                                      </product-price-view>
                                    </div>
                                    <div className="right">
                                      <div className="right-body">
                                        <img src="/images/shopping-bag.e9efb.svg" alt="" />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </app-product-card>
                          </div>
                          <div className="col-md-4 col-sm-6 pb-30 col-lg-3">
                            <app-product-card>
                              <div className="product-card">
                                <div itemscope="" className="product-card__image">
                                  <a href="/ru/product/eticheta-termica-de-pret-alba-6539550pcs" style={{backgroundImage: "url('/images/113437b9-2d4f-4f88-8fd5-923280bbda56.jpeg')"}}></a>
                                </div>
                                <div className="product-card-box-meta">
                                  <div itemscope="" className="product-name">
                                    <div className="product-card__name">
                                      <link itemprop="url" href="/ru/product,eticheta-termica-de-pret-alba-6539550pcs" />
                                      <meta itemprop="name" content="Термоэтикетки 65x39" />
                                      <a href="/ru/product/eticheta-termica-de-pret-alba-6539550pcs">
                                        Термоэтикетки 65x39
                                      </a>
                                    </div>
                                  </div>
                                  <div className="product-card-footer">
                                    <div className="left">
                                      <meta itemprop="price" content="" />
                                      <meta itemprop="priceCurrency" content="" />
                                      <meta itemprop="sku" content="" />
                                      <product-price-view>
                                        <div className="priceBox small">
                                          <div className="no-price"></div>
                                        </div>
                                      </product-price-view>
                                    </div>
                                    <div className="right">
                                      <div className="right-body">
                                        <img src="/images/shopping-bag.e9efb.svg" alt="" />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </app-product-card>
                          </div>
                          <div className="col-md-4 col-sm-6 pb-30 col-lg-3">
                            <app-product-card>
                              <div className="product-card">
                                <div itemscope="" className="product-card__image">
                                  <a href="/ru/product/eticheta-cu-imagine-prealabila" style={{backgroundImage: "url('/images/d1e907ec-665f-4d6e-8233-f79a7fb34b38.jpg')"}}></a>
                                </div>
                                <div className="product-card-box-meta">
                                  <div itemscope="" className="product-name">
                                    <div className="product-card__name">
                                      <link itemprop="url" href="/ru/product,eticheta-cu-imagine-prealabila" />
                                      <meta itemprop="name" content="Этикетка с предпечатью" />
                                      <a href="/ru/product/eticheta-cu-imagine-prealabila">
                                        Этикетка с предпечатью
                                      </a>
                                    </div>
                                  </div>
                                  <div className="product-card-footer">
                                    <div className="left">
                                      <meta itemprop="price" content="" />
                                      <meta itemprop="priceCurrency" content="" />
                                      <meta itemprop="sku" content="" />
                                      <product-price-view>
                                        <div className="priceBox small">
                                          <div className="no-price"></div>
                                        </div>
                                      </product-price-view>
                                    </div>
                                    <div className="right">
                                      <div className="right-body">
                                        <img src="/images/shopping-bag.e9efb.svg" alt="" />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </app-product-card>
                          </div>
                          <div className="col-md-4 col-sm-6 pb-30 col-lg-3">
                            <app-product-card>
                              <div className="product-card">
                                <div itemscope="" className="product-card__image">
                                  <a href="/ru/product/ribbon-cu-transfer-termic-80x300" style={{backgroundImage: "url('/images/ddbbdf8b-e6a2-4d66-b38d-1f45e2abe641.webp')"}}></a>
                                </div>
                                <div className="product-card-box-meta">
                                  <div itemscope="" className="product-name">
                                    <div className="product-card__name">
                                      <link itemprop="url" href="/ru/product,ribbon-cu-transfer-termic-80x300" />
                                      <meta itemprop="name" content="Термотрансферный риббон 80x300" />
                                      <a href="/ru/product/ribbon-cu-transfer-termic-80x300">
                                        Термотрансферный риббон 80x300
                                      </a>
                                    </div>
                                  </div>
                                  <div className="product-card-footer">
                                    <div className="left">
                                      <meta itemprop="price" content="" />
                                      <meta itemprop="priceCurrency" content="" />
                                      <meta itemprop="sku" content="" />
                                      <product-price-view>
                                        <div className="priceBox small">
                                          <div className="no-price"></div>
                                        </div>
                                      </product-price-view>
                                    </div>
                                    <div className="right">
                                      <div className="right-body">
                                        <img src="/images/shopping-bag.e9efb.svg" alt="" />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </app-product-card>
                          </div>
                          <div className="col-md-4 col-sm-6 pb-30 col-lg-3">
                            <app-product-card>
                              <div className="product-card">
                                <div itemscope="" className="product-card__image">
                                  <a href="/ru/product/ribbon-cu-transfer-termic-110x110" style={{backgroundImage: "url('/images/9a25bfe4-7859-49dd-a55b-76b924443d3c.webp')"}}></a>
                                </div>
                                <div className="product-card-box-meta">
                                  <div itemscope="" className="product-name">
                                    <div className="product-card__name">
                                      <link itemprop="url" href="/ru/product,ribbon-cu-transfer-termic-110x110" />
                                      <meta itemprop="name" content="Термотрансферный риббон 110x110" />
                                      <a href="/ru/product/ribbon-cu-transfer-termic-110x110">
                                        Термотрансферный риббон 110x110
                                      </a>
                                    </div>
                                  </div>
                                  <div className="product-card-footer">
                                    <div className="left">
                                      <meta itemprop="price" content="" />
                                      <meta itemprop="priceCurrency" content="" />
                                      <meta itemprop="sku" content="" />
                                      <product-price-view>
                                        <div className="priceBox small">
                                          <div className="no-price"></div>
                                        </div>
                                      </product-price-view>
                                    </div>
                                    <div className="right">
                                      <div className="right-body">
                                        <img src="/images/shopping-bag.e9efb.svg" alt="" />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </app-product-card>
                          </div>
                        </div>
                      </div>
                      <div className="products-view__pagination"></div>
                    </div>
                  </products-view>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="container">
          <SeoText slug="consumabile" />
        </div>
      </app-product-category>
      </app-product-category>
    </div>
  );
}
