// Retail + parking sub-pages (cards on the two solution pages). Content
// mirrors the live rti.md pages; steps/partners/projects are shared.
import { STEPS, PARTNERS, PROJECTS } from './supravegherePages';

export const RETAIL_TABS = [
  { url: '/automatizare-retail-hypermarkete', ro: 'Hypermarket', ru: 'Гипермаркет', en: 'Hypermarket' },
  { url: '/automatizare-retail-food-retail', ro: 'Food retail', ru: 'Продуктовый ритейл', en: 'Food retail' },
  { url: '/automatizare-retail-textile', ro: 'Textile', ru: 'Текстиль', en: 'Textile' },
  { url: '/automatizare-retail-constructii', ro: 'Materiale de construcții', ru: 'Строительные материалы', en: 'Construction materials' },
  { url: '/automatizare-retail-peco', ro: 'Peco', ru: 'Автозаправки', en: 'Gas stations' },
  { url: '/automatizare-retail-altele', ro: 'Altele', ru: 'Прочее', en: 'Other' },
];

export const PARCARE_TABS = [
  { url: '/sisteme-parcare-automata', ro: 'Automata', ru: 'Автоматическая', en: 'Automatic' },
  { url: '/sisteme-parcare-cu-operator', ro: 'Cu operator', ru: 'С оператором', en: 'With operator' },
  { url: '/sisteme-parcare-reversibila', ro: 'Reversibilă', ru: 'Реверсивная', en: 'Reversible' },
  { url: '/sisteme-parcare-publica', ro: 'Publică', ru: 'Общественная', en: 'Public' },
  { url: '/sisteme-parcare-centru-comercial', ro: 'Centru comercial', ru: 'Торговый центр', en: 'Shopping center' },
  { url: '/sisteme-parcare-garaaeroport', ro: 'Gară/Aeroport', ru: 'Вокзал/Аэропорт', en: 'Bus station/Airport' },
];

const RETAIL_PARENT = {
  ro: { label: 'Automatizare retail', link: '/automatizarea-magazinelor-si-retelelor-de-vanzare-cu-amanuntul' },
  ru: { label: 'Автоматизация розничной торговли', link: '/automatizarea-magazinelor-si-retelelor-de-vanzare-cu-amanuntul' },
  en: { label: 'Retail automation', link: '/automatizarea-magazinelor-si-retelelor-de-vanzare-cu-amanuntul' },
};
const PARCARE_PARENT = {
  ro: { label: 'Sisteme gestionare parcari', link: '/solutii-sisteme-parcare' },
  ru: { label: 'Системы управления парковкой', link: '/solutii-sisteme-parcare' },
  en: { label: 'Parking systems', link: '/solutii-sisteme-parcare' },
};
const HOME = { ro: 'Principala', ru: 'Главная', en: 'Home' };
const SOLUTIONS = { ro: 'Solutii', ru: 'Решения', en: 'Solutions' };

