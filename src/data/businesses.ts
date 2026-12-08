export type CheckStatus = 'ok' | 'warning';

export interface CheckBlock {
  status: CheckStatus;
  title: string;
  note: string;
}

export interface BusinessCheck {
  documents: CheckBlock;
  finance: CheckBlock;
  legal: CheckBlock;
  debts: CheckBlock;
}

export interface BusinessDoc {
  name: string;
  meta: string;
}

export interface Business {
  id: string;
  title: string;
  industry: string;
  city: string;
  price: number;
  priceRange: [number, number];
  monthlyRevenue: number;
  monthlyProfit: number;
  paybackMonths: number;
  ageLabel: string;
  employees: number;
  format: string;
  description: string;
  fullDescription: string[];
  photo: string;
  photosCount: number;
  premium: boolean;
  preVerified: boolean;
  documents: BusinessDoc[];
  check: BusinessCheck;
}

const ok = (title: string, note: string): CheckBlock => ({ status: 'ok', title, note });
const warn = (title: string, note: string): CheckBlock => ({ status: 'warning', title, note });

const STD_DOCS: BusinessDoc[] = [
  { name: 'Выписка из ЕГРЮЛ', meta: 'PDF · демо' },
  { name: 'Отчёт о финансовых результатах за 12 мес.', meta: 'PDF · демо' },
  { name: 'Справка об отсутствии задолженности по налогам', meta: 'PDF · демо' },
];

const FULL_CHECK: BusinessCheck = {
  documents: ok('Документы в порядке', 'Учредительные документы и выписка ЕГРЮЛ действительны, изменений за 12 месяцев не вносилось.'),
  finance: ok('Финансы подтверждены', 'Обороты по расчётному счёту соответствуют заявленной выручке (отклонение < 5%).'),
  legal: ok('Юридическая чистота', 'Судебных споров, исполнительных производств и залогов не выявлено.'),
  debts: ok('Задолженностей нет', 'Налоговая задолженность и долги перед контрагентами не выявлены.'),
};

