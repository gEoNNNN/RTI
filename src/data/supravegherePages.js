import parcareRo from './parcare_page.json';
import parcareRu from './ru/parcare_page.json';
import parcareEn from './en/parcare_page.json';

// Tab strip shown above every surveillance sub-page (same as the live site).
export const SURVEILLANCE_TABS = [
  { url: '/solutii-supraveghere-pt-centrul-comercial', ro: 'Centru comercial', ru: 'Торговый центр', en: 'Shopping centre' },
  { url: '/supraveghere-pentru-comert', ro: 'Comerț', ru: 'Торговля', en: 'Retail' },
  { url: '/supraveghere-pentru-spatiu-public', ro: 'Spațiu public', ru: 'Общественные места', en: 'Public spaces' },
  { url: '/supraveghere-video-pentru-banca', ro: 'Banca', ru: 'Банк', en: 'Bank' },
  { url: '/sisteme-de-supraveghere-video-pentru-oficii', ro: 'Oficii', ru: 'Офисы', en: 'Offices' },
  { url: '/supraveghere-video-pentru-gara-si-aeroport', ro: 'Gară/Aeroport', ru: 'Вокзал/Аэропорт', en: 'Station/Airport' },
  { url: '/supraveghere-video-pentru-santier', ro: 'Șantier', ru: 'Стройплощадка', en: 'Construction site' },
  { url: '/supraveghere-video-pentru-fabrica', ro: 'Industrie', ru: 'Промышленность', en: 'Industry' },
];

const BC = {
  ro: ['Principala', 'Solutii', 'Sisteme supraveghere'],
  ru: ['Главная', 'Решения', 'Системы видеонаблюдения'],
  en: ['Home', 'Solution', 'Video surveillance system'],
};

// The preparation steps are identical on every surveillance sub-page.
export const STEPS = {
  ro: {
    title: 'Etapele de pregatire',
    cards: [
      ['b5f5a617-f874-4aee-96f2-e563b2a571aa.png', 'Planificam', 'Planificam proiectul in concordanta cu specificul afacerii. Convenim detaliile proiectului si semnam contractul.'],
      ['c9e89176-062d-4cfa-a2e2-c2255081b4c3.svg', 'Implementam', 'Instalam si configuram echipamente. Implementam software. Instruim personalul pentru a lucra cu sistemul.'],
      ['6574c7ce-b953-4dfa-bdfe-90cc2ce1ae96.svg', 'Lansam', 'In ziua deschiderii restaurantului, specialistii nostri ajuta angajatii dvs. sa evite greselile atunci cand opereaza cu sistemul.'],
      ['7b36ce37-e33b-4f00-ab2e-2d5c75f474ac.svg', 'Insotim', 'Dupa deschiderea restaurantului va oferim servicii de mentenanta, instruire a personalului si suport informational.'],
    ],
  },
  ru: {
    title: 'Этапы подготовки',
    cards: [
      ['b5f5a617-f874-4aee-96f2-e563b2a571aa.png', 'Планируем', 'Мы планируем проект в соответствии со спецификой бизнеса. Согласовываем детали проекта и подписываем договор.'],
      ['c9e89176-062d-4cfa-a2e2-c2255081b4c3.svg', 'Реализуем', 'Устанавливаем и настраиваем оборудование. Программная реализация. Обучаем персонал работе с системой.'],
      ['6574c7ce-b953-4dfa-bdfe-90cc2ce1ae96.svg', 'Запускаем', 'В день открытия наши специалисты помогают вашим сотрудникам избежать ошибок при работе с системой.'],
      ['7b36ce37-e33b-4f00-ab2e-2d5c75f474ac.svg', 'Сопровождаем', 'После открытия мы предлагаем сервисное обслуживание, обучение персонала и информационную поддержку.'],
    ],
  },
  en: {
    title: 'Stages of preparation',
    cards: [
      ['b5f5a617-f874-4aee-96f2-e563b2a571aa.png', 'Plan', 'We plan the project according to the specifics of the business. We agree the details of the project and sign the contract.'],
      ['c9e89176-062d-4cfa-a2e2-c2255081b4c3.svg', 'Implement', 'We install and configure equipment and implement the software. We train staff to work with the system.'],
      ['6574c7ce-b953-4dfa-bdfe-90cc2ce1ae96.svg', 'Launch', 'On the opening day, our specialists help your employees avoid mistakes when operating the system.'],
      ['7b36ce37-e33b-4f00-ab2e-2d5c75f474ac.svg', 'Accompany', 'After opening we offer maintenance services, staff training and information support.'],
    ],
  },
};