const RETAIL = [
  {
    url: '/automatizare-retail-hypermarkete',
    bg: 'public/widgets/files/3fd8b009-e09d-42c1-b565-841cb682eff3.jpg',
    ro: {
      hero: 'Hypermarket', bc: 'Hypermarket',
      title: '<h2><strong>REM — Automatizarea</strong></h2><h2><strong>hipermarketului</strong></h2>',
      desc: '<p>Gestionați mii de articole, zeci de case de marcat și sute de furnizori în timp real. REM este un sistem online de automatizare a comerțului cu amănuntul, conceput special pentru hipermarketuri — de la recepția mărfurilor și controlul stocurilor, până la relațiile cu furnizorii, programele de fidelizare a clienților, managementul personalului și raportare financiară detaliată. O singură platformă — control complet asupra întregului magazin.</p>',
    },
    ru: {
      hero: 'Гипермаркет', bc: 'Гипермаркет',
      title: '<h2><strong>REM — автоматизация</strong></h2><h2><strong>гипермаркета</strong></h2>',
      desc: '<p>Управляйте тысячами позиций товаров, десятками касс и сотнями поставщиков в режиме реального времени. REM — онлайн-система для автоматизации розничной торговли, созданная специально для гипермаркетов: от приёмки товара и контроля складских остатков до программ лояльности, управления персоналом и детальной финансовой аналитики. Один инструмент — полный контроль над всем магазином.</p>',
    },
    en: {
      hero: 'Hypermarket', bc: 'Hypermarket',
      title: '<h2><strong>REM — Hypermarket</strong></h2><h2><strong>Automation</strong></h2>',
      desc: '<p>Manage thousands of SKUs, multiple checkout lanes, and hundreds of suppliers in real time. REM is an online retail automation system purpose-built for hypermarkets — covering goods receiving, inventory control, supplier relations, customer loyalty programs, staff management, and in-depth financial reporting. One platform, complete visibility across your entire store.</p>',
    },
  },
  {
    url: '/automatizare-retail-food-retail',
    bg: 'public/widgets/files/73c1c4f5-f1f1-48ac-9c1c-729767d95e82.jpg',
    ro: {
      hero: 'Food retail', bc: 'Food retail',
      title: '<h2><strong>REM — automatizare</strong></h2><h2><strong>pentru comerțul alimentar</strong></h2>',
      desc: '<p>Comerțul alimentar impune precizie maximă: termene de valabilitate, produse la cântar, norme sanitare și rotație continuă a stocurilor. REM automatizează toate procesele esențiale ale magazinului alimentar — controlul prospețimii și casarea produselor expirate, integrarea cu cântarele electronice, gestionarea prețurilor, relațiile cu furnizorii și operațiunile de casă. Mai puține pierderi, mai multă ordine — în fiecare zi.</p>',
    },
    ru: {
      hero: 'Продуктовый ритейл', bc: 'Продуктовый ритейл',
      title: '<h2><strong>REM — автоматизация</strong></h2><h2><strong>продуктового ритейла</strong></h2>',
      desc: '<p>Продуктовая торговля требует особой точности: сроки годности, весовой товар, санитарные нормы и постоянная ротация ассортимента. REM автоматизирует все ключевые процессы продуктового магазина — контроль свежести и списание просрочки, управление весовым оборудованием, ценообразование, работу с поставщиками и кассовые операции. Меньше потерь, больше порядка — каждый день.</p>',
    },
    en: {
      hero: 'Food retail', bc: 'Food retail',
      title: '<h2><strong>REM — Smart Automation</strong></h2><h2><strong>for Food Retail</strong></h2>',
      desc: '<p>Food retail demands precision: expiry dates, weighted goods, sanitary standards, and constant stock rotation. REM automates all critical processes in your grocery store — freshness tracking and write-offs, scales and weighing equipment integration, pricing, supplier management, and checkout operations. Less waste, more efficiency — every single day.</p>',
    },
  },
  {
    url: '/automatizare-retail-textile',
    bg: 'public/widgets/files/42f02722-38ab-4095-b539-217d28b11225.jpg',
    ro: {
      hero: 'Textile', bc: 'Textile',
      title: '<h2><strong>REM — automatizarea comerțului</strong></h2><h2><strong>cu textile și îmbrăcăminte</strong></h2>',
      desc: '<p>Comerțul cu textile înseamnă sute de articole, grile de mărimi, colecții sezoniere și actualizări continue ale sortimentului. REM simplifică gestionarea unui magazin de îmbrăcăminte sau textile — evidența produselor după culoare, mărime și colecție, controlul stocurilor, prețuri sezoniere și reduceri, lucrul cu furnizorii și programe de fidelizare pentru clienții fideli. Sortimentul dvs. — mereu sub control.</p>',
    },
    ru: {
      hero: 'Текстиль', bc: 'Текстиль',
      title: '<h2><strong>REM — автоматизация торговли</strong></h2><h2><strong>текстилем и одеждой</strong></h2>',
      desc: '<p>Текстильная торговля — это сотни артикулов, размерные сетки, сезонные коллекции и постоянное обновление ассортимента. REM упрощает управление магазином одежды и текстиля: учёт товаров по цвету, размеру и коллекции, контроль остатков, сезонное ценообразование и скидки, работа с поставщиками и программы лояльности для постоянных покупателей. Ваш ассортимент всегда под контролем.</p>',
    },
    en: {
      hero: 'Textile', bc: 'Textile',
      title: '<h2><strong>REM — Retail Automation</strong></h2><h2><strong>for Textile and Apparel</strong></h2>',
      desc: '<p>Textile retail means hundreds of SKUs, size grids, seasonal collections, and constant product updates. REM streamlines every aspect of managing a clothing or textile store — tracking items by colour, size, and collection, monitoring stock levels, applying seasonal pricing and promotions, handling supplier workflows, and running customer loyalty programmes. Your inventory, always in order.</p>',
    },
  },
  {
    url: '/automatizare-retail-constructii',
    bg: 'public/widgets/files/db25e8e6-4632-453e-a987-6fdcd1eeaa0c.jpg',
    ro: {
      hero: 'Materiale de construcții', bc: 'Materiale de construcții',
      title: '<h2><strong>REM — automatizarea comerțului</strong></h2><h2><strong>cu materiale de construcție</strong></h2>',
      desc: '<p>Comerțul cu materiale de construcție presupune mărfuri voluminoase, evidență mixtă — la bucată, la metru și la kilogram — și lucrul simultan cu clienți angro și cu amănuntul. REM asigură controlul complet asupra depozitului și sălii de vânzări: gestiunea produselor după unitate, lungime sau greutate, administrarea rezervărilor pentru comenzi speciale, prețuri flexibile pe categorii de clienți, urmărirea livrărilor și raportare financiară detaliată. Tot ce are nevoie magazinul dvs. pentru o activitate fără întreruperi.</p>',
    },
    ru: {
      hero: 'Строительные материалы', bc: 'Строительные материалы',
      title: '<h2><strong>REM — автоматизация торговли</strong></h2><h2><strong>строительными материалами</strong></h2>',
      desc: '<p>Торговля стройматериалами — это габаритный товар, штучный и весовой учёт, работа с оптовыми и розничными покупателями одновременно. REM обеспечивает полный контроль над складом и торговым залом: учёт товаров по единицам, метражу и весу, управление резервами под заказ, гибкое ценообразование для разных категорий клиентов, контроль поставок и развёрнутая финансовая отчётность. Всё для бесперебойной работы вашего магазина.</p>',
    },
    en: {
      hero: 'Construction materials', bc: 'Construction materials',
      title: '<h2><strong>REM — Retail Automation for</strong></h2><h2><strong>Building Materials</strong></h2>',
      desc: '<p>Building materials retail involves bulky goods, mixed unit and weight-based tracking, and serving wholesale and retail customers side by side. REM gives you full control over your warehouse and sales floor — managing items by unit, length, or weight, handling reserved stock for custom orders, applying flexible pricing for different customer tiers, tracking deliveries, and generating comprehensive financial reports. Everything your store needs to run without interruption.</p>',
    },
  },
  {
    url: '/automatizare-retail-peco',
    bg: 'public/widgets/files/8b7faa4a-b625-4ca3-8cfc-c20d58b7588e.jpg',
    ro: {
      hero: 'Peco', bc: 'Peco',
      title: '<h2><strong>REM — automatizarea stațiilor</strong></h2><h2><strong>de alimentare cu combustibil</strong></h2>',
      desc: '<p>O stație de alimentare nu înseamnă doar combustibil — este un magazin, o cafenea, o spălătorie auto și un program de fidelizare, toate într-un singur flux de operațiuni. REM reunește totul: gestionarea pompelor de combustibil, evidența mărfurilor și serviciilor auxiliare, rapoarte de tură pentru operatori, integrarea cu cardurile de combustibil și sistemele de loialitate. Transparență deplină pentru fiecare tură — de la primul litru până la ultima chitanță.</p>',
    },
    ru: {
      hero: 'Автозаправки', bc: 'Автозаправки',
      title: '<h2><strong>REM — автоматизация</strong></h2><h2><strong>автозаправочных станций</strong></h2>',
      desc: '<p>Автозаправочная станция — это не только топливо: магазин, кафе, автомойка и лояльность клиентов в едином потоке операций. REM объединяет управление топливными колонками, учёт сопутствующих товаров и услуг, контроль сменных отчётов операторов, интеграцию с топливными картами и программами лояльности. Полная прозрачность каждой смены — от первого литра до последнего чека.</p>',
    },
    en: {
      hero: 'Gas stations', bc: 'Gas stations',
      title: '<h2><strong>REM — Automation</strong></h2><h2><strong>for Petrol Stations</strong></h2>',
      desc: '<p>A petrol station is more than just fuel — it is a convenience store, cafe, car wash, and loyalty programme all running at once. REM brings it all together: fuel dispenser management, tracking of retail goods and services, shift reporting for operators, integration with fuel cards and loyalty systems. Complete transparency for every shift — from the first litre to the last receipt.</p>',
    },
  },
  {
    url: '/automatizare-retail-altele',
    bg: 'public/widgets/files/d63ba4fc-283a-4442-b8de-4567a82ef8be.jpg',
    ro: {
      hero: 'Altele', bc: 'Altele',
      title: '<h2><strong>REM — automatizare pentru</strong></h2><h2><strong>orice format de comerț</strong></h2>',
      desc: '<p>Fiecare afacere este unică, iar REM este pregătit să se adapteze oricărui format de comerț cu amănuntul — fie că este vorba de un magazin de electronice, produse pentru animale, farmacie, florărie sau un boutique specializat. Configurarea flexibilă a cataloagelor de produse, prețurilor, gestiunii stocurilor și raportării vă permite să organizați activitatea exact așa cum are nevoie magazinul dvs. REM crește odată cu afacerea dvs. — de la un singur punct de vânzare până la o rețea întreagă.</p>',
    },
    ru: {
      hero: 'Прочее', bc: 'Прочее',
      title: '<h2><strong>REM — автоматизация для</strong></h2><h2><strong>любого формата торговли</strong></h2>',
      desc: '<p>Каждый бизнес уникален, и REM готов адаптироваться под любой формат розничной торговли — будь то магазин электроники, зоотоваров, аптека, цветочный салон или специализированный бутик. Гибкая настройка справочников, ценообразования, складского учёта и отчётности позволяет выстроить работу именно так, как нужно вашему магазину. REM растёт вместе с вашим бизнесом — от одной точки до целой сети.</p>',
    },
    en: {
      hero: 'Other', bc: 'Other',
      title: '<h2><strong>REM — Retail Automation</strong></h2><h2><strong>for Any Business Format</strong></h2>',
      desc: '<p>Every business is unique, and REM is built to adapt to any retail format — whether you run an electronics store, pet shop, pharmacy, florist, or speciality boutique. Flexible configuration of product catalogues, pricing, inventory management, and reporting lets you set up the system exactly the way your store needs it. REM scales with your business — from a single outlet to a full retail network.</p>',
    },
  },
];