export const BUSINESSES: Business[] = [
  // ── Общепит (4) ──
  {
    id: 'coffee-points',
    title: 'Сеть кофе-поинтов в бизнес-центрах',
    industry: 'Общепит',
    city: 'Москва',
    price: 9_200_000,
    priceRange: [8_400_000, 9_800_000],
    monthlyRevenue: 1_900_000,
    monthlyProfit: 710_000,
    paybackMonths: 13,
    ageLabel: '5 лет',
    employees: 9,
    format: '3 точки · 45 м²',
    description: 'Три компактные точки с единым производством и долгосрочной арендой.',
    fullDescription: [
      'Сеть из трёх кофе-поинтов в крупных бизнес-центрах Москвы. Единый заготовочный цех снижает себестоимость, договоры аренды заключены на 5+ лет с фиксированной индексацией.',
      'База постоянных гостей — сотрудники бизнес-центров, выручка стабильна в течение года. Персонал укомплектован, управляющий готов остаться на переходный период.',
    ],
    photo: 'photos/cafe.jpg',
    photosCount: 15,
    premium: true,
    preVerified: true,
    documents: STD_DOCS,
    check: FULL_CHECK,
  },
  {
    id: 'italian-restaurant',
    title: 'Ресторан итальянской кухни в центре',
    industry: 'Общепит',
    city: 'Москва',
    price: 18_500_000,
    priceRange: [16_800_000, 19_500_000],
    monthlyRevenue: 4_100_000,
    monthlyProfit: 950_000,
    paybackMonths: 19,
    ageLabel: '7 лет',
    employees: 22,
    format: '180 м² · 86 посадочных мест',
    description: 'Действующий ресторан с шеф-командой, винной картой и постоянной аудиторией.',
    fullDescription: [
      'Ресторан полного цикла в пешей доступности от метро. Лицензия на алкоголь действует до 2028 года, концепция и меню отработаны.',
      'Продажа вместе с оборудованием кухни, мебелью и обученной командой. Высокий рейтинг на картах и в гидах.',
    ],
    photo: 'photos/restaurant.jpg',
    photosCount: 21,
    premium: false,
    preVerified: true,
    documents: STD_DOCS,
    check: FULL_CHECK,
  },
  {
    id: 'pizzeria-metro',
    title: 'Пиццерия у метро с доставкой',
    industry: 'Общепит',
    city: 'Санкт-Петербург',
    price: 4_800_000,
    priceRange: [4_100_000, 5_200_000],
    monthlyRevenue: 1_450_000,
    monthlyProfit: 380_000,
    paybackMonths: 13,
    ageLabel: '3 года',
    employees: 8,
    format: '60 м² + доставка',
    description: 'Зал на 24 места и налаженная доставка по району с собственной курьерской службой.',
    fullDescription: [
      'Пиццерия у выхода из метро в густонаселённом районе. 55% выручки — доставка через собственное приложение и агрегаторы.',
      'Оборудование в собственности, рецептуры и поставщики стабильны более двух лет.',
    ],
    photo: 'photos/pizza.jpg',
    photosCount: 9,
    premium: false,
    preVerified: false,
    documents: STD_DOCS,
    check: FULL_CHECK,
  },
  {
    id: 'bakery-kazan',
    title: 'Пекарня-кондитерская полного цикла',
    industry: 'Общепит',
    city: 'Казань',
    price: 3_200_000,
    priceRange: [2_700_000, 3_500_000],
    monthlyRevenue: 980_000,
    monthlyProfit: 260_000,
    paybackMonths: 12,
    ageLabel: '4 года',
    employees: 7,
    format: '75 м² · производство + витрина',
    description: 'Собственное производство, витрина при пекарне и контракты с пятью кофейнями города.',
    fullDescription: [
      'Пекарня работает в формате «производство + витрина». Оптовые контракты с кофейнями дают около 40% выручки.',
      'Печи и холодильное оборудование обслужены, технологические карты переданы новому собственнику.',
    ],
    photo: 'photos/bakery.jpg',
    photosCount: 11,
    premium: false,
    preVerified: false,
    documents: STD_DOCS,
    check: {
      ...FULL_CHECK,
      finance: warn('Есть расхождения в отчётности', 'За два месяца обороты по счёту ниже заявленных на 12–15%. Запросите актуальную выписку за 12 месяцев.'),
    },
  },
  // ── Розница (4) ──
  {
    id: 'home-goods-shop',
    title: 'Интернет-магазин товаров для дома',
    industry: 'Розница',
    city: 'Москва',
    price: 6_700_000,
    priceRange: [5_900_000, 7_300_000],
    monthlyRevenue: 2_300_000,
    monthlyProfit: 550_000,
    paybackMonths: 13,
    ageLabel: '4 года',
    employees: 5,
    format: 'Онлайн + шоурум 40 м²',
    description: 'Прибыльный бренд с собственным сайтом, кабинетами на маркетплейсах и остатками.',
    fullDescription: [
      'Магазин товаров для дома: собственный сайт (35% продаж), Wildberries и Ozon (65%). Передаётся с товарными остатками и аккаунтами маркетплейсов.',
      'Прямые контракты с шестью поставщиками, отлаженная логистика и упаковка.',
    ],
    photo: 'photos/retail.jpg',
    photosCount: 12,
    premium: true,
    preVerified: false,
    documents: STD_DOCS,
    check: FULL_CHECK,
  },
  {
    id: 'grocery-nsk',
    title: 'Продуктовый магазин «у дома»',
    industry: 'Розница',
    city: 'Новосибирск',
    price: 5_400_000,
    priceRange: [4_800_000, 5_900_000],
    monthlyRevenue: 3_100_000,
    monthlyProfit: 410_000,
    paybackMonths: 13,
    ageLabel: '6 лет',
    employees: 6,
    format: '110 м² · спальный район',
    description: 'Магазин шаговой доступности с оформленной лицензией и стабильным потоком жителей района.',
    fullDescription: [
      'Магазин в спальном районе с населением 25 000+ жителей в радиусе 500 м. Лицензия на алкоголь продлена.',
      'Аренда с правом продления на 5 лет, торговое оборудование и холодильники в собственности.',
    ],
    photo: 'photos/grocery.jpg',
    photosCount: 8,
    premium: false,
    preVerified: false,
    documents: STD_DOCS,
    check: FULL_CHECK,
  },
  {
    id: 'flower-shop',
    title: 'Цветочный магазин с доставкой',
    industry: 'Розница',
    city: 'Москва',
    price: 2_300_000,
    priceRange: [1_900_000, 2_600_000],
    monthlyRevenue: 760_000,
    monthlyProfit: 190_000,
    paybackMonths: 12,
    ageLabel: '3 года',
    employees: 3,
    format: '25 м² + онлайн-витрина',
    description: 'Магазин у станции метро, своя доставка букетов и подписочная модель для офисов.',
    fullDescription: [
      'Цветочный магазин с высокой проходимостью. Запущена подписка на еженедельные букеты для 14 офисов.',
      'Прямые поставки с трёх баз, холодильная камера нового поколения.',
    ],
    photo: 'photos/flowers.jpg',
    photosCount: 7,
    premium: false,
    preVerified: false,
    documents: STD_DOCS,
    check: {
      ...FULL_CHECK,
      documents: warn('Не хватает документов', 'Не приложен действующий договор аренды. Запросите у продавца договор с отметкой о продлении.'),
    },
  },
  {
    id: 'minimarket-24',
    title: 'Минимаркет 24/7 на трассе',
    industry: 'Розница',
    city: 'Екатеринбург',
    price: 7_800_000,
    priceRange: [7_000_000, 8_500_000],
    monthlyRevenue: 3_800_000,
    monthlyProfit: 620_000,
    paybackMonths: 13,
    ageLabel: '8 лет',
    employees: 8,
    format: '95 м² · круглосуточно',
    description: 'Круглосуточный минимаркет на оживлённой трассе с кофе-зоной и кулинарией.',
    fullDescription: [
      'Минимаркет работает 24/7 на выезде из города: стабильный поток дальнобойщиков и дачников круглый год.',
      'Кофе-зона и собственная кулинария дают 30% маржинального дохода.',
    ],
    photo: 'photos/minimarket.jpg',
    photosCount: 10,
    premium: false,
    preVerified: false,
    documents: STD_DOCS,
    check: FULL_CHECK,
  },
  // ── Услуги (4) ──
  {
    id: 'barbershop',
    title: 'Барбершоп в деловом квартале',
    industry: 'Услуги',
    city: 'Москва',
    price: 3_900_000,
    priceRange: [3_400_000, 4_300_000],
    monthlyRevenue: 1_150_000,
    monthlyProfit: 320_000,
    paybackMonths: 12,
    ageLabel: '4 года',
    employees: 6,
    format: '70 м² · 4 кресла',
    description: 'Четыре кресла, запись на две недели вперёд и корпоративные контракты с офисами рядом.',
    fullDescription: [
      'Барбершоп в деловом квартале: основная аудитория — сотрудники близлежащих офисов, корпоративные сертификаты.',
      'Команда мастеров работает с открытия, база клиентов 3 500+ контактов передаётся новому владельцу.',
    ],
    photo: 'photos/barber.jpg',
    photosCount: 9,
    premium: false,
    preVerified: false,
    documents: STD_DOCS,
    check: FULL_CHECK,
  },
  {
    id: 'carwash-self',
    title: 'Автомойка самообслуживания на 6 постов',
    industry: 'Услуги',
    city: 'Санкт-Петербург',
    price: 11_000_000,
    priceRange: [10_200_000, 12_000_000],
    monthlyRevenue: 1_650_000,
    monthlyProfit: 780_000,
    paybackMonths: 14,
    ageLabel: '5 лет',
    employees: 3,
    format: '6 постов · 900 м² участок',
    description: 'Шесть постов самообслуживания на арендованном участке с долгосрочным договором.',
    fullDescription: [
      'Мойка самообслуживания работает круглосуточно, минимальный штат — два оператора посменно.',
      'Оборудование Kärcher, участок в долгосрочной аренде до 2032 года, платёжные терминалы и приложение лояльности.',
    ],
    photo: 'photos/carwash.jpg',
    photosCount: 8,
    premium: false,
    preVerified: true,
    documents: STD_DOCS,
    check: FULL_CHECK,
  },
  {
    id: 'language-school',
    title: 'Школа английского языка',
    industry: 'Услуги',
    city: 'Москва',
    price: 2_700_000,
    priceRange: [2_300_000, 3_000_000],
    monthlyRevenue: 890_000,
    monthlyProfit: 240_000,
    paybackMonths: 11,
    ageLabel: '6 лет',
    employees: 9,
    format: '3 кабинета · офлайн + онлайн',
    description: 'Лицензированная школа с командой преподавателей и 240 действующими учениками.',
    fullDescription: [
      'Школа работает офлайн и онлайн, образовательная лицензия действующая. 240 учеников на абонементах.',
      'Методические материалы и CRM с базой клиентов включены в стоимость.',
    ],
    photo: 'photos/school.jpg',
    photosCount: 6,
    premium: false,
    preVerified: false,
    documents: STD_DOCS,
    check: {
      ...FULL_CHECK,
      legal: warn('Требует внимания', 'Образовательная лицензия оформлена на другое юрлицо продавца. Уточните порядок переоформления лицензии при сделке.'),
    },
  },
  {
    id: 'kids-center',
    title: 'Детский развивающий центр',
    industry: 'Услуги',
    city: 'Краснодар',
    price: 3_500_000,
    priceRange: [3_000_000, 3_900_000],
    monthlyRevenue: 1_050_000,
    monthlyProfit: 290_000,
    paybackMonths: 12,
    ageLabel: '5 лет',
    employees: 11,
    format: '140 м² · 6 групп',
    description: 'Центр с шестью группами, логопедом и подготовкой к школе, заполненность 85%.',
    fullDescription: [
      'Развивающий центр в новом жилом районе с высокой рождаемостью. Лист ожидания на подготовку к школе.',
      'Договор аренды с льготной ставкой от города, лицензия и санитарные заключения в порядке.',
    ],
    photo: 'photos/kids.jpg',
    photosCount: 8,
    premium: false,
    preVerified: false,
    documents: STD_DOCS,
    check: FULL_CHECK,
  },
  // ── Производство (3) ──
  {
    id: 'packaging-plant',
    title: 'Производство упаковки со складом',
    industry: 'Производство',
    city: 'Московская область',
    price: 45_000_000,
    priceRange: [41_000_000, 48_000_000],
    monthlyRevenue: 9_800_000,
    monthlyProfit: 2_900_000,
    paybackMonths: 16,
    ageLabel: '9 лет',
    employees: 34,
    format: '2 400 м² · собственность',
    description: 'Завод картонной упаковки с парком из 12 машин и контрактами с федеральными сетями.',
    fullDescription: [
      'Производство гофрокартона и упаковки: 12 машин, помещение и земля в собственности.',
      'Долгосрочные контракты с тремя федеральными ритейлерами покрывают 70% мощностей.',
    ],
    photo: 'photos/warehouse.jpg',
    photosCount: 14,
    premium: true,
    preVerified: true,
    documents: STD_DOCS,
    check: FULL_CHECK,
  },
  {
    id: 'print-house',
    title: 'Типография полного цикла',
    industry: 'Производство',
    city: 'Санкт-Петербург',
    price: 8_900_000,
    priceRange: [7_900_000, 9_600_000],
    monthlyRevenue: 2_100_000,
    monthlyProfit: 610_000,
    paybackMonths: 15,
    ageLabel: '11 лет',
    employees: 12,
    format: '320 м² · цифра + офсет',
    description: 'Цифровая и офсетная печать, постоянные корпоративные заказчики, тендерный отдел.',
    fullDescription: [
      'Типография с 11-летней историей: офсет, цифра, постпечатная отделка. Выиграны три гос-контракта на 2027 год.',
      'Оборудование обслуживается по контракту, клиентская база 400+ компаний.',
    ],
    photo: 'photos/printshop.jpg',
    photosCount: 10,
    premium: false,
    preVerified: false,
    documents: STD_DOCS,
    check: FULL_CHECK,
  },
  {
    id: 'furniture-factory',
    title: 'Мебельное производство на заказ',
    industry: 'Производство',
    city: 'Нижний Новгород',
    price: 14_000_000,
    priceRange: [12_500_000, 15_500_000],
    monthlyRevenue: 4_300_000,
    monthlyProfit: 1_050_000,
    paybackMonths: 13,
    ageLabel: '7 лет',
    employees: 18,
    format: '800 м² · ЧПУ-участок',
    description: 'Корпусная мебель на заказ: ЧПУ-станки, шоурум и договоры с девелоперами.',
    fullDescription: [
      'Производство корпусной мебели с ЧПУ-участком и шоурумом. Два договора с девелоперами на комплектацию квартир.',
      'Портфель заказов на 4 месяца вперёд, бригады сборщиков в штате.',
    ],
    photo: 'photos/furniture.jpg',
    photosCount: 12,
    premium: false,
    preVerified: false,
    documents: STD_DOCS,
    check: FULL_CHECK,
  },
  // ── IT и онлайн (3) ──
  {
    id: 'saas-smallbiz',
    title: 'SaaS-сервис для малого бизнеса',
    industry: 'IT и онлайн',
    city: 'Вся Россия',
    price: 15_400_000,
    priceRange: [13_800_000, 16_900_000],
    monthlyRevenue: 1_300_000,
    monthlyProfit: 920_000,
    paybackMonths: 17,
    ageLabel: '5 лет',
    employees: 6,
    format: 'Подписка · 1 900 клиентов',
    description: 'Облачная платформа с подписной моделью и низким оттоком клиентов.',
    fullDescription: [
      'SaaS для учёта и аналитики малого бизнеса: 1 900 платящих компаний, отток менее 3% в месяц.',
      'Код и инфраструктура задокументированы, команда разработки готова остаться на контракте.',
    ],
    photo: 'photos/saas.jpg',
    photosCount: 6,
    premium: true,
    preVerified: true,
    documents: STD_DOCS,
    check: FULL_CHECK,
  },
  {
    id: 'web-agency',
    title: 'IT-агентство веб-разработки',
    industry: 'IT и онлайн',
    city: 'Москва',
    price: 9_800_000,
    priceRange: [8_600_000, 10_900_000],
    monthlyRevenue: 2_600_000,
    monthlyProfit: 840_000,
    paybackMonths: 12,
    ageLabel: '6 лет',
    employees: 14,
    format: 'Проекты + поддержка',
    description: 'Агентство с портфелем из 60+ проектов и контрактами на поддержку с ежемесячной оплатой.',
    fullDescription: [
      'Веб-разработка и поддержка: 60+ реализованных проектов, 18 действующих контрактов на абонентское обслуживание.',
      'Команда разработчиков и дизайнеров в штате, процессы настроены в трекере.',
    ],
    photo: 'photos/itoffice.jpg',
    photosCount: 7,
    premium: false,
    preVerified: false,
    documents: STD_DOCS,
    check: FULL_CHECK,
  },
  {
    id: 'online-design-school',
    title: 'Онлайн-школа дизайна',
    industry: 'IT и онлайн',
    city: 'Вся Россия',
    price: 5_600_000,
    priceRange: [4_900_000, 6_200_000],
    monthlyRevenue: 1_400_000,
    monthlyProfit: 470_000,
    paybackMonths: 12,
    ageLabel: '4 года',
    employees: 8,
    format: 'Онлайн · 3 курса',
    description: 'Три флагманских курса, методисты в штате и 40% повторных продаж.',
    fullDescription: [
      'Онлайн-школа с тремя флагманскими курсами по дизайну. 40% учеников покупают второй курс.',
      'Платформа, контент и команда методистов передаются целиком.',
    ],
    photo: 'photos/online.jpg',
    photosCount: 5,
    premium: false,
    preVerified: false,
    documents: STD_DOCS,
    check: FULL_CHECK,
  },
  // ── Красота и здоровье (3) ──
  {
    id: 'beauty-salon',
    title: 'Салон красоты премиум-сегмента',
    industry: 'Красота и здоровье',
    city: 'Москва',
    price: 4_600_000,
    priceRange: [4_000_000, 5_100_000],
    monthlyRevenue: 1_250_000,
    monthlyProfit: 350_000,
    paybackMonths: 13,
    ageLabel: '5 лет',
    employees: 9,
    format: '95 м² · 6 кабинетов',
    description: 'Шесть кабинетов, аппаратная косметология и база из 2 800 постоянных клиентов.',
    fullDescription: [
      'Салон в премиальном жилом комплексе: парикмахерский зал, косметология, маникюр.',
      'Аппараты LPG и лазерной эпиляции в собственности, действующие сертификаты.',
    ],
    photo: 'photos/salon.jpg',
    photosCount: 9,
    premium: false,
    preVerified: false,
    documents: STD_DOCS,
    check: FULL_CHECK,
  },
  {
    id: 'dental-clinic',
    title: 'Стоматологическая клиника',
    industry: 'Красота и здоровье',
    city: 'Москва',
    price: 22_000_000,
    priceRange: [20_000_000, 24_000_000],
    monthlyRevenue: 5_200_000,
    monthlyProfit: 1_400_000,
    paybackMonths: 16,
    ageLabel: '8 лет',
    employees: 15,
    format: '210 м² · 4 кресла',
    description: 'Медицинская лицензия, четыре кресла, рентген-кабинет и стабильная запись.',
    fullDescription: [
      'Клиника полного профиля: терапия, ортопедия, имплантология. Медицинская лицензия бессрочная.',
      'Запись на 3 недели вперёд, средний чек выше рынка за счёт комплексных планов лечения.',
    ],
    photo: 'photos/dental.jpg',
    photosCount: 11,
    premium: true,
    preVerified: false,
    documents: STD_DOCS,
    check: FULL_CHECK,
  },
  {
    id: 'spa-sochi',
    title: 'Спа-салон у набережной',
    industry: 'Красота и здоровье',
    city: 'Сочи',
    price: 6_200_000,
    priceRange: [5_400_000, 6_900_000],
    monthlyRevenue: 1_500_000,
    monthlyProfit: 430_000,
    paybackMonths: 14,
    ageLabel: '4 года',
    employees: 7,
    format: '130 м² · 5 кабинетов',
    description: 'Круглогодичный спрос за счёт туристического потока и программ для локальных клиентов.',
    fullDescription: [
      'Спа-салон в курортной зоне: массаж, обёртывания, сауна. Абонементы для локальных клиентов сглаживают сезонность.',
      'Договор аренды до 2030 года, оборудование фирменное, обученный персонал.',
    ],
    photo: 'photos/spa.jpg',
    photosCount: 8,
    premium: false,
    preVerified: false,
    documents: STD_DOCS,
    check: FULL_CHECK,
  },
  // ── Спорт (3) ──
  {
    id: 'fitness-club',
    title: 'Фитнес-клуб с бассейном',
    industry: 'Спорт',
    city: 'Москва',
    price: 19_000_000,
    priceRange: [17_200_000, 20_500_000],
    monthlyRevenue: 4_600_000,
    monthlyProfit: 1_250_000,
    paybackMonths: 15,
    ageLabel: '6 лет',
    employees: 24,
    format: '1 200 м² · бассейн 25 м',
    description: 'Клуб с бассейном и групповыми программами, 1 600 действующих карт.',
    fullDescription: [
      'Фитнес-клуб полного формата: тренажёрный зал, бассейн 25 м, две студии групповых программ.',
      '1 600 действующих клубных карт, 60% продлены на год вперёд.',
    ],
    photo: 'photos/gym.jpg',
    photosCount: 13,
    premium: false,
    preVerified: true,
    documents: STD_DOCS,
    check: FULL_CHECK,
  },
  {
    id: 'martial-arts',
    title: 'Школа единоборств для детей и взрослых',
    industry: 'Спорт',
    city: 'Воронеж',
    price: 2_900_000,
    priceRange: [2_400_000, 3_200_000],
    monthlyRevenue: 720_000,
    monthlyProfit: 230_000,
    paybackMonths: 13,
    ageLabel: '4 года',
    employees: 6,
    format: '220 м² · 2 зала',
    description: 'Два зала, тренерский состав с регалиями и 300 учеников на абонементах.',
    fullDescription: [
      'Школа единоборств: джиу-джитсу, бокс, ММА. 300 учеников, детские группы заполнены.',
      'Спортивное покрытие и инвентарь в отличном состоянии, тренеры остаются.',
    ],
    photo: 'photos/crossfit.jpg',
    photosCount: 7,
    premium: false,
    preVerified: false,
    documents: STD_DOCS,
    check: {
      ...FULL_CHECK,
      debts: warn('Есть долг по аренде', 'По данным проверки числится задолженность по аренде за 2 месяца (~180 000 ₽). Запросите акт о взаиморасчётах с арендодателем.'),
    },
  },
  {
    id: 'yoga-studio',
    title: 'Йога-студия в историческом центре',
    industry: 'Спорт',
    city: 'Санкт-Петербург',
    price: 3_300_000,
    priceRange: [2_800_000, 3_700_000],
    monthlyRevenue: 830_000,
    monthlyProfit: 270_000,
    paybackMonths: 12,
    ageLabel: '5 лет',
    employees: 7,
    format: '110 м² · 2 зала',
    description: 'Два зала, расписание с утра до вечера и комьюнити из 900 подписчиков студии.',
    fullDescription: [
      'Йога-студия с двумя залами и магазином товаров для практики. Регулярные ретриты и воркшопы.',
      'База 900 активных клиентов, абонементы составляют 70% выручки.',
    ],
    photo: 'photos/yoga.jpg',
    photosCount: 8,
    premium: false,
    preVerified: false,
    documents: STD_DOCS,
    check: FULL_CHECK,
  },
];