const partnersOf = (page) => Object.entries(page).find(([k]) => /^Partners Widget/.test(k))[1];
export const PARTNERS = { ro: partnersOf(parcareRo), ru: partnersOf(parcareRu), en: partnersOf(parcareEn) };

const PAGES = [
  {
    url: '/solutii-supraveghere-pt-centrul-comercial',
    bg: 'public/widgets/files/9ac99649-029c-45cd-b57b-72002750faa8.jpg',
    ro: { hero: 'Centru comercial', bc: 'Centru comercial', h1: 'Descoperiți sistemele de supraveghere video', h2: null, ps: [
      'Soluțiile noastre de supraveghere video permit monitorizarea continuă a spațiilor comerciale, oferă control în timp real și contribuie la sporirea securității tuturor locațiilor.',
      'Puteți accesa imaginile video de oriunde, fără a fi necesară utilizarea unor echipamente suplimentare complexe. În funcție de configurația sistemului, funcționalitățile de monitorizare și gestionare sunt accesibile online, direct din contul dumneavoastră.',
    ] },
    ru: { hero: 'Торговый центр', bc: 'Торговый центр', h1: 'Откройте для себя системы видеонаблюдения', h2: null, ps: [
      'Наши решения видеонаблюдения обеспечивают непрерывный контроль торговых помещений, управление в реальном времени и повышают безопасность всех объектов.',
      'Вы можете получать доступ к видеоизображениям из любого места без необходимости в сложном дополнительном оборудовании. В зависимости от конфигурации системы функции мониторинга и управления доступны онлайн прямо из вашего аккаунта.',
    ] },
    en: { hero: 'Shopping centre', bc: 'Shopping centre', h1: 'Discover video surveillance systems', h2: null, ps: [
      'Our video surveillance solutions enable continuous monitoring of commercial spaces, provide real-time control and help increase the security of all locations.',
      'You can access video footage from anywhere, without the need for complex additional equipment. Depending on the system configuration, monitoring and management features are available online, directly from your account.',
    ] },
  },
  {
    url: '/supraveghere-pentru-comert',
    bg: 'public/widgets/files/76a03ef5-1a68-4d7a-b308-94fcf6924fea.jpg',
    ro: { hero: 'Sisteme de supraveghere video pentru comerț', bc: 'Sisteme de supraveghere video pentru comerț', h1: 'Sisteme de supraveghere video pentru comerț', h2: 'Punctele de vânzare: control, securitate și eficiență', ps: [
      'Punctele de vânzare moderne se confruntă cu numeroase provocări, de la prevenirea furturilor și monitorizarea activității personalului până la analiza fluxului de cumpărători.',
      'Sistemele de supraveghere video oferă o soluție integrată pentru gestionarea acestor provocări, permițând monitorizarea continuă a spațiilor comerciale, controlul în timp real al activității și sporirea nivelului de securitate în toate locațiile.',
      'Accesul la distanță la imaginile video, direct din contul personal, le oferă administratorilor și proprietarilor de afaceri o imagine clară asupra activității din fiecare punct de vânzare, fără a fi necesară prezența fizică la fața locului.',
    ] },
    ru: { hero: 'Системы видеонаблюдения для торговли', bc: 'Системы видеонаблюдения для торговли', h1: 'Системы видеонаблюдения для торговли', h2: 'Торговые точки: контроль, безопасность и эффективность', ps: [
      'Современные торговые точки сталкиваются с множеством задач — от предотвращения краж и контроля работы персонала до анализа потока покупателей.',
      'Системы видеонаблюдения предлагают комплексное решение этих задач: они обеспечивают непрерывный контроль торговых помещений, управление работой в реальном времени и повышение уровня безопасности на всех объектах.',
      'Удалённый доступ к видеоизображениям прямо из личного кабинета даёт администраторам и владельцам бизнеса ясную картину работы каждой торговой точки без необходимости физического присутствия на месте.',
    ] },
    en: { hero: 'Video surveillance systems for retail', bc: 'Video surveillance systems for retail', h1: 'Video surveillance systems for retail', h2: 'Points of sale: control, security and efficiency', ps: [
      'Modern points of sale face many challenges, from theft prevention and monitoring staff activity to analysing customer flow.',
      'Video surveillance systems offer an integrated solution to these challenges, enabling continuous monitoring of commercial spaces, real-time control of activity and a higher level of security across all locations.',
      'Remote access to video footage, directly from the personal account, gives administrators and business owners a clear picture of activity at every point of sale without the need for a physical presence on site.',
    ] },
  },
  {
    url: '/supraveghere-pentru-spatiu-public',
    bg: 'public/widgets/files/7d1a6001-61c0-4ecb-aa43-4eeec9fce5d4.jpg',
    ro: { hero: 'Sisteme de supraveghere video pentru spații publice', bc: 'Supraveghere spațiu public', h1: 'Sisteme de supraveghere video pentru spații publice', h2: 'Siguranță sub control', ps: [
      'Spațiile publice — parcurile, piețele, nodurile de transport și zonele comerciale — necesită o abordare specifică în ceea ce privește securitatea și menținerea ordinii publice.',
      'Sistemele de supraveghere video permit monitorizarea continuă a zonelor de interes, identificarea situațiilor de risc, intervenția rapidă în cazul incidentelor și contribuie la prevenirea activităților ilegale.',
      'Datorită accesului la distanță, direct din contul personal, operatorii și persoanele autorizate pot monitoriza în timp real locațiile supravegheate, indiferent de locul în care se află.',
      'Aceste soluții contribuie la creșterea nivelului de securitate, menținerea ordinii publice și protejarea persoanelor și a bunurilor.',
    ] },
    ru: { hero: 'Системы видеонаблюдения для общественных пространств', bc: 'Общественные пространства', h1: 'Системы видеонаблюдения для общественных пространств', h2: 'Безопасность под контролем', ps: [
      'Общественные пространства — парки, рынки, транспортные узлы и торговые зоны — требуют особого подхода к безопасности и поддержанию общественного порядка.',
      'Системы видеонаблюдения позволяют непрерывно контролировать зоны интереса, выявлять рискованные ситуации, оперативно реагировать на инциденты и помогают предотвращать противоправные действия.',
      'Благодаря удалённому доступу прямо из личного кабинета операторы и уполномоченные лица могут наблюдать за контролируемыми объектами в реальном времени, где бы они ни находились.',
      'Эти решения способствуют повышению уровня безопасности, поддержанию общественного порядка и защите людей и имущества.',
    ] },
    en: { hero: 'Video surveillance systems for public spaces', bc: 'Public space surveillance', h1: 'Video surveillance systems for public spaces', h2: 'Safety under control', ps: [
      'Public spaces — parks, markets, transport hubs and commercial areas — require a specific approach to security and public order.',
      'Video surveillance systems enable continuous monitoring of areas of interest, identification of risk situations, rapid response to incidents and help prevent illegal activity.',
      'Thanks to remote access directly from the personal account, operators and authorized persons can monitor supervised locations in real time, wherever they are.',
      'These solutions help increase the level of security, maintain public order and protect people and property.',
    ] },
  },
  {
    url: '/supraveghere-video-pentru-banca',
    bg: 'public/widgets/files/6c19670f-d8d8-4e74-a7e0-e092c03ba5c4.jpg',
    ro: { hero: 'Sisteme de supraveghere video pentru bănci', bc: 'Banca', h1: 'Sisteme de supraveghere video pentru bănci', h2: 'Protecție la fiecare nivel', ps: [
      'Mediul bancar impune cerințe ridicate de securitate, protejarea clienților, a angajaților, a numerarului și a informațiilor confidențiale fiind o prioritate.',
      'Sistemele de supraveghere video permit monitorizarea continuă a zonelor de interes, precum ghișeele bancare, trezoreriile, căile de acces și zonele în care sunt amplasate bancomatele. Monitorizarea în timp real facilitează identificarea situațiilor suspecte și intervenția promptă în cazul incidentelor de securitate.',
      'Accesul securizat la distanță, atât la imaginile în timp real, cât și la înregistrările video, permite conducerii și personalului autorizat din cadrul serviciului de securitate să monitorizeze toate locațiile bancare, indiferent de locul în care se află.',
      'Aceste soluții contribuie la creșterea nivelului de securitate, prevenirea incidentelor și protejarea persoanelor și a bunurilor.',
    ] },
    ru: { hero: 'Системы видеонаблюдения для банков', bc: 'Банк', h1: 'Системы видеонаблюдения для банков', h2: 'Защита на каждом уровне', ps: [
      'Банковская среда предъявляет высокие требования к безопасности: защита клиентов, сотрудников, наличных денег и конфиденциальной информации является приоритетом.',
      'Системы видеонаблюдения обеспечивают непрерывный контроль зон интереса — банковских касс, казначейств, путей доступа и зон размещения банкоматов. Наблюдение в реальном времени помогает выявлять подозрительные ситуации и оперативно реагировать на инциденты безопасности.',
      'Защищённый удалённый доступ как к изображениям в реальном времени, так и к видеозаписям позволяет руководству и уполномоченному персоналу службы безопасности контролировать все банковские объекты, где бы они ни находились.',
      'Эти решения способствуют повышению уровня безопасности, предотвращению инцидентов и защите людей и имущества.',
    ] },
    en: { hero: 'Video surveillance systems for banks', bc: 'Bank', h1: 'Video surveillance systems for banks', h2: 'Protection at every level', ps: [
      'The banking environment imposes high security requirements, with the protection of customers, employees, cash and confidential information being a priority.',
      'Video surveillance systems enable continuous monitoring of areas of interest, such as bank counters, treasuries, access routes and ATM areas. Real-time monitoring makes it easier to identify suspicious situations and respond promptly to security incidents.',
      'Secure remote access to both real-time images and video recordings allows management and authorized security staff to monitor all bank locations, wherever they are.',
      'These solutions help increase the level of security, prevent incidents and protect people and property.',
    ] },
  },
  {
    url: '/sisteme-de-supraveghere-video-pentru-oficii',
    bg: 'public/widgets/files/409be191-d3fc-4757-8f25-131201594737.jpg',
    ro: { hero: 'Sisteme de supraveghere video pentru birouri', bc: 'Oficii', h1: 'Sisteme de supraveghere video pentru birouri', h2: 'Ordine și siguranță', ps: [
      'Spațiul de birou nu este doar un mediu de lucru, ci și un loc în care siguranța angajaților, integritatea echipamentelor și protejarea informațiilor confidențiale reprezintă priorități.',
      'Sistemele de supraveghere video permit monitorizarea căilor de acces și a zonelor de interes, identificarea situațiilor suspecte în timp real și intervenția promptă în cazul incidentelor de securitate.',
      'Datorită accesului securizat la distanță, direct din contul personal, administratorii și persoanele autorizate pot monitoriza activitatea din spațiile de birouri, indiferent dacă se află la sediul companiei sau în afara acestuia.',
      'Aceste soluții contribuie la crearea unui mediu de lucru sigur, organizat și protejat.',
    ] },
    ru: { hero: 'Системы видеонаблюдения для офисов', bc: 'Офисы', h1: 'Системы видеонаблюдения для офисов', h2: 'Порядок и безопасность', ps: [
      'Офисное пространство — это не только рабочая среда, но и место, где приоритетами являются безопасность сотрудников, сохранность оборудования и защита конфиденциальной информации.',
      'Системы видеонаблюдения позволяют контролировать пути доступа и зоны интереса, выявлять подозрительные ситуации в реальном времени и оперативно реагировать на инциденты безопасности.',
      'Благодаря защищённому удалённому доступу прямо из личного кабинета администраторы и уполномоченные лица могут контролировать работу офисных помещений, находясь в офисе компании или за его пределами.',
      'Эти решения помогают создать безопасную, организованную и защищённую рабочую среду.',
    ] },
    en: { hero: 'Video surveillance systems for offices', bc: 'Offices', h1: 'Video surveillance systems for offices', h2: 'Order and safety', ps: [
      'An office space is not only a working environment, but also a place where the safety of employees, the integrity of equipment and the protection of confidential information are priorities.',
      'Video surveillance systems enable monitoring of access routes and areas of interest, identification of suspicious situations in real time and prompt response to security incidents.',
      'Thanks to secure remote access directly from the personal account, administrators and authorized persons can monitor activity in office spaces, whether they are at the company headquarters or away from it.',
      'These solutions help create a safe, organized and protected working environment.',
    ] },
  },
  {
    url: '/supraveghere-video-pentru-gara-si-aeroport',
    bg: 'public/widgets/files/74c79b0e-509a-4219-a066-5dd343feb5a2.jpg',
    ro: { hero: 'Sisteme de supraveghere video pentru gări și aeroporturi', bc: 'Gara/Aeroport', h1: 'Sisteme de supraveghere video pentru gări și aeroporturi', h2: 'Securitate în zonele cu flux intens de pasageri', ps: [
      'Gările și aeroporturile se numără printre cele mai aglomerate și complexe obiective din punct de vedere al securității, fiind caracterizate printr-un flux intens de pasageri și cerințe ridicate privind protecția persoanelor, a bunurilor și a infrastructurii.',
      'Sistemele de supraveghere video permit monitorizarea continuă, în timp real, a zonelor de interes, de la intrări și săli de așteptare până la peroane, terminale și puncte de control. Aceste soluții facilitează identificarea situațiilor suspecte, intervenția promptă în cazul incidentelor și coordonarea eficientă a serviciilor de securitate.',
      'Accesul securizat la distanță, direct din contul personal, permite operatorilor autorizați să monitorizeze centralizat toate locațiile, prin intermediul unei singure platforme, indiferent de locul în care se află.',
      'Aceste soluții contribuie la creșterea nivelului de securitate, gestionarea eficientă a fluxului de pasageri și menținerea ordinii în zonele de tranzit.',
    ] },
    ru: { hero: 'Системы видеонаблюдения для вокзалов и аэропортов', bc: 'Вокзал/Аэропорт', h1: 'Системы видеонаблюдения для вокзалов и аэропортов', h2: 'Безопасность в зонах интенсивного пассажиропотока', ps: [
      'Вокзалы и аэропорты относятся к самым загруженным и сложным с точки зрения безопасности объектам: для них характерны интенсивный пассажиропоток и высокие требования к защите людей, имущества и инфраструктуры.',
      'Системы видеонаблюдения обеспечивают непрерывный контроль зон интереса в реальном времени — от входов и залов ожидания до платформ, терминалов и пунктов контроля. Эти решения помогают выявлять подозрительные ситуации, оперативно реагировать на инциденты и эффективно координировать службы безопасности.',
      'Защищённый удалённый доступ прямо из личного кабинета позволяет уполномоченным операторам централизованно контролировать все объекты через единую платформу, где бы они ни находились.',
      'Эти решения способствуют повышению уровня безопасности, эффективному управлению пассажиропотоком и поддержанию порядка в транзитных зонах.',
    ] },
    en: { hero: 'Video surveillance systems for stations and airports', bc: 'Station/Airport', h1: 'Video surveillance systems for stations and airports', h2: 'Security in high-traffic passenger areas', ps: [
      'Stations and airports are among the busiest and most security-complex facilities, characterized by heavy passenger traffic and high requirements for protecting people, property and infrastructure.',
      'Video surveillance systems enable continuous real-time monitoring of areas of interest, from entrances and waiting halls to platforms, terminals and checkpoints. These solutions make it easier to identify suspicious situations, respond promptly to incidents and coordinate security services efficiently.',
      'Secure remote access, directly from the personal account, allows authorized operators to monitor all locations centrally through a single platform, wherever they are.',
      'These solutions help increase the level of security, manage passenger flow efficiently and maintain order in transit areas.',
    ] },
  },
  {
    url: '/supraveghere-video-pentru-santier',
    bg: 'public/widgets/files/746b47d0-ad9a-44a0-82d1-d556f17778c2.jpg',
    ro: { hero: 'Sisteme de supraveghere video pentru șantiere', bc: 'Șantier', h1: 'Sisteme de supraveghere video pentru șantiere', h2: 'Control și siguranță în cele mai dificile condiții', ps: [
      'Șantierele de construcții reprezintă obiective cu un nivel ridicat de risc, caracterizate prin prezența echipamentelor costisitoare, a materialelor de construcție, a zonelor cu acces dificil și prin necesitatea monitorizării permanente.',
      'Sistemele de supraveghere video permit monitorizarea continuă a zonelor de lucru, verificarea respectării normelor de securitate și sănătate în muncă, identificarea accesului neautorizat și intervenția promptă în cazul incidentelor, contribuind la prevenirea furturilor și a actelor de vandalism.',
      'Accesul securizat la distanță, direct din contul personal, permite managerilor de proiect și persoanelor autorizate să monitorizeze în timp real activitatea de pe șantier, indiferent de momentul zilei sau de locul în care se află.',
      'Aceste soluții contribuie la protejarea echipamentelor și a materialelor de construcție, sporirea siguranței angajaților și gestionarea eficientă a activității pe șantier.',
    ] },
    ru: { hero: 'Системы видеонаблюдения для стройплощадок', bc: 'Стройплощадка', h1: 'Системы видеонаблюдения для стройплощадок', h2: 'Контроль и безопасность в самых сложных условиях', ps: [
      'Строительные площадки относятся к объектам с высоким уровнем риска: на них находятся дорогостоящее оборудование и строительные материалы, есть труднодоступные зоны и требуется постоянный контроль.',
      'Системы видеонаблюдения обеспечивают непрерывный контроль рабочих зон, проверку соблюдения норм охраны и безопасности труда, выявление несанкционированного доступа и оперативное реагирование на инциденты, помогая предотвращать кражи и акты вандализма.',
      'Защищённый удалённый доступ прямо из личного кабинета позволяет руководителям проектов и уполномоченным лицам контролировать работу на площадке в реальном времени, в любое время суток и из любого места.',
      'Эти решения помогают защитить оборудование и строительные материалы, повысить безопасность сотрудников и эффективно управлять работой на площадке.',
    ] },
    en: { hero: 'Video surveillance systems for construction sites', bc: 'Construction site', h1: 'Video surveillance systems for construction sites', h2: 'Control and safety in the toughest conditions', ps: [
      'Construction sites are high-risk facilities, characterized by costly equipment, building materials, hard-to-access areas and the need for permanent monitoring.',
      'Video surveillance systems enable continuous monitoring of work areas, verification of compliance with health and safety rules, identification of unauthorized access and prompt response to incidents, helping prevent theft and vandalism.',
      'Secure remote access, directly from the personal account, allows project managers and authorized persons to monitor site activity in real time, at any time of day and from anywhere.',
      'These solutions help protect equipment and building materials, increase employee safety and manage site activity efficiently.',
    ] },
  },
  {
    url: '/supraveghere-video-pentru-fabrica',
    bg: 'public/widgets/files/97fb7042-d540-485f-9e67-518f78a2c11e.jpg',
    ro: { hero: 'Sisteme de supraveghere video pentru fabrici și unități de producție', bc: 'Industrie', h1: 'Sisteme de supraveghere video pentru fabrici și unități de producție', h2: 'Siguranță și eficiența proceselor de producție', ps: [
      'Unitățile de producție necesită o abordare specifică în ceea ce privește securitatea și monitorizarea activității. Pe lângă protejarea persoanelor și a bunurilor, respectarea proceselor tehnologice, a normelor de securitate și sănătate în muncă, precum și menținerea integrității echipamentelor reprezintă priorități.',
      'Sistemele de supraveghere video permit monitorizarea continuă, în timp real, a halelor de producție, zonelor de depozitare, căilor de acces și perimetrului industrial. Aceste soluții facilitează identificarea abaterilor de la procedurile operaționale, detectarea situațiilor de risc și intervenția promptă în cazul incidentelor.',
      'Accesul securizat la distanță, direct din contul personal, permite conducerii și persoanelor autorizate să monitorizeze centralizat activitatea din sectoarele de producție, indiferent de momentul zilei sau de locul în care se află.',
      'Aceste soluții contribuie la sporirea siguranței angajaților, protejarea echipamentelor și a materiilor prime, reducerea riscurilor operaționale și eficientizarea proceselor de producție.',
    ] },
    ru: { hero: 'Системы видеонаблюдения для фабрик и производств', bc: 'Промышленность', h1: 'Системы видеонаблюдения для фабрик и производств', h2: 'Безопасность и эффективность производственных процессов', ps: [
      'Производственные объекты требуют особого подхода к безопасности и контролю работы. Помимо защиты людей и имущества, приоритетами являются соблюдение технологических процессов, норм охраны и безопасности труда, а также сохранность оборудования.',
      'Системы видеонаблюдения обеспечивают непрерывный контроль в реальном времени за производственными цехами, складскими зонами, путями доступа и промышленным периметром. Эти решения помогают выявлять отклонения от операционных процедур, обнаруживать рискованные ситуации и оперативно реагировать на инциденты.',
      'Защищённый удалённый доступ прямо из личного кабинета позволяет руководству и уполномоченным лицам централизованно контролировать работу производственных участков, в любое время суток и из любого места.',
      'Эти решения способствуют повышению безопасности сотрудников, защите оборудования и сырья, снижению операционных рисков и повышению эффективности производственных процессов.',
    ] },
    en: { hero: 'Video surveillance systems for factories and production units', bc: 'Industry', h1: 'Video surveillance systems for factories and production units', h2: 'Safety and efficiency of production processes', ps: [
      'Production units require a specific approach to security and activity monitoring. In addition to protecting people and property, compliance with technological processes, health and safety rules and the integrity of equipment are priorities.',
      'Video surveillance systems enable continuous real-time monitoring of production halls, storage areas, access routes and the industrial perimeter. These solutions make it easier to identify deviations from operational procedures, detect risk situations and respond promptly to incidents.',
      'Secure remote access, directly from the personal account, allows management and authorized persons to monitor production activity centrally, at any time of day and from anywhere.',
      'These solutions help increase employee safety, protect equipment and raw materials, reduce operational risks and make production processes more efficient.',
    ] },
  },
];