const PARCARE = [
  {
    url: '/sisteme-parcare-automata',
    bg: 'public/widgets/files/77f0f256-3bca-4ba1-a8ed-973a0496df75.jpg',
    ro: {
      hero: 'Automata', bc: 'Automata',
      title: '<h2><strong>Cum funcționează?</strong></h2>',
      desc: '<p>Sistemul de parcare automat este un sistem complet autonom, cu capacitatea de a controla toate procesele majore de către administrator (proprietar). Acesta prezintă un șir de avantaje, cum ar fi achitarea simplă a serviciilor prin terminalul de plată/aplicația mobilă, încasări rapide, iar intervenția umană doar la cerere.</p>',
    },
    ru: {
      hero: 'Автоматическая', bc: 'Автоматическая',
      title: '<h2><strong>Как это работает?</strong></h2>',
      desc: '<p>Система автоматической парковки является полностью автономной системой, с возможностью управления всеми основными процессами администратором (владельцем). Имеется ряд преимуществ, таких как простая оплата услуг через платежный терминал/мобильное приложение, быстрая инкассация наличных и вмешательство персонала только по запросу.</p>',
    },
    en: {
      hero: 'Automatic', bc: 'Automatic',
      title: '<h2><strong>How does it work?</strong></h2>',
      desc: '<p>The automatic parking system is a completely autonomous system, with the ability to control all major processes by the administrator (owner). It has a number of advantages, such as simple payment for services through the payment terminal/mobile application, fast cash, and human intervention only on request.</p>',
    },
  },
  {
    url: '/sisteme-parcare-cu-operator',
    bg: 'public/widgets/files/c5161196-c0e4-44ab-9b2a-c2ed1530cfc7.png',
    ro: {
      hero: 'Cu operator', bc: 'Cu operator',
      title: '<h2><strong>Cum funcționează?</strong></h2>',
      desc: '<p>Sistemul de parcare cu operator este un sistem semi-automat unde unele procese sunt deja automatizate, dar necesită totuși implicarea umană. La intrare sistemul generează tichetul de parcare care ulterior este prelucrat de către operator la ieșire.</p>',
    },
    ru: {
      hero: 'С оператором', bc: 'С оператором',
      title: '<h2><strong>Как это работает?</strong></h2>',
      desc: '<p>Система парковки с оператором представляет собой полуавтоматическую систему, в которой некоторые процессы уже автоматизированы, но всё ещё требуют участия персонала. При въезде система генерирует парковочный талон, который обрабатывается оператором на выезде.</p>',
    },
    en: {
      hero: 'With operator', bc: 'With operator',
      title: '<h2><strong>How does it work?</strong></h2>',
      desc: '<p>The operator parking system is a semi-automated system in which some processes are already automated but still require the participation of personnel. At the entrance, the system generates a parking ticket, which is processed by the operator at the exit.</p>',
    },
  },
  {
    url: '/sisteme-parcare-reversibila',
    bg: 'public/widgets/files/215528ae-d631-4fc7-a6c1-667d5df87f67.png',
    ro: {
      hero: 'Reversibilă', bc: 'Reversibilă',
      title: '<h2><strong>Cum funcționează?</strong></h2>',
      desc: '<p>Intrarea și ieșirea din parcare se realizează printr-un singur pasaj, dotat cu barieră, contor de intrare și contor de ieșire. La intrare, conducătorul primește un card de parcare (tichet), care înregistrează timpul staționării autoturismului. Sistemul poate fi automat, cât și semi-automat.</p>',
    },
    ru: {
      hero: 'Реверсивная', bc: 'Реверсивная',
      title: '<h2><strong>Как это работает?</strong></h2>',
      desc: '<p>Въезд и выезд с парковки осуществляются через единый проезд, оборудованный шлагбаумом, въездной и выездной стойками. При въезде водитель получает парковочную карту (талон), в которой фиксируется время стоянки автомобиля. Система может быть как автоматической, так и полуавтоматической.</p>',
    },
    en: {
      hero: 'Reversible', bc: 'Reversible',
      title: '<h2><strong>How does it work?</strong></h2>',
      desc: '<p>The entrance and exit from the car park are made through a single passage, equipped with a barrier, entrance meter, and exit meter. At the entrance, the driver receives a parking card (ticket), which records the parking time of the car. The system can be both automatic and semi-automatic.</p>',
    },
  },
  {
    url: '/sisteme-parcare-publica',
    bg: 'public/widgets/files/6c28243c-7d92-4ad2-b7a5-f950f6fb6c48.png',
    ro: {
      hero: 'Publică', bc: 'Publică',
      title: '<h2><strong>Cum funcționează?</strong></h2>',
      desc: '<p>Parcările publice sunt special concepute pentru optimizarea spațiului de parcare, administrarea fluxului de automobile și gestionarea încasărilor pentru timpul staționat. Acestea sunt dotate cu bariere și contoare de intrare/ieșire. Este posibilă plata cash fără intervenția personalului.</p>',
    },
    ru: {
      hero: 'Общественная', bc: 'Общественная',
      title: '<h2><strong>Как это работает?</strong></h2>',
      desc: '<p>Общественная парковка специально разработана для оптимизации парковочных мест, управления потоком автомобилей и приёма платежей. Она оборудована шлагбаумами и стойками на въезд и выезд. Имеется оплата наличными без вмешательства персонала.</p>',
    },
    en: {
      hero: 'Public', bc: 'Public',
      title: '<h2><strong>How does it work?</strong></h2>',
      desc: '<p>Public parking lots are specially designed for optimizing the parking space, managing the car flow, and collecting payments for the service used. They are equipped with barriers and entry and exit meters. There is a cash payment without the intervention of staff.</p>',
    },
  },
  {
    url: '/sisteme-parcare-centru-comercial',
    bg: 'public/widgets/files/da0fadc5-d9b7-4737-af5f-fc555876c83e.png',
    ro: {
      hero: 'Centru comercial', bc: 'Centru comercial',
      title: '<h2><strong>Cum funcționează?</strong></h2>',
      desc: '<p>Sistemul de parcare centru comercial este un sistem complet autonom, cu capacitatea de a controla toate procesele majore de către administrator (proprietar). Acesta prezintă un șir de avantaje, cum ar fi achitarea simplă a serviciilor prin terminalul de plată/aplicația mobilă, încasări rapide, iar intervenția umană doar la cerere.</p>',
    },
    ru: {
      hero: 'Торговый центр', bc: 'Торговый центр',
      title: '<h2><strong>Как это работает?</strong></h2>',
      desc: '<p>Парковочная система торгового центра является полностью автономной системой, с возможностью управления всеми основными процессами администратором (владельцем). Имеется ряд преимуществ, таких как простая оплата услуг через платежный терминал/мобильное приложение, быстрая инкассация наличных и вмешательство персонала только по запросу.</p>',
    },
    en: {
      hero: 'Shopping center', bc: 'Shopping center',
      title: '<h2><strong>How does it work?</strong></h2>',
      desc: '<p>The shopping center parking system is a completely autonomous system, with the ability to control all major processes by the administrator (owner). It has a number of advantages, such as simple payment for services through the payment terminal/mobile application, fast cash, and human intervention only on request.</p>',
    },
  },
  {
    url: '/sisteme-parcare-garaaeroport',
    bg: 'public/widgets/files/d04eba95-2899-4f67-a37b-513cbe6a1490.png',
    ro: {
      hero: 'Gară/Aeroport', bc: 'Gară/Aeroport',
      title: '<h2><strong>Cum funcționează?</strong></h2>',
      desc: '<p>Sistemul de parcare pentru gară/aeroport este un sistem complet autonom, cu capacitatea de a controla toate procesele majore de către administrator (proprietar). Acesta prezintă un șir de avantaje, cum ar fi achitarea simplă a serviciilor prin terminalul de plată/aplicația mobilă, încasări rapide, iar intervenția umană doar la cerere.</p>',
    },
    ru: {
      hero: 'Вокзал/Аэропорт', bc: 'Вокзал/Аэропорт',
      title: '<h2><strong>Как это работает?</strong></h2>',
      desc: '<p>Система парковки вокзала/аэропорта — это полностью автономная система, с возможностью управления всеми основными процессами администратором (владельцем). Имеется ряд преимуществ, таких как простая оплата услуг через платежный терминал/мобильное приложение, быстрая инкассация наличных и вмешательство персонала только по запросу.</p>',
    },
    en: {
      hero: 'Bus station/Airport', bc: 'Bus station/Airport',
      title: '<h2><strong>How does it work?</strong></h2>',
      desc: '<p>The bus station/airport parking system is a completely autonomous system, with the ability to manage all the main processes by the administrator (owner). It has a number of advantages, such as easy payment for services through a payment terminal/mobile application, fast charge, and human intervention only upon request.</p>',
    },
  },
];