export const INDUSTRIES = ['Общепит', 'Розница', 'Услуги', 'Производство', 'IT и онлайн', 'Красота и здоровье', 'Спорт'];

export const CITIES = [...new Set(BUSINESSES.map((b) => b.city))];

export function formatRub(n: number): string {
  return n.toLocaleString('ru-RU') + ' ₽';
}

export function checkPassed(b: Business): boolean {
  return Object.values(b.check).every((c) => c.status === 'ok');
}

/** Дата проверки для каждого блока отчёта (детерминировано по id — демо). */
function hashId(id: string): number {
  let h = 0;
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) % 9973;
  return h;
}

const fmtDay = (n: number) => `${String(n).padStart(2, '0')}.11.2026`;

export function checkDates(b: Business): Record<keyof BusinessCheck, string> {
  const base = hashId(b.id);
  return {
    documents: fmtDay(10 + (base % 15)),
    finance: fmtDay(11 + ((base + 2) % 15)),
    legal: fmtDay(12 + ((base + 5) % 15)),
    debts: fmtDay(13 + ((base + 7) % 15)),
  };
}

/** Общая дата отчёта — дата последнего (завершающего) блока. */
export function checkedAt(b: Business): string {
  return checkDates(b).debts;
}

/** Активы и обязательства по бизнесу (демо). ok=false — требует внимания. */
export interface Obligation {
  label: string;
  value: string;
  ok: boolean;
}

