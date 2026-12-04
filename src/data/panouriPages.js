import { STEPS, PARTNERS, PROJECTS } from './supravegherePages';

// Tab strip of the digital-signage verticals (same as the live site).
export const PANOURI_TABS = [
  { url: '/panouri-digitale-pentru-interior', ro: 'Interior', ru: 'Интерьер', en: 'Indoor' },
  { url: '/panouri-digitale-pentru-exterior', ro: 'Exterior', ru: 'Экстерьер', en: 'Outdoor' },
  { url: '/panouri-digitale-transparente', ro: 'Transparent', ru: 'Прозрачные', en: 'Transparent' },
  { url: '/panouri-perete-video', ro: 'Perete video', ru: 'Видеостена', en: 'Video wall' },
  { url: '/panouri-chiosc', ro: 'Chiosc', ru: 'Киоск', en: 'Kiosk' },
  { url: '/panouri-interactive', ro: 'Interactiv', ru: 'Интерактивные', en: 'Interactive' },
];

const BC = {
  ro: ['Principala', 'Solutii', 'Panouri digitale'],
  ru: ['Главная', 'Решения', 'Цифровые панели'],
  en: ['Home', 'Solution', 'Digital signage'],
};

const PAGES = [
  {
    url: '/panouri-digitale-pentru-interior',
    bg: '/images/panouri-interior-hero.jpg',
    ro: {
      hero: 'Panouri digitale pentru interior',
      bc: 'Interior',
      h2: 'Informație dinamică, comunicare eficientă',
      ps: [
        'Panourile digitale de interior reprezintă un instrument modern de comunicare cu clienții, vizitatorii și angajații, fiind destinate utilizării în spații comerciale, birouri, bănci, hoteluri și alte locații.',
        'Acestea permit afișarea în timp real a informațiilor de interes, materialelor publicitare, ofertelor promoționale, indicațiilor de orientare și anunțurilor importante.',
        'Datorită posibilității de gestionare centralizată a conținutului, informațiile afișate pot fi actualizate de la distanță, direct din contul personal, fără a fi necesară prezența fizică la locație.',
        'Panourile digitale de interior reprezintă o soluție eficientă pentru captarea atenției publicului, îmbunătățirea comunicării, consolidarea imaginii de brand și transformarea spațiilor interioare în medii moderne, dinamice și informative.',
      ],
    },
    ru: {
      hero: 'Цифровые панели для внутренних помещений',
      bc: 'Интерьер',
      h2: 'Динамичная информация, эффективная коммуникация',
      ps: [
        'Цифровые панели для внутренних помещений — современный инструмент коммуникации с клиентами, посетителями и сотрудниками, предназначенный для использования в торговых помещениях, офисах, банках, отелях и других местах.',
        'Они позволяют в реальном времени показывать актуальную информацию, рекламные материалы, промо-предложения, навигационные указатели и важные объявления.',
        'Благодаря централизованному управлению контентом отображаемую информацию можно обновлять удалённо, прямо из личного кабинета, без необходимости физического присутствия на объекте.',
        'Цифровые панели для внутренних помещений — эффективное решение для привлечения внимания аудитории, улучшения коммуникации, укрепления имиджа бренда и превращения внутренних пространств в современную, динамичную и информативную среду.',
      ],
    },
    en: {
      hero: 'Indoor digital signage',
      bc: 'Indoor',
      h2: 'Dynamic information, effective communication',
      ps: [
        'Indoor digital signage is a modern communication tool for customers, visitors and employees, intended for use in commercial spaces, offices, banks, hotels and other locations.',
        'They allow real-time display of relevant information, advertising materials, promotional offers, wayfinding and important announcements.',
        'Thanks to centralized content management, the displayed information can be updated remotely, directly from the personal account, without the need to be physically present at the location.',
        'Indoor digital signage is an efficient solution for capturing audience attention, improving communication, strengthening brand image and turning interior spaces into modern, dynamic and informative environments.',
      ],
    },
  },
  {
    url: '/panouri-digitale-pentru-exterior',
    bg: '/images/panouri-exterior-hero.png',
    ro: {
      hero: 'Panouri digitale pentru exterior',
      bc: 'Exterior',
      introTitle: '<h3>Afișaje digitale pentru afacerea dumneavoastră</h3>',
      introDesc:
        '<p>Panourile digitale de exterior reprezintă o soluție modernă și eficientă pentru promovarea produselor și serviciilor, comunicarea ofertelor comerciale și transmiterea informațiilor către public.</p>' +
        '<p>Concepute pentru utilizare în spații exterioare, aceste afișaje pot oferi, în funcție de model, luminozitate ridicată, vizibilitate în lumina directă a soarelui și rezistență la condițiile meteorologice nefavorabile.</p>' +
        '<h3>De ce să alegeți afișajele digitale?</h3>' +
        '<p><strong>Flexibilitate și costuri reduse</strong> Actualizați promoțiile, meniurile și anunțurile în câteva secunde, fără costurile recurente asociate tipăririi și montării materialelor publicitare tradiționale. Instalați echipamentul o singură dată și actualizați conținutul ori de câte ori este necesar.</p>' +
        '<p><strong>Vizibilitate sporită și potențial de creștere a vânzărilor</strong> Conținutul dinamic, imaginile de înaltă calitate și luminozitatea ridicată atrag mai ușor atenția publicului decât afișele publicitare statice. Evidențiați ofertele comerciale, creșteți vizibilitatea brandului și stimulați interesul potențialilor clienți.</p>' +
        '<p><strong>Control centralizat și gestionare de la distanță</strong> Gestionați toate afișajele digitale de pe un singur dispozitiv, actualizați conținutul de la distanță, programați intervalele de afișare și transmiteți mesajul potrivit la momentul potrivit.</p>',
    },
    ru: {
      hero: 'Цифровые панели для наружного применения',
      bc: 'Экстерьер',
      introTitle: '<h3>Цифровые дисплеи для вашего бизнеса</h3>',
      introDesc:
        '<p>Цифровые панели для наружного применения — современное и эффективное решение для продвижения товаров и услуг, коммуникации коммерческих предложений и передачи информации аудитории.</p>' +
        '<p>Разработанные для использования на открытом воздухе, такие дисплеи в зависимости от модели обеспечивают высокую яркость, видимость при прямом солнечном свете и устойчивость к неблагоприятным погодным условиям.</p>' +
        '<h3>Почему стоит выбрать цифровые дисплеи?</h3>' +
        '<p><strong>Гибкость и низкие затраты</strong> Обновляйте акции, меню и объявления за несколько секунд — без регулярных затрат на печать и монтаж традиционных рекламных материалов. Установите оборудование один раз и обновляйте контент так часто, как это необходимо.</p>' +
        '<p><strong>Повышенная видимость и потенциал роста продаж</strong> Динамичный контент, качественные изображения и высокая яркость привлекают внимание аудитории легче, чем статичные рекламные щиты. Выделяйте коммерческие предложения, повышайте узнаваемость бренда и стимулируйте интерес потенциальных клиентов.</p>' +
        '<p><strong>Централизованный контроль и удалённое управление</strong> Управляйте всеми цифровыми дисплеями с одного устройства, обновляйте контент удалённо, задавайте интервалы показа и передавайте нужное сообщение в нужный момент.</p>',
    },
    en: {
      hero: 'Outdoor digital signage',
      bc: 'Outdoor',
      introTitle: '<h3>Digital displays for your business</h3>',
      introDesc:
        '<p>Outdoor digital signage is a modern and efficient solution for promoting products and services, communicating commercial offers and delivering information to the public.</p>' +
        '<p>Designed for outdoor use, these displays can offer, depending on the model, high brightness, visibility in direct sunlight and resistance to adverse weather conditions.</p>' +
        '<h3>Why choose digital displays?</h3>' +
        '<p><strong>Flexibility and lower costs</strong> Update promotions, menus and announcements in seconds, without the recurring costs of printing and installing traditional advertising materials. Install the equipment once and update the content whenever needed.</p>' +
        '<p><strong>Greater visibility and sales growth potential</strong> Dynamic content, high-quality images and high brightness attract public attention more easily than static advertising posters. Highlight commercial offers, increase brand visibility and stimulate interest among potential customers.</p>' +
        '<p><strong>Centralized control and remote management</strong> Manage all digital displays from a single device, update content remotely, schedule display intervals and deliver the right message at the right time.</p>',
    },
  },
  {
    url: '/panouri-digitale-transparente',
    bg: '/images/panouri-transparente-hero.png',
    ro: {
      hero: 'Panouri digitale transparente',
      bc: 'Transparent',
      h2: 'Tehnologie inovatoare și estetică modernă',
      ps: [
        'Panourile digitale transparente reprezintă o soluție inovatoare de afișaj digital, care îmbină armonios tehnologia modernă cu estetica arhitecturală a spațiului.',
        'Integrate în vitrine, pereți despărțitori și alte suprafețe vitrate, aceste ecrane permit afișarea conținutului multimedia dinamic și luminos, păstrând transparența suprafețelor, vizibilitatea și accesul luminii naturale în încăpere.',
        'Datorită gestionării centralizate și accesului de la distanță, direct din contul personal, puteți actualiza rapid materialele publicitare, ofertele promoționale și mesajele informative, simultan pe toate ecranele conectate.',
        'Panourile digitale transparente oferă o modalitate modernă și spectaculoasă de a atrage atenția publicului, de a consolida imaginea brandului și de a diferenția afacerea dumneavoastră de concurență, fără a compromite estetica spațiului.',
      ],
    },
    ru: {
      hero: 'Прозрачные цифровые панели',
      bc: 'Прозрачные',
      h2: 'Инновационные технологии и современная эстетика',
      ps: [
        'Прозрачные цифровые панели — инновационное решение цифровых дисплеев, гармонично сочетающее современные технологии с архитектурной эстетикой пространства.',
        'Встроенные в витрины, перегородки и другие стеклянные поверхности, эти экраны позволяют показывать динамичный и яркий мультимедийный контент, сохраняя прозрачность поверхностей, видимость и доступ естественного света в помещение.',
        'Благодаря централизованному управлению и удалённому доступу прямо из личного кабинета вы можете быстро обновлять рекламные материалы, промо-предложения и информационные сообщения одновременно на всех подключённых экранах.',
        'Прозрачные цифровые панели предлагают современный и эффектный способ привлечения внимания аудитории, укрепления имиджа бренда и отличия вашего бизнеса от конкурентов без ущерба для эстетики пространства.',
      ],
    },
    en: {
      hero: 'Transparent digital signage',
      bc: 'Transparent',
      h2: 'Innovative technology and modern aesthetics',
      ps: [
        'Transparent digital signage is an innovative display solution that harmoniously combines modern technology with the architectural aesthetics of the space.',
        'Integrated into shop windows, partitions and other glazed surfaces, these screens allow dynamic and bright multimedia content to be displayed while preserving the transparency of the surfaces, visibility and access to natural light in the room.',
        'Thanks to centralized management and remote access, directly from the personal account, you can quickly update advertising materials, promotional offers and informational messages simultaneously on all connected screens.',
        'Transparent digital signage offers a modern and spectacular way to attract audience attention, strengthen brand image and differentiate your business from competitors without compromising the aesthetics of the space.',
      ],
    },
  },
  {
    url: '/panouri-perete-video',
    bg: '/images/panouri-perete-video-hero.jpg',
    ro: {
      hero: 'Pereți video (Video Wall)',
      bc: 'Perete video',
      h2: 'Impact vizual la scară mare',
      ps: [
        'Pereții video (Video Wall) reprezintă o soluție modernă de afișaj digital, concepută pentru spațiile în care impactul vizual și comunicarea eficientă sunt esențiale: centre comerciale, săli expoziționale, centre de comandă și control, hoteluri și sedii corporative.',
        'Prin integrarea mai multor ecrane într-o singură suprafață de afișare, pereții video permit redarea conținutului multimedia la rezoluție înaltă, oferind o experiență vizuală captivantă și atrăgând atenția publicului încă din primele secunde.',
        'Datorită gestionării centralizate și accesului de la distanță, direct din contul personal, puteți actualiza conținutul, configura modurile de afișare și controla simultan toate ecranele conectate, indiferent de locul în care vă aflați.',
        'Pereții video oferă o soluție versatilă pentru comunicare vizuală, promovare, prezentarea informațiilor și monitorizarea operațională, contribuind la modernizarea spațiilor și consolidarea imaginii companiei.',
      ],
    },
    ru: {
      hero: 'Видеостены (Video Wall)',
      bc: 'Видеостена',
      h2: 'Визуальное воздействие в большом масштабе',
      ps: [
        'Видеостены (Video Wall) — современное решение цифровых дисплеев, разработанное для пространств, где визуальное воздействие и эффективная коммуникация имеют решающее значение: торговые центры, выставочные залы, центры управления и контроля, отели и корпоративные офисы.',
        'Объединяя несколько экранов в единую поверхность отображения, видеостены позволяют воспроизводить мультимедийный контент в высоком разрешении, обеспечивая захватывающий визуальный опыт и привлекая внимание аудитории с первых секунд.',
        'Благодаря централизованному управлению и удалённому доступу прямо из личного кабинета вы можете обновлять контент, настраивать режимы отображения и одновременно управлять всеми подключёнными экранами, где бы вы ни находились.',
        'Видеостены предлагают универсальное решение для визуальной коммуникации, продвижения, представления информации и операционного мониторинга, способствуя модернизации пространств и укреплению имиджа компании.',
      ],
    },
    en: {
      hero: 'Video walls',
      bc: 'Video wall',
      h2: 'Large-scale visual impact',
      ps: [
        'Video walls are a modern digital signage solution designed for spaces where visual impact and effective communication are essential: shopping centres, exhibition halls, control and command centres, hotels and corporate headquarters.',
        'By integrating several screens into a single display surface, video walls allow multimedia content to be played in high resolution, delivering a captivating visual experience and capturing audience attention from the very first seconds.',
        'Thanks to centralized management and remote access, directly from the personal account, you can update content, configure display modes and control all connected screens simultaneously, wherever you are.',
        'Video walls offer a versatile solution for visual communication, promotion, information presentation and operational monitoring, helping modernize spaces and strengthen the company\'s image.',
      ],
    },
  },
  {
    url: '/panouri-chiosc',
    bg: '/images/panouri-chiosc-hero.png',
    ro: {
      hero: 'Chioșcuri digitale interactive',
      bc: 'Chiosc',
      h2: 'Interactivitate și acces rapid la informații',
      ps: [
        'Chioșcurile digitale interactive reprezintă o soluție modernă de comunicare și autoservire, destinată punctelor de vânzare, centrelor comerciale, aeroporturilor, hotelurilor și spațiilor publice, unde accesul rapid și facil la informații este esențial.',
        'Acestea permit utilizatorilor să consulte informații actualizate, cataloage de produse și servicii, hărți interactive și indicații de orientare, precum și să transmită solicitări, fără a fi necesară intervenția directă a personalului.',
        'Datorită gestionării centralizate și accesului de la distanță, direct din contul personal, puteți actualiza rapid conținutul afișat pe toate chioșcurile conectate, adaptând informațiile la necesitățile și obiectivele curente ale afacerii dumneavoastră.',
        'Chioșcurile digitale interactive contribuie la îmbunătățirea experienței utilizatorilor, reducerea timpului de așteptare, optimizarea activității personalului și modernizarea proceselor de comunicare cu publicul.',
      ],
    },
    ru: {
      hero: 'Интерактивные цифровые киоски',
      bc: 'Киоск',
      h2: 'Интерактивность и быстрый доступ к информации',
      ps: [
        'Интерактивные цифровые киоски — современное решение для коммуникации и самообслуживания, предназначенное для торговых точек, торговых центров, аэропортов, отелей и общественных пространств, где важен быстрый и удобный доступ к информации.',
        'Они позволяют пользователям просматривать актуальную информацию, каталоги товаров и услуг, интерактивные карты и навигационные указатели, а также отправлять запросы без прямого участия персонала.',
        'Благодаря централизованному управлению и удалённому доступу прямо из личного кабинета вы можете быстро обновлять контент на всех подключённых киосках, адаптируя информацию к текущим потребностям и целям вашего бизнеса.',
        'Интерактивные цифровые киоски помогают улучшить пользовательский опыт, сократить время ожидания, оптимизировать работу персонала и модернизировать процессы коммуникации с аудиторией.',
      ],
    },
    en: {
      hero: 'Interactive digital kiosks',
      bc: 'Kiosk',
      h2: 'Interactivity and quick access to information',
      ps: [
        'Interactive digital kiosks are a modern communication and self-service solution intended for points of sale, shopping centres, airports, hotels and public spaces where quick and easy access to information is essential.',
        'They allow users to browse up-to-date information, product and service catalogues, interactive maps and wayfinding, as well as submit requests without the direct involvement of staff.',
        'Thanks to centralized management and remote access, directly from the personal account, you can quickly update the content displayed on all connected kiosks, adapting the information to the current needs and goals of your business.',
        'Interactive digital kiosks help improve the user experience, reduce waiting times, optimize staff activity and modernize communication processes with the public.',
      ],
    },
  },
  {
    url: '/panouri-interactive',
    bg: '/images/panouri-interactive-hero.jpg',
    ro: {
      hero: 'Panouri digitale interactive',
      bc: 'Interactiv',
      h2: 'Interacțiune digitală la un nou nivel',
      ps: [
        'Panourile digitale interactive reprezintă o soluție modernă de comunicare, care transformă publicul dintr-un simplu observator într-un participant activ la interacțiunea cu brandul.',
        'Ecranele tactile, instalate în puncte de vânzare, birouri, muzee, hoteluri și spații publice, permit vizitatorilor să acceseze independent informațiile necesare, să exploreze cataloage de produse și servicii, să transmită solicitări și să consulte hărți interactive pentru orientarea în spațiu.',
        'Datorită gestionării centralizate și accesului de la distanță, direct din contul personal, puteți actualiza conținutul în timp real pe toate dispozitivele conectate, adaptând informațiile la obiectivele de comunicare ale afacerii dumneavoastră.',
        'Panourile digitale interactive contribuie la creșterea gradului de implicare a publicului, îmbunătățirea experienței utilizatorilor, consolidarea imaginii de brand și transformarea fiecărei interacțiuni într-o experiență modernă, intuitivă și memorabilă.',
      ],
    },
    ru: {
      hero: 'Интерактивные цифровые панели',
      bc: 'Интерактивные',
      h2: 'Цифровое взаимодействие на новом уровне',
      ps: [
        'Интерактивные цифровые панели — современное решение для коммуникации, которое превращает аудиторию из простого наблюдателя в активного участника взаимодействия с брендом.',
        'Сенсорные экраны, установленные в торговых точках, офисах, музеях, отелях и общественных пространствах, позволяют посетителям самостоятельно получать нужную информацию, изучать каталоги товаров и услуг, отправлять запросы и пользоваться интерактивными картами для ориентации в пространстве.',
        'Благодаря централизованному управлению и удалённому доступу прямо из личного кабинета вы можете обновлять контент в реальном времени на всех подключённых устройствах, адаптируя информацию к коммуникационным целям вашего бизнеса.',
        'Интерактивные цифровые панели способствуют повышению вовлечённости аудитории, улучшению пользовательского опыта, укреплению имиджа бренда и превращению каждого взаимодействия в современный, интуитивный и запоминающийся опыт.',
      ],
    },
    en: {
      hero: 'Interactive digital signage',
      bc: 'Interactive',
      h2: 'Digital interaction taken to a new level',
      ps: [
        'Interactive digital signage is a modern communication solution that turns the audience from a mere observer into an active participant in the interaction with the brand.',
        'Touchscreens installed at points of sale, offices, museums, hotels and public spaces allow visitors to access the information they need independently, explore product and service catalogues, submit requests and use interactive maps for wayfinding.',
        'Thanks to centralized management and remote access, directly from the personal account, you can update content in real time on all connected devices, adapting the information to the communication goals of your business.',
        'Interactive digital signage helps increase audience engagement, improve the user experience, strengthen brand image and turn every interaction into a modern, intuitive and memorable experience.',
      ],
    },
  },
];

const blocks = (p, lang) => [
  { type: 'hero', title: p[lang].hero, bgImage: { path: p.bg }, overlay: 'transparent' },
  {
    type: 'breadcrumbs',
    items: [
      { title: BC[lang][0], link: '/' },
      { title: BC[lang][1], link: '/' },
      { title: BC[lang][2], link: '/panouri-digitale' },
      { title: p[lang].bc },
    ],
  },
  {
    type: 'intro',
    title: p[lang].introTitle || `<h2><strong>${p[lang].h2}</strong></h2>`,
    description: p[lang].introDesc || p[lang].ps.map((t) => `<p>${t}</p>`).join(''),
  },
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

export const PANOURI_PAGES = Object.fromEntries(
  PAGES.map((p) => [p.url, {
    ro: { blocks: blocks(p, 'ro') },
    ru: { blocks: blocks(p, 'ru') },
    en: { blocks: blocks(p, 'en') },
  }])
);
