/**
 * Каталог услуг и отделений Соцфонда КР (демо).
 * Сюда можно добавлять новые услуги и филиалы.
 */
(function (global) {
  /** Группы услуг для выпадающих списков */
  var BOOKING_SERVICE_GROUPS = [
    {
      groupKey: 'svc_grp_pension',
      services: [
        'pension',
        'pension_age',
        'pension_disability',
        'pension_survivor',
        'pension_social',
        'pension_recalc',
      ],
    },
    {
      groupKey: 'svc_grp_benefit',
      services: [
        'benefit',
        'benefit_family',
        'benefit_child',
        'benefit_maternity',
        'benefit_funeral',
        'benefit_unemployment',
        'benefit_temp_disability',
      ],
    },
    {
      groupKey: 'svc_grp_certificate',
      services: ['certificate', 'cert_pension_size', 'cert_work_period', 'cert_income_state'],
    },
    {
      groupKey: 'svc_grp_other',
      services: ['consult', 'experience', 'savings', 'registration', 'appeal'],
    },
  ];

  /** Отделения Таласской области */
  var BOOKING_OFFICE_REGIONS = [
    {
      regionKey: 'region_talas',
      offices: ['talas', 'talas_kirovka', 'talas_manas', 'talas_pokrovka', 'talas_kyzyl_adyr', 'talas_bakay_ata'],
    },
  ];

  /**
   * По 5 специалистов в каждом отделении (демо).
   * services — базовые ключи услуг после BOOKING_STAFF_ALIAS.
   */
  var BOOKING_OFFICE_STAFF = {
    talas: [
      {
        staff: 'Асылбекова Майрам Асылбековна',
        services: ['pension'],
        cabinet: { ru: 'Кабинет № 12, 2-й этаж', ky: '№ 12 кабинет, 2-башкы кабат', en: 'Office 12, 2nd floor' },
      },
      {
        staff: 'Асанов Бакыт Темирович',
        services: ['benefit'],
        cabinet: { ru: 'Окна № 5–6, 2-й этаж', ky: '№ 5–6 терезелер, 2-башкы кабат', en: 'Windows 5–6, 2nd floor' },
      },
      {
        staff: 'Омурбекова Айгүл Аскаровна',
        services: ['certificate'],
        cabinet: { ru: 'Окно № 3, 1-й этаж', ky: '№ 3 терезе, 1-башкы кабат', en: 'Window 3, 1st floor' },
      },
      {
        staff: 'Бекешов Эрлан Токтогулович',
        services: ['experience', 'savings'],
        cabinet: { ru: 'Кабинет № 8, 1-й этаж', ky: '№ 8 кабинет, 1-башкы кабат', en: 'Office 8, 1st floor' },
      },
      {
        staff: 'Нурланов Тимур Эркинович',
        services: ['consult', 'registration', 'appeal'],
        cabinet: { ru: 'Стойка информации, 1-й этаж', ky: 'Маалымат тактасы, 1-башкы кабат', en: 'Information desk, 1st floor' },
      },
    ],
    talas_kirovka: [
      {
        staff: 'Кыдыралиев Бакыт Талантбек uulu',
        services: ['pension'],
        cabinet: { ru: 'Окно № 1', ky: '№ 1 терезе', en: 'Window 1' },
      },
      {
        staff: 'Садыкова Гульнара Кадыровна',
        services: ['benefit'],
        cabinet: { ru: 'Окно № 2', ky: '№ 2 терезе', en: 'Window 2' },
      },
      {
        staff: 'Осмонов Руслан Жумабекович',
        services: ['certificate'],
        cabinet: { ru: 'Окно № 3', ky: '№ 3 терезе', en: 'Window 3' },
      },
      {
        staff: 'Мамытова Айзат Канатовна',
        services: ['experience', 'savings'],
        cabinet: { ru: 'Кабинет № 2', ky: '№ 2 кабинет', en: 'Office 2' },
      },
      {
        staff: 'Калиев Эрлан Сооронбаевич',
        services: ['consult', 'registration', 'appeal'],
        cabinet: { ru: 'Стойка приёма', ky: 'Кабыл алуу тактасы', en: 'Reception desk' },
      },
    ],
    talas_manas: [
      {
        staff: 'Абдыкалыков Бекжан Талантбекович',
        services: ['pension'],
        cabinet: { ru: 'Окно № 1', ky: '№ 1 терезе', en: 'Window 1' },
      },
      {
        staff: 'Исакова Айжан Маматовна',
        services: ['benefit'],
        cabinet: { ru: 'Окно № 2', ky: '№ 2 терезе', en: 'Window 2' },
      },
      {
        staff: 'Токтогулов Нурлан Бекович',
        services: ['certificate'],
        cabinet: { ru: 'Окно № 3', ky: '№ 3 терезе', en: 'Window 3' },
      },
      {
        staff: 'Бекмурзаева Жылдыз Асылбековна',
        services: ['experience', 'savings'],
        cabinet: { ru: 'Кабинет № 1', ky: '№ 1 кабинет', en: 'Office 1' },
      },
      {
        staff: 'Муратов Азamat Дуйшонбекович',
        services: ['consult', 'registration', 'appeal'],
        cabinet: { ru: 'Стойка приёма', ky: 'Кабыл алуу тактасы', en: 'Reception desk' },
      },
    ],
    talas_pokrovka: [
      {
        staff: 'Жумабекова Айпери Токтосуновна',
        services: ['pension'],
        cabinet: { ru: 'Окно № 1', ky: '№ 1 терезе', en: 'Window 1' },
      },
      {
        staff: 'Мамытов Канат Абдыкадырович',
        services: ['benefit'],
        cabinet: { ru: 'Окно № 2', ky: '№ 2 терезе', en: 'Window 2' },
      },
      {
        staff: 'Сыдыков Азamat Бакытович',
        services: ['certificate'],
        cabinet: { ru: 'Окно № 3', ky: '№ 3 терезе', en: 'Window 3' },
      },
      {
        staff: 'Ergesheva Nazgul Talantovna',
        services: ['experience', 'savings'],
        cabinet: { ru: 'Кабинет № 1', ky: '№ 1 кабинет', en: 'Office 1' },
      },
      {
        staff: 'Usenov Mederbek Zholboldu uulu',
        services: ['consult', 'registration', 'appeal'],
        cabinet: { ru: 'Стойка приёма', ky: 'Кабыл алуу тактасы', en: 'Reception desk' },
      },
    ],
    talas_kyzyl_adyr: [
      {
        staff: 'Кенжеbaev Bektur Aman uulu',
        services: ['pension'],
        cabinet: { ru: 'Окно № 1', ky: '№ 1 терезе', en: 'Window 1' },
      },
      {
        staff: 'Orozbekova Cholpon Toktosunovna',
        services: ['benefit'],
        cabinet: { ru: 'Окно № 2', ky: '№ 2 терезе', en: 'Window 2' },
      },
      {
        staff: 'Шarchenaliev Nurlan Bakyt uulu',
        services: ['certificate'],
        cabinet: { ru: 'Окно № 3', ky: '№ 3 терезе', en: 'Window 3' },
      },
      {
        staff: 'Abdraimova Ainagul Erkinovna',
        services: ['experience', 'savings'],
        cabinet: { ru: 'Кабинет № 1', ky: '№ 1 кабинет', en: 'Office 1' },
      },
      {
        staff: 'Байbolotov Mirlan Tursunbek uulu',
        services: ['consult', 'registration', 'appeal'],
        cabinet: { ru: 'Стойка приёма', ky: 'Кабыл алуу тактасы', en: 'Reception desk' },
      },
    ],
    talas_bakay_ata: [
      {
        staff: 'Kydyrbaeva Gulmira Asanovna',
        services: ['pension'],
        cabinet: { ru: 'Окно № 1', ky: '№ 1 терезе', en: 'Window 1' },
      },
      {
        staff: 'Tashpolotov Ulukbek Jumabek uulu',
        services: ['benefit'],
        cabinet: { ru: 'Окно № 2', ky: '№ 2 терезе', en: 'Window 2' },
      },
      {
        staff: 'Alymkulova Aizada Nurlanovna',
        services: ['certificate'],
        cabinet: { ru: 'Окно № 3', ky: '№ 3 терезе', en: 'Window 3' },
      },
      {
        staff: 'Jeenaliev Bakyt Kalybek uulu',
        services: ['experience', 'savings'],
        cabinet: { ru: 'Кабинет № 1', ky: '№ 1 кабинет', en: 'Office 1' },
      },
      {
        staff: 'Sultanova Meerim Talantovna',
        services: ['consult', 'registration', 'appeal'],
        cabinet: { ru: 'Стойка приёма', ky: 'Кабыл алуу тактасы', en: 'Reception desk' },
      },
    ],
  };

  var OFFICE_LEGACY = {
    bishkek: 'talas',
    osh: 'talas',
    jalal: 'talas',
  };

  var WIZARD_SERVICE_ALIAS = {
    pension_age: 'pension',
    pension_disability: 'pension',
    pension_survivor: 'pension',
    pension_social: 'pension',
    pension_recalc: 'pension',
    benefit_family: 'benefit',
    benefit_child: 'benefit',
    benefit_maternity: 'benefit',
    benefit_funeral: 'benefit',
    benefit_unemployment: 'benefit',
    benefit_temp_disability: 'benefit',
    cert_pension_size: 'certificate',
    cert_work_period: 'certificate',
    cert_income_state: 'certificate',
    experience: 'pension',
    savings: 'consult',
    registration: 'consult',
    appeal: 'consult',
  };

  var BOOKING_STAFF_ALIAS = {
    pension_age: 'pension',
    pension_disability: 'pension',
    pension_survivor: 'pension',
    pension_social: 'pension',
    pension_recalc: 'pension',
    benefit_family: 'benefit',
    benefit_child: 'benefit',
    benefit_maternity: 'benefit',
    benefit_funeral: 'benefit',
    benefit_unemployment: 'benefit',
    benefit_temp_disability: 'benefit',
    cert_pension_size: 'certificate',
    cert_work_period: 'certificate',
    cert_income_state: 'certificate',
    experience: 'experience',
    savings: 'savings',
    registration: 'registration',
    appeal: 'appeal',
  };

  var BOOKING_SUBTYPE_EXTRA = {
    pension_age: ['sub_pension_first', 'sub_pension_recalc'],
    pension_disability: ['sub_pension_first', 'sub_pension_recalc'],
    pension_survivor: ['sub_pension_first'],
    pension_social: ['sub_pension_first'],
    pension_recalc: ['sub_pension_recalc', 'sub_pension_transfer'],
    benefit_family: ['sub_benefit_family'],
    benefit_child: ['sub_benefit_child'],
    benefit_maternity: ['sub_benefit_maternity'],
    benefit_funeral: ['sub_benefit_funeral'],
    benefit_unemployment: ['sub_benefit_unemployment'],
    benefit_temp_disability: ['sub_benefit_temp_disability'],
    cert_pension_size: ['sub_cert_pension'],
    cert_work_period: ['sub_cert_work'],
    cert_income_state: ['sub_cert_income'],
    experience: ['sub_exp_transfer', 'sub_exp_restore', 'sub_exp_confirm'],
    savings: ['sub_savings_balance', 'sub_savings_statement'],
    registration: ['sub_reg_insured', 'sub_reg_employer'],
    appeal: ['sub_appeal_decision', 'sub_appeal_payment'],
  };

  var BOOKING_CATALOG_I18N = {
    ru: {
      svc_grp_pension: 'Пенсии',
      svc_grp_benefit: 'Пособия и выплаты',
      svc_grp_certificate: 'Справки и выписки',
      svc_grp_other: 'Прочие услуги',
      region_talas: 'Таласская область',
      region_unknown: 'Регион не указан',
      svc_pension: 'Пенсия (общее обращение)',
      svc_pension_age: 'Пенсия по возрасту',
      svc_pension_disability: 'Пенсия по инвалидности',
      svc_pension_survivor: 'Пенсия по потере кормильца',
      svc_pension_social: 'Социальная пенсия',
      svc_pension_recalc: 'Перерасчёт пенсии',
      svc_benefit: 'Пособие (общее обращение)',
      svc_benefit_family: 'Пособие «Семейная помощь»',
      svc_benefit_child: 'Пособие по уходу за ребёнком',
      svc_benefit_maternity: 'Пособие по беременности и родам',
      svc_benefit_funeral: 'Пособие на погребение',
      svc_benefit_unemployment: 'Пособие по безработице',
      svc_benefit_temp_disability: 'Пособие по временной нетрудоспособности',
      svc_certificate: 'Справка (общее обращение)',
      svc_cert_pension_size: 'Справка о размере пенсии',
      svc_cert_work_period: 'Справка о трудовом стаже',
      svc_cert_income_state: 'Справка о доходах для пособия',
      svc_consult: 'Консультация',
      svc_experience: 'Учёт и перенос стажа',
      svc_savings: 'Пенсионные накопления',
      svc_registration: 'Регистрация в системе соцстрахования',
      svc_appeal: 'Обжалование решения Соцфонда',
      office_talas: 'г. Талас, ул. Ленина 187 (областное отделение)',
      office_talas_kirovka: 'г. Кировка, Таласская обл.',
      office_talas_manas: 'с. Манас, Таласская обл.',
      office_talas_pokrovka: 'с. Покровка, Таласская обл.',
      office_talas_kyzyl_adyr: 'с. Кызыл-Адыр, Таласская обл.',
      office_talas_bakay_ata: 'с. Бакай-Ата, Таласская обл.',
      sub_benefit_maternity: 'Пособие по беременности и родам',
      sub_benefit_funeral: 'Пособие на погребение',
      sub_benefit_temp_disability: 'Временная нетрудоспособность',
      sub_exp_transfer: 'Перенос стажа из другой страны',
      sub_exp_restore: 'Восстановление стажа',
      sub_exp_confirm: 'Подтверждение периодов работы',
      sub_savings_balance: 'Справка о накоплениях',
      sub_savings_statement: 'Выписка по лицевому счёту',
      sub_reg_insured: 'Регистрация застрахованного лица',
      sub_reg_employer: 'Регистрация работодателя',
      sub_appeal_decision: 'Обжалование отказа',
      sub_appeal_payment: 'Обжалование размера выплаты',
      ai_services_list:
        'Услуги: пенсии (по возрасту, инвалидности, потере кормильца, социальная, перерасчёт), пособия (семейная помощь, детям, беременность, погребение, безработица), справки, учёт стажа, накопления, консультация, обжалование. Отделения — Таласская область (раздел «Запись»).',
    },
    ky: {
      svc_grp_pension: 'Пенсиялар',
      svc_grp_benefit: 'Жөлөмдөр жана төлөмдөр',
      svc_grp_certificate: 'Маалыматтар жана көчүрмөлөр',
      svc_grp_other: 'Башка кызматтар',
      region_talas: 'Талас облусу',
      region_unknown: 'Аймак көрсөтүлгөн эмес',
      svc_pension: 'Пенсия (жалпы кайрылуу)',
      svc_pension_age: 'Жаш боюнча пенсия',
      svc_pension_disability: 'Майыптык боюнча пенсия',
      svc_pension_survivor: 'Тарбиялоочуну жоготуу боюнча пенсия',
      svc_pension_social: 'Социалдык пенсия',
      svc_pension_recalc: 'Пенсияны кайра эсептөө',
      svc_benefit: 'Жөлөм (жалпы кайрылуу)',
      svc_benefit_family: '«Үй-бүлөлүк жардам» жөлөмү',
      svc_benefit_child: 'Бала багуу жөлөмү',
      svc_benefit_maternity: 'Боюнда жана боштогондук жөлөмү',
      svc_benefit_funeral: 'Жерге коюу жөлөмү',
      svc_benefit_unemployment: 'Жумушсуздук жөлөмү',
      svc_benefit_temp_disability: 'Убактылуу эмгекке жарамсыздык жөлөмү',
      svc_certificate: 'Маалымат (жалпы)',
      svc_cert_pension_size: 'Пенсиянын өлчөмү жөнүндө маалымат',
      svc_cert_work_period: 'Эмгек стажы жөнүндө маалымат',
      svc_cert_income_state: 'Жөлөм үчүн киреше жөнүндө маалымат',
      svc_consult: 'Кеңеш',
      svc_experience: 'Стажды эсепке алуу жана которуу',
      svc_savings: 'Пенсиялык жыйноолор',
      svc_registration: 'Соцкамсыздандыруу системасында каттоо',
      svc_appeal: 'Соцфонд чечимине каршы доо',
      office_talas: 'Талас ш., Ленин көч. 187 (облустук бөлүм)',
      office_talas_kirovka: 'Кировка ш., Талас обл.',
      office_talas_manas: 'Манас айылы, Талас обл.',
      office_talas_pokrovka: 'Покровка айылы, Талас обл.',
      office_talas_kyzyl_adyr: 'Кызыл-Адыр айылы, Талас обл.',
      office_talas_bakay_ata: 'Бакай-Ата айылы, Талас обл.',
      sub_benefit_maternity: 'Боюнда жана боштогондук жөлөмү',
      sub_benefit_funeral: 'Жерге коюу жөлөмү',
      sub_benefit_temp_disability: 'Убактылуу эмгекке жарамсыздык',
      sub_exp_transfer: 'Стажды башка өлкөдөн которуу',
      sub_exp_restore: 'Стажды калыбына келтирүү',
      sub_exp_confirm: 'Иш мезгилдерин ырастоо',
      sub_savings_balance: 'Жыйноолор жөнүндө маалымат',
      sub_savings_statement: 'Эсеп боюнча көчүрмө',
      sub_reg_insured: 'Камсыздандырылган жактын каттоосу',
      sub_reg_employer: 'Иш берүүчүнүн каттоосу',
      sub_appeal_decision: 'Баш тартууну каршы доо',
      sub_appeal_payment: 'Төлөм өлчөмүн каршы доо',
      ai_services_list:
        'Кызматтар: пенсиялар, жөлөмдөр, маалыматтар, стаж, жыйноолор, каттоо, кеңеш, доо. Бөлүмдөр Талас облусунда ( «Жазылуу» бөлүмү).',
    },
    en: {
      svc_grp_pension: 'Pensions',
      svc_grp_benefit: 'Benefits and payments',
      svc_grp_certificate: 'Certificates',
      svc_grp_other: 'Other services',
      region_talas: 'Talas region',
      region_unknown: 'Region not specified',
      svc_pension: 'Pension (general)',
      svc_pension_age: 'Old-age pension',
      svc_pension_disability: 'Disability pension',
      svc_pension_survivor: 'Survivor pension',
      svc_pension_social: 'Social pension',
      svc_pension_recalc: 'Pension recalculation',
      svc_benefit: 'Benefit (general)',
      svc_benefit_family: 'Family support benefit',
      svc_benefit_child: 'Childcare benefit',
      svc_benefit_maternity: 'Maternity benefit',
      svc_benefit_funeral: 'Funeral benefit',
      svc_benefit_unemployment: 'Unemployment benefit',
      svc_benefit_temp_disability: 'Temporary disability benefit',
      svc_certificate: 'Certificate (general)',
      svc_cert_pension_size: 'Pension amount certificate',
      svc_cert_work_period: 'Work history certificate',
      svc_cert_income_state: 'Income certificate for benefits',
      svc_consult: 'Consultation',
      svc_experience: 'Work experience registration/transfer',
      svc_savings: 'Pension savings',
      svc_registration: 'Social insurance registration',
      svc_appeal: 'Appeal of Social Fund decision',
      office_talas: 'Talas city, 187 Lenin St. (regional office)',
      office_talas_kirovka: 'Kirovka, Talas region',
      office_talas_manas: 'Manas village, Talas region',
      office_talas_pokrovka: 'Pokrovka village, Talas region',
      office_talas_kyzyl_adyr: 'Kyzyl-Adyr village, Talas region',
      office_talas_bakay_ata: 'Bakay-Ata village, Talas region',
      sub_benefit_maternity: 'Maternity benefit',
      sub_benefit_funeral: 'Funeral benefit',
      sub_benefit_temp_disability: 'Temporary disability',
      sub_exp_transfer: 'Transfer experience from abroad',
      sub_exp_restore: 'Restore work record',
      sub_exp_confirm: 'Confirm employment periods',
      sub_savings_balance: 'Savings statement',
      sub_savings_statement: 'Account statement',
      sub_reg_insured: 'Insured person registration',
      sub_reg_employer: 'Employer registration',
      sub_appeal_decision: 'Appeal refusal',
      sub_appeal_payment: 'Appeal payment amount',
      ai_services_list:
        'Services: pensions (age, disability, survivor, social, recalculation), benefits (family, child, maternity, funeral, unemployment), certificates, experience, savings, registration, consultation, appeal. Offices in Talas region (Booking section).',
    },
  };

  global.SocFondBookingCatalog = {
    BOOKING_SERVICE_GROUPS: BOOKING_SERVICE_GROUPS,
    BOOKING_OFFICE_REGIONS: BOOKING_OFFICE_REGIONS,
    OFFICE_LEGACY: OFFICE_LEGACY,
    WIZARD_SERVICE_ALIAS: WIZARD_SERVICE_ALIAS,
    BOOKING_STAFF_ALIAS: BOOKING_STAFF_ALIAS,
    BOOKING_OFFICE_STAFF: BOOKING_OFFICE_STAFF,
    BOOKING_SUBTYPE_EXTRA: BOOKING_SUBTYPE_EXTRA,
    BOOKING_CATALOG_I18N: BOOKING_CATALOG_I18N,
    allServiceKeys: function () {
      var keys = [];
      BOOKING_SERVICE_GROUPS.forEach(function (g) {
        g.services.forEach(function (k) {
          if (keys.indexOf(k) === -1) keys.push(k);
        });
      });
      return keys;
    },
  };
})(typeof window !== 'undefined' ? window : global);