const NO_OBLIGATIONS: Obligation[] = [
  { label: 'Кредиты и займы', value: 'Не выявлены', ok: true },
  { label: 'Лизинг', value: 'Не выявлен', ok: true },
  { label: 'Долг по аренде', value: 'Не выявлен', ok: true },
];

const OBLIGATIONS: Record<string, Obligation[]> = {
  'italian-restaurant': [
    { label: 'Кредиты и займы', value: 'Не выявлены', ok: true },
    { label: 'Лизинг', value: 'Кухонное оборудование · остаток 1,1 млн ₽ до 03.2027', ok: true },
    { label: 'Долг по аренде', value: 'Не выявлен', ok: true },
  ],
  'carwash-self': [
    { label: 'Кредиты и займы', value: 'Не выявлены', ok: true },
    { label: 'Лизинг', value: 'Оборудование Kärcher · остаток 1,9 млн ₽ до 08.2028', ok: true },
    { label: 'Долг по аренде', value: 'Не выявлен', ok: true },
  ],
  'dental-clinic': [
    { label: 'Кредиты и займы', value: 'Кредит на рентген-кабинет · остаток 3,6 млн ₽', ok: true },
    { label: 'Лизинг', value: 'Не выявлен', ok: true },
    { label: 'Долг по аренде', value: 'Не выявлен', ok: true },
  ],
  'fitness-club': [
    { label: 'Кредиты и займы', value: 'Кредит на ремонт бассейна · остаток 2,4 млн ₽', ok: true },
    { label: 'Лизинг', value: 'Не выявлен', ok: true },
    { label: 'Долг по аренде', value: 'Не выявлен', ok: true },
  ],
  'martial-arts': [
    { label: 'Кредиты и займы', value: 'Не выявлены', ok: true },
    { label: 'Лизинг', value: 'Не выявлен', ok: true },
    { label: 'Долг по аренде', value: '~180 000 ₽ за 2 месяца · требует акта взаиморасчётов', ok: false },
  ],
};

export function obligationsFor(b: Business): Obligation[] {
  return OBLIGATIONS[b.id] ?? NO_OBLIGATIONS;
}