const blocks = (p, lang, parent) => [
  { type: 'hero', title: p[lang].hero, bgImage: { path: p.bg }, overlay: 'transparent' },
  {
    type: 'breadcrumbs',
    items: [
      { title: HOME[lang], link: '/' },
      { title: SOLUTIONS[lang], link: '/' },
      { title: parent[lang].label, link: parent[lang].link },
      { title: p[lang].bc },
    ],
  },
  { type: 'intro', title: p[lang].title, description: p[lang].desc },
  {
    type: 'steps',
    title: STEPS[lang].title,
    cards: STEPS[lang].cards.map(([img, title, description]) => ({
      image: { path: `public/widgets/files/${img}` },
      title,
      description,
    })),
  },
  { type: 'partners', ...PARTNERS[lang] },
  { type: 'projects', ...PROJECTS[lang] },
];

const build = (pages, parent) =>
  Object.fromEntries(
    pages.map((p) => [p.url, {
      ro: { blocks: blocks(p, 'ro', parent) },
      ru: { blocks: blocks(p, 'ru', parent) },
      en: { blocks: blocks(p, 'en', parent) },
    }])
  );

export const RETAIL_PAGES = build(RETAIL, RETAIL_PARENT);
export const PARCARE_PAGES = build(PARCARE, PARCARE_PARENT);