// "Proiecte finalizate" slider shared by all surveillance/digital-signage sub-pages.
export const PROJECTS = {
  ro: {
    title: 'Proiecte finalizate',
    slides: [
      { title: 'Fuior Gourmet', description: 'O gamă de echipamente performante care necesită o pregătire minimă a personalului.', image: { path: 'public/widgets/files/37669ff5-92d4-4806-be42-acf34e23c0fd.jpg' } },
      { title: 'Steak Me', description: 'Automatizarea barului și instruirea personalului s-au desfășurat rapid și fără probleme.', image: { path: 'public/widgets/files/c5453a0a-4423-4510-a19c-fe0e7932beb2.png' } },
    ],
  },
  ru: {
    title: 'Завершённые проекты',
    slides: [
      { title: 'Fuior Gourmet', description: 'Комплект производительного оборудования, требующего минимального обучения персонала.', image: { path: 'public/widgets/files/37669ff5-92d4-4806-be42-acf34e23c0fd.jpg' } },
      { title: 'Steak Me', description: 'Автоматизация бара и обучение персонала прошли быстро и без проблем.', image: { path: 'public/widgets/files/c5453a0a-4423-4510-a19c-fe0e7932beb2.png' } },
    ],
  },
  en: {
    title: 'Completed projects',
    slides: [
      { title: 'Fuior Gourmet', description: 'A range of high-performance equipment that requires minimal staff training.', image: { path: 'public/widgets/files/37669ff5-92d4-4806-be42-acf34e23c0fd.jpg' } },
      { title: 'Steak Me', description: 'Bar automation and staff training were completed quickly and without problems.', image: { path: 'public/widgets/files/c5453a0a-4423-4510-a19c-fe0e7932beb2.png' } },
    ],
  },
};

const blocks = (p, lang) => [
  { type: 'hero', title: p[lang].hero, bgImage: { path: p.bg }, overlay: 'transparent' },
  {
    type: 'breadcrumbs',
    items: [
      { title: BC[lang][0], link: '/' },
      { title: BC[lang][1], link: '/' },
      { title: BC[lang][2], link: '/supraveghere-video' },
      { title: p[lang].bc },
    ],
  },
  {
    type: 'intro',
    title: `<h2><strong>${p[lang].h2 || p[lang].h1}</strong></h2>`,
    description: p[lang].ps.map((t) => `<p>${t}</p>`).join(''),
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

export const SURVEILLANCE_PAGES = Object.fromEntries(
  PAGES.map((p) => [p.url, {
    ro: { blocks: blocks(p, 'ro') },
    ru: { blocks: blocks(p, 'ru') },
    en: { blocks: blocks(p, 'en') },
  }])
);
