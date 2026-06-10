/**
 * portal-ext.js - расширения для «Помощник СоцФонда»
 */
(function () {
  'use strict';

  var DEMO_PIN = '12345678901234';
  var SESSION_PIN = 'socfond_mvp_pin';
  var PENSION_BALANCE = 487250;

  var CONTRIBUTIONS = [
    { date: '2026-04-01', employer: 'ОсОО «ТехноКыргыз»', amount: 900 },
    { date: '2026-03-01', employer: 'ОсОО «ТехноКыргыз»', amount: 900 },
    { date: '2026-02-01', employer: 'ОсОО «ТехноКыргыз»', amount: 900 },
    { date: '2026-01-01', employer: 'ГУП Кыргызпочта', amount: 468 },
  ];

  /** Демо-стаж для подстановки в калькуляторы (без раздела в кабинете) */
  var DEMO_EXP_YEARS = 11.2;
  var STORAGE_PROFILE = 'socfond_mvp_profiles';
  var STORAGE_DOCS = 'socfond_mvp_documents';
  var DEMO_PHONE = '+996555123456';

  var DEFAULT_PROFILES = {
    '996555123456': {
      name: 'Айгуль Асанова',
      pin: DEMO_PIN,
      email: 'aigul.asanova@mail.kg',
    },
  };

  var NOTIFICATIONS = [
    { title: 'Заявление в обработке', msg: 'Ваше заявление принято в работу.', channel: 'sms', date: '2026-05-14', read: false },
    { title: 'Напоминание о визите', msg: 'Завтра в 10:30 — визит. Талон A-047.', channel: 'email', date: '2026-05-19', read: false },
    { title: 'Справка готова', msg: 'Документ в личном кабинете.', channel: 'email', date: '2026-04-25', read: true },
  ];

  var EXTRA_I18N = {
    ru: {
      nav_calculator: 'Калькулятор', btn_calculator: 'Калькулятор пенсии',
      nav_savings: 'Накопления',
      mini_savings_h: 'Пенсионные накопления', mini_savings_p: 'Калькулятор, выписка и история взносов.', mini_savings_btn: 'Открыть →',
      mini_experience_h: 'Трудовой стаж', mini_experience_p: 'Ведите периоды работы и общий стаж.', mini_experience_btn: 'Открыть →',
      login_pin_lbl: 'ПИН (14 цифр)', login_pin_ph: '12345678901234',
      login_pin_hint: 'Демо-ПИН: 12345678901234. Можно оставить пустым — накопления появятся после входа по имени.',
      ctab_profile: 'Профиль', ctab_savings: 'Накопления',
      ctab_notifications: 'Уведомления', ctab_documents: 'Документы',
      profile_title: 'Профиль пользователя',
      profile_desc: 'Личные данные для обращений в Соцфонд. Сохраняются на этом устройстве.',
      profile_lbl_name: 'ФИО', profile_lbl_phone: 'Телефон', profile_lbl_pin: 'ПИН (14 цифр)',
      profile_lbl_email: 'Email', profile_btn_save: 'Сохранить профиль', profile_saved: 'Профиль сохранён',
      payments_title: 'История платежей',
      payments_desc: 'Начисления и взносы на лицевой счёт (демо-данные).',
      payments_empty: 'Платежей пока нет.',
      pay_type_contrib: 'Взнос в ГНПФ',
      documents_title: 'Загрузка документов',
      documents_desc: 'Прикрепите сканы паспорта, справок и других документов (демо — файлы не отправляются на сервер).',
      documents_upload: 'Выбрать файлы',
      documents_empty: 'Документы не загружены.',
      documents_uploaded: 'Документ добавлен',
      doc_btn_delete: 'Удалить',
      doc_confirm_delete: 'Удалить документ «{name}»?',
      widget_savings: 'Накопления', widget_notify: 'Уведомления', widget_documents: 'Документы',
      savings_title: 'Пенсионные накопления', notifications_title: 'Уведомления',
      savings_balance: 'Баланс', savings_updated: 'Обновлено: 1 мая 2026',
      th_contrib_date: 'Дата', th_contrib_emp: 'Работодатель', th_contrib_sum: 'Сумма',
      exp_total: 'Общий стаж', exp_years: 'лет', exp_present: 'по настоящее время',
      exp_desc: 'Добавляйте и редактируйте периоды работы — общий стаж считается автоматически.',
      exp_form_add: 'Добавить период работы', exp_form_edit: 'Редактировать период',
      exp_lbl_employer: 'Работодатель', exp_lbl_position: 'Должность',
      exp_lbl_start: 'Дата начала', exp_lbl_end: 'Дата окончания',
      exp_end_hint: 'Оставьте пустым, если работаете по настоящее время',
      exp_btn_save: 'Сохранить', exp_btn_cancel: 'Отмена', exp_btn_edit: 'Изменить', exp_btn_delete: 'Удалить',
      exp_add: '+ Добавить период', exp_empty: 'Периодов работы пока нет. Добавьте первый период ниже.',
      exp_saved: 'Стаж сохранён', exp_deleted: 'Период удалён',
      exp_err_employer: 'Укажите работодателя', exp_err_start: 'Укажите дату начала',
      exp_confirm_delete: 'Удалить период работы у «{employer}»?',
      notify_settings: 'Каналы', notify_sms: 'SMS', notify_email: 'Email', savings_need_pin: 'Войдите в кабинет по имени.',
      calc_title: 'Калькулятор пенсии',
      calc_desc: '',
      calc_params: 'Параметры расчёта',
      calc_type: 'Тип пенсии',
      calc_type_age: 'По возрасту',
      calc_type_disability: 'По инвалидности',
      calc_type_survivor: 'По потере кормильца',
      calc_type_social: 'Социальная',
      calc_gender: 'Пол (для возраста выхода)',
      calc_gender_m: 'Мужской',
      calc_gender_f: 'Женский',
      calc_age: 'Возраст (лет)',
      calc_exp: 'Стаж (лет)',
      calc_exp_months: 'Стаж (мес.)',
      calc_salary: 'Средняя зарплата (сом/мес.)',
      calc_tariff: 'Тариф страховых взносов',
      calc_tariff_reduced: 'Льготный 12,25% (с 01.08.2024)',
      calc_tariff_standard: 'Общий 27,25% (до льготного)',
      calc_gnpf_hint: 'Накопительная часть: 2% от зарплаты в ГНПФ (ст. 9 Закона о тарифах).',
      calc_btn: 'Рассчитать',
      calc_fill: 'Из кабинета',
      calc_reset: 'Сбросить',
      calc_book: 'Записаться на оформление',
      calc_result_lbl: 'Предварительная пенсия в месяц',
      calc_result_year: 'В год (×12)',
      calc_note: 'Точную сумму назначит Соцфонд по выписке из вашего личного счёта.',
      calc_breakdown_title: 'Из чего складывается пенсия',
      calc_bd_base: 'Гарантия государства',
      calc_bd_insurance: 'За ваш труд и взносы',
      calc_bd_gnpf: 'Накопительная часть',
      calc_bd_exp: 'Стаж работы',
      calc_bd_min: 'Минимальная пенсия',
      calc_bd_total: 'Итого в месяц',
      calc_eligible_yes: 'По введённым данным право на пенсию по возрасту может быть (проверка стажа и возраста).',
      calc_eligible_no: 'Недостаточно стажа или возраста (мин. {minExp} лет страхового стажа с 2026 г., возраст {retireAge}).',
      calc_eligible_warn: 'До пенсионного возраста ещё {years} лет. Прогноз при текущей зарплате.',
      calc_retire_now: 'Пенсионный возраст достигнут.',
      calc_retire_age: 'Пенсионный возраст: {age} лет',
      calc_how_title: 'Как пользоваться',
      calc_how_1: 'Укажите стаж, среднюю зарплату и тариф взносов (льготный с 01.08.2024).',
      calc_how_2: 'В расчёт входит накопительная часть — 2% от зарплаты в ГНПФ.',
      calc_how_3: 'После расчёта можно записаться на приём в один клик.',
      calc_filled_ok: 'Данные подставлены из кабинета',
      calc_filled_no_pin: 'Войдите в кабинет с демо-ПИН, чтобы подставить стаж',
      calc_coeff: 'коэф.',
      calc_exp_short: 'лет',
      admin_tab_apps: 'Заявления', admin_tab_queue: 'Очередь', admin_tab_citizens: 'Граждане', admin_tab_reports: 'Отчёты',
      admin_call_next: 'Вызвать следующего', admin_now_calling: 'Вызывается', admin_queue_today: 'Очередь',
      admin_served: 'Обслужен', admin_waiting: 'Ожидает',
      admin_reports_title: 'Сводка по обслуживанию',
      admin_reports_desc: 'Статистика по заявкам в системе (данные из браузера + демо-сводка филиала).',
      admin_reports_period: 'Период',
      admin_reports_period_all: 'Всё время',
      admin_reports_period_month: 'Текущий месяц',
      admin_reports_period_year: '2026 год',
      admin_reports_total: 'Всего обращений',
      admin_reports_done: 'Завершено',
      admin_reports_processing: 'В обработке',
      admin_reports_accepted: 'Принято',
      admin_reports_male: 'Мужчин',
      admin_reports_female: 'Женщин',
      admin_reports_male_done: 'Мужчин обслужено',
      admin_reports_female_done: 'Женщин обслужено',
      admin_reports_online: 'Онлайн-заявки',
      admin_reports_office: 'Личный приём',
      admin_reports_actions_title: 'Виды действий',
      admin_reports_gender_title: 'Пол заявителей',
      admin_reports_region_title: 'По регионам / отделениям',
      admin_reports_service_title: 'По услугам',
      admin_reports_chart_title: 'Динамика обращений',
      admin_reports_empty: 'Заявок за выбранный период нет. Создайте записи в разделе «Подать заявку».',
      admin_reports_demo_note: 'Ниже — демо-сводка типичного филиала Соцфонда (для наглядности).',
      admin_reports_your_data: 'По вашим заявкам в браузере',
      admin_reports_col_action: 'Действие / услуга',
      admin_reports_col_count: 'Кол-во',
      admin_reports_col_done: 'Завершено',
      admin_reports_col_region: 'Регион',
      admin_reports_col_m: 'М',
      admin_reports_col_f: 'Ж',
      admin_reports_col_total: 'Всего',
      admin_reports_act_pension: 'Оформление / перерасчёт пенсии',
      admin_reports_act_benefit: 'Назначение пособий',
      admin_reports_act_certificate: 'Выдача справок',
      admin_reports_act_consult: 'Консультации',
      admin_reports_act_other: 'Прочие услуги',
      admin_reports_act_booking: 'Запись на приём',
      admin_reports_pct: '{n}%',
      admin_reports_gender_unknown: 'Не определён',
      admin_reports_download_pdf: 'Скачать PDF',
      admin_reports_pdf_generating: 'Формирование PDF…',
      admin_reports_pdf_ok: 'Отчёт сохранён в PDF',
      admin_reports_pdf_error: 'Не удалось создать PDF. Обновите страницу и попробуйте снова.',
      admin_reports_pdf_doc_title: 'Отчёт по обслуживанию — Соцфонд КР',
      admin_reports_pdf_generated: 'Дата формирования',
      admin_reports_pdf_period: 'Период отчёта',
      admin_reports_pdf_section_kpi: 'Основные показатели',
      admin_reports_pdf_section_gender: 'Пол заявителей',
      admin_reports_pdf_section_actions: 'Виды действий',
      admin_reports_pdf_footer: 'Учебный демо-отчёт. Данные из браузера (LocalStorage).',
      admin_chart_title: 'По месяцам',
      modal_ticket: 'Талон', modal_qr_hint: 'QR для входа (демо).', chip_q4: 'Пенсионные накопления', chip_q5: 'Трудовой стаж',
      sav_badge: 'Официальный сервис · Соцфонд КР',
      sav_title: 'Пенсионные накопления',
      sav_lead: 'Управляйте накоплениями, рассчитывайте будущую пенсию и скачивайте выписку — онлайн, как на портале госуслуг.',
      sav_btn_calc: 'Рассчитать',
      sav_btn_pdf: 'Скачать выписку PDF',
      sav_btn_status: 'Проверить статус',
      sav_stat_balance: 'Текущие накопления',
      sav_stat_monthly: 'Ежемесячные отчисления',
      sav_stat_total: 'Прогноз к пенсии',
      sav_stat_pension: 'Накопительная часть пенсии',
      sav_calc_title: 'Калькулятор накоплений',
      sav_lbl_salary: 'Ежемесячная зарплата (сом)',
      sav_lbl_tariff: 'Категория работодателя',
      sav_tariff_reduced: 'Льготный тариф 12,25% (с 01.08.2024, ст. 11-1)',
      sav_tariff_standard: 'Общий тариф 27,25%',
      sav_lbl_gender: 'Пол',
      sav_gender_m: 'Мужской (пенсионный возраст 63 года)',
      sav_gender_f: 'Женский (пенсионный возраст 58 лет)',
      sav_gnpf_title: 'Отчисления в ГНПФ (накопительная часть)',
      sav_gnpf_law: '2% удерживает работник в ГНПФ (Закон КР о тарифах страховых взносов, ст. 9). 8% — в солидарную часть Пенсионного фонда.',
      sav_lbl_exp: 'Стаж работы (лет)',
      sav_monthly_hint: 'В ГНПФ: {amount}/мес. (2% от базы {base})',
      sav_current_hint: 'Оценка по 2% и стажу с индексацией (демо) или баланс из кабинета.',
      sav_lbl_age: 'Ваш возраст (лет)',
      sav_bd_base: 'База для взносов',
      sav_bd_gnpf: 'Отчисление в ГНПФ',
      sav_bd_tariff: 'Тариф работодателя',
      sav_bd_retire: 'Пенсионный возраст',
      sav_bd_payout: 'Ожидаемый период выплат',
      sav_bd_accum_pension: 'Накопительная часть пенсии/мес.',
      sav_years_short: 'лет',
      sav_months_short: 'мес.',
      sav_legal_note:
        'Расчёт по нормам КР: 2% в ГНПФ, минимальная база взносов (ст. 13), пенсионный возраст (ст. 9 Закона о пенс. страховании), накопительная пенсия = сумма накоплений ÷ ожидаемый период выплат. Справочно, не заменяет выписку из ЛСС.',
      sav_warn_min_exp: 'Для права на пенсию по возрасту в 2026 г. нужен минимум {min} лет страхового стажа.',
      sav_lbl_current: 'Текущие накопления (сом)',
      sav_btn_run: 'Рассчитать',
      sav_btn_cabinet: 'Из кабинета',
      sav_result_title: 'Результаты расчёта',
      sav_progress_lbl: 'Прогресс к цели накоплений',
      sav_forecast_years: 'Через {n} лет',
      sav_chart_label: 'Накопления',
      sav_chart_age: 'Возраст (лет)',
      sav_account_title: 'Личный кабинет',
      sav_account_open: 'Полный кабинет →',
      sav_guest_text: 'Войдите с демо-ПИН (12345678901234), чтобы видеть баланс и историю начислений.',
      sav_payments_title: 'История платежей и начислений',
      sav_th_type: 'Тип',
      sav_type_contrib: 'Отчисление',
      sav_notify_title: 'Уведомления',
      sav_notify_empty: 'Нет новых сообщений.',
      sav_notify_calc: 'Расчёт накоплений обновлён.',
      sav_notify_pdf: 'Выписка PDF сформирована.',
      sav_faq_title: 'Частые вопросы',
      sav_faq_q1: 'Что такое пенсионные накопления?',
      sav_faq_a1:
        'Накопительная часть формируется из 2% взноса работника в ГНПФ (Государственный накопительный пенсионный фонд). Средства учитываются на личном страховом счёте и при пенсии выплачиваются как накопительная часть пенсии.',
      sav_faq_q2: 'Как узнать баланс?',
      sav_faq_a2: 'Войдите в личный кабинет с ПИН или используйте раздел «Накопления» — баланс и история отображаются после авторизации.',
      sav_faq_q3: 'Как получить выписку?',
      sav_faq_a3: 'Нажмите «Скачать выписку PDF» — документ сформируется с текущим балансом и таблицей начислений (демо).',
      sav_faq_q4: 'Какой процент отчислений?',
      sav_faq_a4:
        'Работник уплачивает 10%: 8% — в Пенсионный фонд (солидарная часть), 2% — в ГНПФ (накопления). С 01.08.2024 для многих работодателей общий тариф 12,25% (работодатель 2,25%, работник 10%).',
      sav_ai_title: 'AI-помощник',
      sav_ai_desc: 'Вопросы о накоплениях и выплатах.',
      sav_ai_ph: 'Ваш вопрос...',
      sav_ai_welcome: 'Здравствуйте! Спросите о накоплениях, выписке или статусе заявки.',
      sav_ai_q1: 'Как скачать выписку?',
      sav_ai_q2: 'Какой процент отчислений?',
      sav_ai_q3: 'Как проверить баланс?',
      sav_ai_a_pdf: 'Нажмите «Скачать выписку PDF» вверху раздела. Нужен вход с демо-ПИН в кабинете.',
      sav_ai_a_rate:
        'По закону КР: 2% зарплаты работник перечисляет в ГНПФ (накопления), 8% — в солидарную часть. Льготный тариф с 01.08.2024 — 12,25% суммарно. Минимальная база взносов — от средней ЗП по республике.',
      sav_ai_a_balance: 'Баланс виден в блоке «Личный кабинет» после входа с ПИН 12345678901234.',
      sav_ai_a_pension:
        'Накопительная часть пенсии = накопления в ГНПФ ÷ ожидаемый период выплат. Общая пенсия также включает базовую и страховую части (см. раздел «Калькулятор пенсии»).',
      sav_ai_a_status: 'Кнопка «Проверить статус» откроет раздел проверки заявки по номеру SF-2026-XXXX.',
      sav_ai_a_default: 'Для точной информации запишитесь в отделение Соцфонда или воспользуйтесь разделом «Документы».',
      sav_err_salary: 'Укажите зарплату не менее 5000 сом.',
      sav_toast_calc: 'Расчёт выполнен',
      sav_toast_filled: 'Данные подставлены из кабинета',
      sav_toast_pdf: 'PDF сохранён',
      sav_toast_status: 'Переход к проверке статуса',
      sav_pdf_title: 'Выписка по пенсионным накоплениям',
      sav_pdf_sub: 'Социальный фонд Кыргызской Республики (демо)',
      sav_pdf_note: 'Документ сформирован автоматически. Носит справочный характер (учебный MVP).',
      sav_pdf_err: 'Модуль PDF недоступен',
      notify_app_created_title: 'Заявка создана',
    },
    ky: {
      nav_calculator: 'Калькулятор', btn_calculator: 'Пенсия калькулятору',
      nav_savings: 'Жыйноолор',
      mini_savings_h: 'Жыйноолор', mini_savings_p: 'Калькулятор, көчүрмө, тарых.', mini_savings_btn: 'Ачуу →',
      mini_experience_h: 'Стаж', mini_experience_p: 'Иш мезгилдерин өзүңүз жүргүзүңүз.', mini_experience_btn: 'Ачуу →',
      login_pin_lbl: 'ПИН (14 сан)', login_pin_ph: '12345678901234',
      login_pin_hint: 'Демо-ПИН: 12345678901234. Бош калтырсаңыз да болот — ат менен киргенден кийин маалымат көрүнөт.',
      ctab_profile: 'Профиль', ctab_savings: 'Жыйноолор',
      ctab_notifications: 'Эскертмелер', ctab_documents: 'Документтер',
      profile_title: 'Колдонуучу профили', profile_desc: 'Жеке маалыматтар. Бул түзмөктө сакталат.',
      profile_lbl_name: 'Аты-жөнү', profile_lbl_phone: 'Телефон', profile_lbl_pin: 'ПИН (14 сан)',
      profile_lbl_email: 'Email', profile_btn_save: 'Сактоо', profile_saved: 'Профиль сакталды',
      payments_title: 'Төлөмдөр тарыхы', payments_desc: 'Эсепке алынган төлөмдөр (демо).',
      payments_empty: 'Төлөмдөр жок.', pay_type_contrib: 'МУПФке төлөм',
      documents_title: 'Документтерди жүктөө', documents_desc: 'Документтердин скандары (демо — серверге жөнөтүлбөйт).',
      documents_upload: 'Файл тандоо', documents_empty: 'Документтер жок.',
      documents_uploaded: 'Документ кошулду', doc_btn_delete: 'Өчүрүү',
      doc_confirm_delete: '«{name}» өчүрүлсүнбү?',
      widget_savings: 'Жыйноо', widget_notify: 'Эскертме', widget_documents: 'Документтер',
      savings_title: 'Жыйноолор', notifications_title: 'Эскертмелер',
      savings_balance: 'Баланс', savings_updated: 'Жаңыланды', th_contrib_date: 'Күнү', th_contrib_emp: 'Иш берүүчү', th_contrib_sum: 'Сумма',
      exp_total: 'Жалпы стаж', exp_years: 'жыл', exp_present: 'азыр',
      exp_desc: 'Иш мезгилдерин кошуп жана түзөтүңүз — жалпы стаж автоматтык эсептелет.',
      exp_form_add: 'Иш мезгилин кошуу', exp_form_edit: 'Мезгилди түзөтүү',
      exp_lbl_employer: 'Иш берүүчү', exp_lbl_position: 'Кызматы',
      exp_lbl_start: 'Башталышы', exp_lbl_end: 'Аяктоосу',
      exp_end_hint: 'Азыр иштеп жатсаңыз, бош калтырыңыз',
      exp_btn_save: 'Сактоо', exp_btn_cancel: 'Жокко чыгаруу', exp_btn_edit: 'Түзөтүү', exp_btn_delete: 'Өчүрүү',
      exp_add: '+ Мезгил кошуу', exp_empty: 'Иш мезгилдери жок. Төмөндөн биринчи мезгилди кошуңуз.',
      exp_saved: 'Стаж сакталды', exp_deleted: 'Мезгил өчүрүлдү',
      exp_err_employer: 'Иш берүүчүнү көрсөтүңүз', exp_err_start: 'Башталыш күнүн көрсөтүңүз',
      exp_confirm_delete: '«{employer}» иш мезгили өчүрүлсүнбү?',
      notify_settings: 'Каналдар', notify_sms: 'SMS', notify_email: 'Email',
      savings_need_pin: 'Демо-ПИН керек.',
      calc_title: 'Пенсия калькулятору',
      calc_desc: '',
      calc_params: 'Эсептөө параметрлери',
      calc_type: 'Пенсия түрү',
      calc_type_age: 'Жаш боюнча',
      calc_type_disability: 'Майыптык боюнча',
      calc_type_survivor: 'Тарбалоочуну жоготуу',
      calc_type_social: 'Социалдык',
      calc_gender: 'Жынысы (чыгуу жашы үчүн)',
      calc_gender_m: 'Эркек',
      calc_gender_f: 'Аял',
      calc_age: 'Жаш (жыл)',
      calc_exp: 'Стаж (жыл)',
      calc_exp_months: 'Стаж (ай)',
      calc_salary: 'Орточо айлык (сом/ай)',
      calc_tariff: 'Страховой тариф',
      calc_tariff_reduced: 'Льготтуу 12,25% (01.08.2024)',
      calc_tariff_standard: 'Жалпы 27,25%',
      calc_gnpf_hint: 'Жыйноо бөлүгү: айлык 2% МУПФке (тарифтер мыйзамы, 9-б.).',
      calc_btn: 'Эсептөө',
      calc_fill: 'Кабинеттен',
      calc_reset: 'Тазалоо',
      calc_book: 'Катталуу',
      calc_result_lbl: 'Айына болжолдуу пенсия',
      calc_result_year: 'Жылына (×12)',
      calc_note: 'Так сумманы Соцфонд жеке эсебиңиз боюнча аныктайт.',
      calc_breakdown_title: 'Пенсия кантип түзүлөт',
      calc_bd_base: 'Мамлекеттик кепилдик',
      calc_bd_insurance: 'Эмгегиңиз жана төлөмдөрүңүз үчүн',
      calc_bd_gnpf: 'Жыйноо бөлүгү',
      calc_bd_exp: 'Иш стажы',
      calc_bd_min: 'Минималдуу пенсия',
      calc_bd_total: 'Айына жалпы',
      calc_eligible_yes: 'Киргизилген маалымат боюнча пенсияга укугу болушу мүмкүн.',
      calc_eligible_no: 'Жаш же стаж жетишсиз (мин. {minExp} жыл, чыгуу жашы {retireAge}).',
      calc_eligible_warn: 'Пенсиялык жашка {years} жыл калды. Прогноз.',
      calc_retire_now: 'Пенсиялык жашка жеттиңиз.',
      calc_retire_age: 'Пенсиялык жаш: {age} жыл',
      calc_how_title: 'Кантип колдонуу',
      calc_how_1: 'Пенсия түрүн тандап, талааларды толтуруңуз.',
      calc_how_2: '«Кабинеттен» — «Стаж» бөлүмүнөн (демо-ПИН керек).',
      calc_how_3: 'Эсептөөдөн кийин бир баскыч менен каттала аласыз.',
      calc_filled_ok: 'Кабинеттен маалымат алынды',
      calc_filled_no_pin: 'Стаж үчүн демо-ПИН менен кириңиз',
      calc_coeff: 'коэф.',
      calc_exp_short: 'жыл',
      admin_tab_apps: 'Арыздар', admin_tab_queue: 'Кезек', admin_tab_citizens: 'Жарандар', admin_tab_reports: 'Отчёт',
      admin_call_next: 'Кийинки', admin_now_calling: 'Чакырылууда', admin_queue_today: 'Кезек', admin_served: 'Даяр', admin_waiting: 'Күтүү',
      admin_reports_title: 'Кызмат көрсөтүү боюнча жыйынтык',
      admin_reports_desc: 'Системадагы арыздар (браузер + демо-бөлүм).',
      admin_reports_period: 'Мезгил',
      admin_reports_period_all: 'Баары',
      admin_reports_period_month: 'Учурдагы ай',
      admin_reports_period_year: '2026-жыл',
      admin_reports_total: 'Жалпы кайрылуулар',
      admin_reports_done: 'Аякталды',
      admin_reports_processing: 'Иштетилүүдө',
      admin_reports_accepted: 'Кабыл алынды',
      admin_reports_male: 'Эркектер',
      admin_reports_female: 'Аялдар',
      admin_reports_male_done: 'Эркектер кызмат алды',
      admin_reports_female_done: 'Аялдар кызмат алды',
      admin_reports_online: 'Онлайн арыздар',
      admin_reports_office: 'Жеке кабыл алуу',
      admin_reports_actions_title: 'Аракеттердин түрлөрү',
      admin_reports_gender_title: 'Жынысы',
      admin_reports_region_title: 'Аймактар боюнча',
      admin_reports_service_title: 'Кызматтар боюнча',
      admin_reports_chart_title: 'Динамика',
      admin_reports_empty: 'Арыз жок. «Жазылуу» бөлүмүнөн түзүңүз.',
      admin_reports_demo_note: 'Төмөндө — демо-бөлүмдүн мисалы.',
      admin_reports_your_data: 'Сиздин арыздар',
      admin_reports_col_action: 'Аракет / кызмат',
      admin_reports_col_count: 'Саны',
      admin_reports_col_done: 'Даяр',
      admin_reports_col_region: 'Аймак',
      admin_reports_col_m: 'Э',
      admin_reports_col_f: 'А',
      admin_reports_col_total: 'Жалпы',
      admin_reports_act_pension: 'Пенсия',
      admin_reports_act_benefit: 'Жөлөмдөр',
      admin_reports_act_certificate: 'Маалыматтар',
      admin_reports_act_consult: 'Кеңештер',
      admin_reports_act_other: 'Башка',
      admin_reports_act_booking: 'Жазылуу',
      admin_reports_pct: '{n}%',
      admin_reports_gender_unknown: 'Аныкталган жок',
      admin_reports_download_pdf: 'PDF жүктөө',
      admin_reports_pdf_generating: 'PDF түзүлүүдө…',
      admin_reports_pdf_ok: 'PDF сакталды',
      admin_reports_pdf_error: 'PDF түзүлбөй калды.',
      admin_reports_pdf_doc_title: 'Кызмат көрсөтүү отчёту — Соцфонд КР',
      admin_reports_pdf_generated: 'Түзүлгөн күнү',
      admin_reports_pdf_period: 'Отчёт мезгили',
      admin_reports_pdf_section_kpi: 'Негизги көрсөткүчтөр',
      admin_reports_pdf_section_gender: 'Жынысы',
      admin_reports_pdf_section_actions: 'Аракеттер',
      admin_reports_pdf_footer: 'Окуу демо-отчёт. Браузер маалыматтары.',
      admin_chart_title: 'Айлар',
      modal_ticket: 'Талон', modal_qr_hint: 'QR (демо).', chip_q4: 'Жыйноолор', chip_q5: 'Стаж',
      sav_badge: 'Расмiy кызмат · Соцфонд КР',
      sav_title: 'Пенсиялык жыйноолор',
      sav_lead: 'Жыйноолорду башкарыңыз, келечек пенсияны эсептеңиз, көчүрмөнү жүктөп алыңыз.',
      sav_btn_calc: 'Эсептөө', sav_btn_pdf: 'PDF көчүрмө', sav_btn_status: 'Статус',
      sav_stat_balance: 'Учурдагы жыйноо', sav_stat_monthly: 'Ай сайын', sav_stat_total: 'Прогноз', sav_stat_pension: 'Жыйноо бөлүгү пенсия',
      sav_calc_title: 'Жыйноо калькулятору',
      sav_lbl_salary: 'Айлык эмгек акы (сом)', sav_lbl_tariff: 'Иш берүүчүнүн категориясы',
      sav_tariff_reduced: 'Льготтуу тариф 12,25% (01.08.2024, 11-1-б.)',
      sav_tariff_standard: 'Жалпы тариф 27,25%',
      sav_lbl_gender: 'Жынысы', sav_gender_m: 'Эркек (пенсия жашы 63)', sav_gender_f: 'Аял (пенсия жашы 58)',
      sav_gnpf_title: 'МУПФке төлөмдөр (жыйноо бөлүгү)', sav_gnpf_law: 'Ишкер 2% МУПФке төлөйт (КР мыйзамы, 9-б.). 8% — Пенсиялык фондго.',
      sav_lbl_exp: 'Стаж (жыл)',
      sav_monthly_hint: 'МУПФке: {amount}/ай (база {base}дан 2%)',
      sav_current_hint: '2% жана стаж боюнча баалоо (демо) же кабинеттеги баланс.',
      sav_lbl_age: 'Жаш', sav_lbl_current: 'Учурдагы жыйноо (сом)',
      sav_bd_base: 'Төлөм базасы', sav_bd_gnpf: 'МУПФке төлөм', sav_bd_tariff: 'Иш берүүчүнүн тарифи',
      sav_bd_retire: 'Пенсия жашы', sav_bd_payout: 'Төлөм мезгили', sav_bd_accum_pension: 'Жыйноо бөлүгү/ай',
      sav_years_short: 'жыл', sav_months_short: 'ай',
      sav_legal_note: 'КР нормалары: 2% МУПФке, минималдуу база (13-б.), пенсия жашы, жыйноо пенсиясы = жыйноо ÷ төлөм мезгили. Справочно.',
      sav_warn_min_exp: '2026-ж. пенсия үчүн минимум {min} жыл страховой стаж керек.',
      sav_btn_run: 'Эсептөө', sav_btn_cabinet: 'Кабинеттен',
      sav_result_title: 'Жыйынтык', sav_progress_lbl: 'Максатка прогресс',
      sav_forecast_years: '{n} жылдан кийин', sav_chart_label: 'Жыйноолор', sav_chart_age: 'Жаш',
      sav_account_title: 'Жеке кабинет', sav_account_open: 'Толук кабинет →',
      sav_guest_text: 'Демо-ПИН (12345678901234) менен кириңиз.',
      sav_payments_title: 'Төлөмдөр тарыхы', sav_th_type: 'Түрү', sav_type_contrib: 'Төлөм',
      sav_notify_title: 'Эскертмелер', sav_notify_empty: 'Жаңы билдирүү жок.',
      sav_notify_calc: 'Эсептөө жаңыланды.', sav_notify_pdf: 'PDF даяр.',
      sav_faq_title: 'Көп берилген суроолор',
      sav_faq_q1: 'Пенсиялык жыйноо деген эмне?',
      sav_faq_a1: 'Жыйноо бөлүгү ишкердин МУПФке 2% төлөмүнөн түзүлөт. Каражаттар жеке страховой эсепте эсептелет.',
      sav_faq_q2: 'Балансты кантип билем?', sav_faq_a2: 'ПИН менен кабинетке кириңиз.',
      sav_faq_q3: 'Көчүрмө кантип алынат?', sav_faq_a3: '«PDF көчүрмө» баскычын басыңыз.',
      sav_faq_q4: 'Канча % төлөнөт?', sav_faq_a4: 'Ишкер 10%: 8% Пенсиялык фондго, 2% МУПФке. 01.08.2024 баштап көптөр үчүн 12,25% жалпы тариф.',
      sav_ai_title: 'AI жардамчы', sav_ai_desc: 'Жыйноолор боюнча суроолор.',
      sav_ai_ph: 'Сурооңуз...', sav_ai_welcome: 'Салам! Жыйноолор жөнүндө сураңыз.',
      sav_ai_q1: 'Көчүрмө кантип?', sav_ai_q2: 'Канча %?', sav_ai_q3: 'Баланс кантип?',
      sav_ai_a_pdf: '«PDF көчүрмө» баскычын басыңыз.',
      sav_ai_a_rate: 'КР мыйзамы: 2% МУПФке, 8% пенсиялык фондго. 01.08.2024 баштап 12,25% льготтуу тариф.',
      sav_ai_a_balance: 'ПИН менен кабинетке кириңиз.',
      sav_ai_a_pension: 'Жыйноо пенсиясы = МУПФ жыйноолору ÷ төлөм мезгили.',
      sav_ai_a_status: '«Статус» бөлүмүн ачыңыз.', sav_ai_a_default: 'Соцфонд бөлүмүнө кайрылыңыз.',
      sav_err_salary: 'Эмгек акы 5000 сомдон жогoru.', sav_toast_calc: 'Эсептелди',
      sav_toast_filled: 'Кабинеттен толтурулду', sav_toast_pdf: 'PDF сакталды', sav_toast_status: 'Статус бөлүмү',
      sav_pdf_title: 'Пенсиялык жыйноолор боюнча көчүрмө', sav_pdf_sub: 'Соцфонд КР (демо)', sav_pdf_note: 'Справочный документ.', sav_pdf_err: 'PDF жок',
      notify_app_created_title: 'Арыз түзүлдү',
    },
    en: {
      nav_calculator: 'Calculator', btn_calculator: 'Pension calculator',
      nav_savings: 'Savings',
      mini_savings_h: 'Savings', mini_savings_p: 'Calculator, statement, history.', mini_savings_btn: 'Open →',
      mini_experience_h: 'Work history', mini_experience_p: 'Employment periods.', mini_experience_btn: 'Open →',
      login_pin_lbl: 'PIN (14 digits)', login_pin_ph: '12345678901234',
      login_pin_hint: 'Demo PIN: 12345678901234. Leave empty — data appears after sign-in with your name.',
      ctab_profile: 'Profile', ctab_savings: 'Savings',
      ctab_notifications: 'Notifications', ctab_documents: 'Documents',
      profile_title: 'User profile', profile_desc: 'Personal data for Social Fund requests. Saved on this device.',
      profile_lbl_name: 'Full name', profile_lbl_phone: 'Phone', profile_lbl_pin: 'PIN (14 digits)',
      profile_lbl_email: 'Email', profile_btn_save: 'Save profile', profile_saved: 'Profile saved',
      payments_title: 'Payment history', payments_desc: 'Contributions to your account (demo).',
      payments_empty: 'No payments yet.', pay_type_contrib: 'GNPF contribution',
      documents_title: 'Document upload', documents_desc: 'Attach scans of passport, certificates, etc. (demo — not sent to server).',
      documents_upload: 'Choose files', documents_empty: 'No documents uploaded.',
      documents_uploaded: 'Document added', doc_btn_delete: 'Delete',
      doc_confirm_delete: 'Delete «{name}»?',
      widget_savings: 'Savings', widget_notify: 'Alerts', widget_documents: 'Documents',
      savings_title: 'Pension savings', notifications_title: 'Notifications',
      savings_balance: 'Balance', savings_updated: 'Updated May 2026', th_contrib_date: 'Date', th_contrib_emp: 'Employer', th_contrib_sum: 'Amount',
      exp_total: 'Total', exp_years: 'yrs', exp_present: 'present',
      exp_desc: 'Add and edit work periods — total experience is calculated automatically.',
      exp_form_add: 'Add work period', exp_form_edit: 'Edit period',
      exp_lbl_employer: 'Employer', exp_lbl_position: 'Position',
      exp_lbl_start: 'Start date', exp_lbl_end: 'End date',
      exp_end_hint: 'Leave empty if you still work there',
      exp_btn_save: 'Save', exp_btn_cancel: 'Cancel', exp_btn_edit: 'Edit', exp_btn_delete: 'Delete',
      exp_add: '+ Add period', exp_empty: 'No work periods yet. Add your first period below.',
      exp_saved: 'Experience saved', exp_deleted: 'Period deleted',
      exp_err_employer: 'Enter employer name', exp_err_start: 'Enter start date',
      exp_confirm_delete: 'Delete work period at «{employer}»?',
      notify_settings: 'Channels', notify_sms: 'SMS', notify_email: 'Email',
      savings_need_pin: 'Use demo PIN.',
      calc_title: 'Pension calculator',
      calc_desc: '',
      calc_params: 'Calculation parameters',
      calc_type: 'Pension type',
      calc_type_age: 'By age',
      calc_type_disability: 'Disability',
      calc_type_survivor: "Survivor's",
      calc_type_social: 'Social',
      calc_gender: 'Gender (retirement age)',
      calc_gender_m: 'Male',
      calc_gender_f: 'Female',
      calc_age: 'Age (years)',
      calc_exp: 'Experience (years)',
      calc_exp_months: 'Experience (months)',
      calc_salary: 'Average salary (KGS/month)',
      calc_tariff: 'Contribution tariff',
      calc_tariff_reduced: 'Reduced 12.25% (from 01.08.2024)',
      calc_tariff_standard: 'Standard 27.25%',
      calc_gnpf_hint: 'Accumulative part: 2% of salary to GNPF (Art. 9).',
      calc_btn: 'Calculate',
      calc_fill: 'From account',
      calc_reset: 'Reset',
      calc_book: 'Book appointment',
      calc_result_lbl: 'Estimated monthly pension',
      calc_result_year: 'Per year (×12)',
      calc_note: 'The Social Fund sets the exact amount from your personal account statement.',
      calc_breakdown_title: 'What makes up your pension',
      calc_bd_base: 'State guarantee',
      calc_bd_insurance: 'From your work and contributions',
      calc_bd_gnpf: 'Accumulative part',
      calc_bd_exp: 'Work experience',
      calc_bd_min: 'Minimum pension',
      calc_bd_total: 'Total per month',
      calc_eligible_yes: 'Based on your input, you may apply (demo check).',
      calc_eligible_no: 'Not enough experience or age (min. {minExp} yrs, retirement age {retireAge}).',
      calc_eligible_warn: '{years} years until retirement age. Estimate shown in advance.',
      calc_retire_now: 'Retirement age reached.',
      calc_retire_age: 'Retirement age (demo): {age}',
      calc_how_title: 'How to use',
      calc_how_1: 'Choose pension type and fill in the fields.',
      calc_how_2: '“From account” fills demo data (sign in required).',
      calc_how_3: 'After calculation, book an appointment in one click.',
      calc_filled_ok: 'Data filled from account',
      calc_filled_no_pin: 'Sign in with demo PIN to fill experience',
      calc_coeff: 'factor',
      calc_exp_short: 'yrs',
      admin_tab_apps: 'Apps', admin_tab_queue: 'Queue', admin_tab_citizens: 'Citizens', admin_tab_reports: 'Reports',
      admin_call_next: 'Call next', admin_now_calling: 'Calling', admin_queue_today: 'Queue', admin_served: 'Done', admin_waiting: 'Waiting',
      admin_reports_title: 'Service summary',
      admin_reports_desc: 'Statistics from applications in this browser (+ demo branch summary).',
      admin_reports_period: 'Period',
      admin_reports_period_all: 'All time',
      admin_reports_period_month: 'This month',
      admin_reports_period_year: 'Year 2026',
      admin_reports_total: 'Total visits',
      admin_reports_done: 'Completed',
      admin_reports_processing: 'In progress',
      admin_reports_accepted: 'Accepted',
      admin_reports_male: 'Male',
      admin_reports_female: 'Female',
      admin_reports_male_done: 'Males served',
      admin_reports_female_done: 'Females served',
      admin_reports_online: 'Online applications',
      admin_reports_office: 'In-person',
      admin_reports_actions_title: 'Types of actions',
      admin_reports_gender_title: 'Applicants by gender',
      admin_reports_region_title: 'By region',
      admin_reports_service_title: 'By service',
      admin_reports_chart_title: 'Trend',
      admin_reports_empty: 'No applications for this period. Create one in Booking.',
      admin_reports_demo_note: 'Demo summary of a typical Social Fund branch below.',
      admin_reports_your_data: 'Your applications in this browser',
      admin_reports_col_action: 'Action / service',
      admin_reports_col_count: 'Count',
      admin_reports_col_done: 'Done',
      admin_reports_col_region: 'Region',
      admin_reports_col_m: 'M',
      admin_reports_col_f: 'F',
      admin_reports_col_total: 'Total',
      admin_reports_act_pension: 'Pension services',
      admin_reports_act_benefit: 'Benefits',
      admin_reports_act_certificate: 'Certificates',
      admin_reports_act_consult: 'Consultations',
      admin_reports_act_other: 'Other services',
      admin_reports_act_booking: 'Appointments booked',
      admin_reports_pct: '{n}%',
      admin_reports_gender_unknown: 'Unknown',
      admin_reports_download_pdf: 'Download PDF',
      admin_reports_pdf_generating: 'Generating PDF…',
      admin_reports_pdf_ok: 'Report saved as PDF',
      admin_reports_pdf_error: 'Could not create PDF. Refresh and try again.',
      admin_reports_pdf_doc_title: 'Service report — Social Fund KR',
      admin_reports_pdf_generated: 'Generated on',
      admin_reports_pdf_period: 'Report period',
      admin_reports_pdf_section_kpi: 'Key indicators',
      admin_reports_pdf_section_gender: 'Gender',
      admin_reports_pdf_section_actions: 'Actions',
      admin_reports_pdf_footer: 'Educational demo report. Browser data (LocalStorage).',
      admin_chart_title: 'By month',
      modal_ticket: 'Ticket', modal_qr_hint: 'QR at entrance (demo).', chip_q4: 'Pension savings', chip_q5: 'Work history',
      sav_badge: 'Official service · Social Fund KR',
      sav_title: 'Pension savings',
      sav_lead: 'Manage savings, estimate future pension, download statements — like a government portal.',
      sav_btn_calc: 'Calculate', sav_btn_pdf: 'Download PDF', sav_btn_status: 'Check status',
      sav_stat_balance: 'Current savings', sav_stat_monthly: 'Monthly to GNPF', sav_stat_total: 'At retirement', sav_stat_pension: 'Accumulation pension',
      sav_calc_title: 'Savings calculator',
      sav_lbl_salary: 'Monthly salary (som)', sav_lbl_tariff: 'Employer category',
      sav_tariff_reduced: 'Reduced tariff 12.25% (from 01.08.2024, art. 11-1)',
      sav_tariff_standard: 'Standard tariff 27.25%',
      sav_lbl_gender: 'Gender', sav_gender_m: 'Male (retirement age 63)', sav_gender_f: 'Female (retirement age 58)',
      sav_gnpf_title: 'GNPF contributions (accumulation part)',
      sav_gnpf_law: 'Employee pays 2% to GNPF (KR law, art. 9). 8% goes to solidarity pension fund.',
      sav_lbl_exp: 'Work experience (years)',
      sav_monthly_hint: 'To GNPF: {amount}/mo. (2% of base {base})',
      sav_current_hint: 'Estimate from 2% and experience (demo) or account balance.',
      sav_lbl_age: 'Your age', sav_lbl_current: 'Current savings (som)',
      sav_bd_base: 'Contribution base', sav_bd_gnpf: 'GNPF contribution', sav_bd_tariff: 'Employer tariff',
      sav_bd_retire: 'Retirement age', sav_bd_payout: 'Expected payout period', sav_bd_accum_pension: 'Accumulation pension/mo.',
      sav_years_short: 'yrs', sav_months_short: 'mo.',
      sav_legal_note: 'KR norms: 2% to GNPF, min. contribution base (art. 13), retirement age, accumulation pension = savings ÷ payout period. Reference only.',
      sav_warn_min_exp: 'Minimum {min} years of insurance experience required for age pension in 2026.',
      sav_btn_run: 'Calculate', sav_btn_cabinet: 'From account',
      sav_result_title: 'Results', sav_progress_lbl: 'Progress to goal',
      sav_forecast_years: 'In {n} years', sav_chart_label: 'Savings', sav_chart_age: 'Age',
      sav_account_title: 'Personal account', sav_account_open: 'Full account →',
      sav_guest_text: 'Sign in with demo PIN 12345678901234 to see balance and history.',
      sav_payments_title: 'Payment history', sav_th_type: 'Type', sav_type_contrib: 'Contribution',
      sav_notify_title: 'Notifications', sav_notify_empty: 'No new messages.',
      sav_notify_calc: 'Calculation updated.', sav_notify_pdf: 'PDF statement ready.',
      sav_faq_title: 'FAQ',
      sav_faq_q1: 'What are pension savings?',
      sav_faq_a1: 'The accumulation part is formed from the employee\'s 2% contribution to GNPF. Funds are tracked on your personal insurance account.',
      sav_faq_q2: 'How to check balance?', sav_faq_a2: 'Sign in to your account with PIN.',
      sav_faq_q3: 'How to get a statement?', sav_faq_a3: 'Click Download PDF statement.',
      sav_faq_q4: 'What is the contribution rate?', sav_faq_a4: 'Employee pays 10%: 8% to Pension Fund, 2% to GNPF. From 01.08.2024 many employers use 12.25% total tariff.',
      sav_ai_title: 'AI assistant', sav_ai_desc: 'Questions about savings.',
      sav_ai_ph: 'Your question...', sav_ai_welcome: 'Hello! Ask about savings or statements.',
      sav_ai_q1: 'How to download statement?', sav_ai_q2: 'Contribution rate?', sav_ai_q3: 'How to check balance?',
      sav_ai_a_pdf: 'Click Download PDF at the top.',
      sav_ai_a_rate: 'KR law: 2% of salary to GNPF, 8% to solidarity part. Reduced tariff from 01.08.2024 — 12.25% total.',
      sav_ai_a_balance: 'Sign in with demo PIN.',
      sav_ai_a_pension: 'Accumulation pension = GNPF savings ÷ expected payout period. Total pension also includes basic and insurance parts.',
      sav_ai_a_status: 'Use Check status button.', sav_ai_a_default: 'Contact Social Fund office for details.',
      sav_err_salary: 'Salary must be at least 5000 som.', sav_toast_calc: 'Calculation done',
      sav_toast_filled: 'Filled from account', sav_toast_pdf: 'PDF saved', sav_toast_status: 'Opening status section',
      sav_pdf_title: 'Pension savings statement', sav_pdf_sub: 'Social Fund KR (demo)', sav_pdf_note: 'Reference document (MVP).', sav_pdf_err: 'PDF unavailable',
      notify_app_created_title: 'Application created',
    },
  };

  var adminQueue = [
    { ticket: 'A-045', name: 'Исакова А.М.', time: '09:00', status: 'done' },
    { ticket: 'A-046', name: 'Токтогулов Н.Б.', time: '09:30', status: 'done' },
    { ticket: 'A-047', name: 'Абдыкалыков Б.Т.', time: '10:30', status: 'waiting' },
    { ticket: 'A-048', name: 'Садыкова Г.К.', time: '11:00', status: 'waiting' },
  ];
  var adminCurrent = 'A-047';
  var adminReportPeriod = 'all';

  /** Демо-сводка филиала (когда мало заявок в браузере) */
  var DEMO_BRANCH_REPORT = {
    total: 54,
    byStatus: { accepted: 6, processing: 4, done: 44 },
    gender: { m: 25, f: 29, u: 0 },
    genderDone: { m: 20, f: 24, u: 0 },
    online: 38,
    walkIn: 16,
    byRegion: {
      region_talas: { total: 54, m: 25, f: 29, done: 44 },
    },
    byMonth: { '2026-01': 312, '2026-02': 358, '2026-03': 401, '2026-04': 428, '2026-05': 348 },
    actions: {
      pension: 524,
      benefit: 612,
      certificate: 389,
      consult: 198,
      other: 124,
    },
  };

  var CALC_STORAGE = 'socfond_mvp_calc';
  /** Закон КР «О гос. пенсионном социальном страховании», ст. 9 */
  var CALC_RETIRE_M = 63;
  var CALC_RETIRE_F = 58;
  /** Базовая часть (Б), устанавливается Кабмином; ориентир 2022–2026 */
  var CALC_BASE_FULL = 1780;
  var CALC_BASE_EXP_M = 25;
  var CALC_BASE_EXP_F = 20;
  /** 3 × ПМП — порог назначения базовой части (ст. 7 п. 2) */
  var CALC_THREE_PMP = 16000;
  /** Минимальный размер пенсии с 01.10.2025 (постановление Кабмина) */
  var CALC_MIN_PENSION_FLOOR = 7100;
  /** Доля взносов, формирующих СП2 на ЛСС: 8% работник + работодатель (льготный/общий) */
  var CALC_SOLIDARY_REDUCED = 0.1025;
  var CALC_SOLIDARY_STANDARD = 0.2;
  var CALC_GNPF_RATE = 0.02;
  var CALC_ANNUAL_INDEX = 0.04;
  var CALC_PERSONALIZED_YEAR = 1996;
  var CALC_PAYOUT_MONTHS = { m: 168, f: 192 };
  var CALC_MIN_WAGE_SP1 = 1662;

  function api() { return window.socfondApi || {}; }
  function $(id) { return document.getElementById(id); }

  function getLang() {
    try {
      var v = localStorage.getItem('socfond_mvp_lang');
      if (v === 'en') return 'ru';
      if (v === 'ru' || v === 'ky') return v;
    } catch (e) {}
    return 'ru';
  }

  function te(key) {
    var a = api();
    if (a.t) {
      var v = a.t(key);
      if (v && v !== key) return v;
    }
    var map = EXTRA_I18N[getLang()] || EXTRA_I18N.ru;
    return map[key] || EXTRA_I18N.ru[key] || key;
  }

  function teFmt(key, vars) {
    var s = te(key);
    if (!vars) return s;
    Object.keys(vars).forEach(function (k) {
      s = s.split('{' + k + '}').join(String(vars[k]));
    });
    return s;
  }

  function mergeI18n() {
    var a = api();
    if (!a.TRANSLATIONS) return;
    ['ru', 'ky'].forEach(function (lang) {
      Object.assign(a.TRANSLATIONS[lang], EXTRA_I18N[lang]);
    });
  }

  function esc(s) {
    var d = document.createElement('div');
    d.textContent = s;
    return d.innerHTML;
  }

  function money(n) {
    return new Intl.NumberFormat('ru-KG', { style: 'currency', currency: 'KGS', maximumFractionDigits: 0 }).format(n);
  }

  function getPin() {
    try { return sessionStorage.getItem(SESSION_PIN) || ''; } catch (e) { return ''; }
  }

  function setPin(pin) {
    try {
      if (pin) sessionStorage.setItem(SESSION_PIN, pin);
      else sessionStorage.removeItem(SESSION_PIN);
    } catch (e) {}
  }

  function isCabinetLoggedIn() {
    var user = api().getSessionUser ? api().getSessionUser() : null;
    return !!(user && user.name);
  }

  function userStorageKey() {
    var user = api().getSessionUser ? api().getSessionUser() : null;
    if (!user) return '';
    if (user.phone && profileKey(user.phone)) return 'p:' + profileKey(user.phone);
    var nk = String(user.name || '').trim().toLowerCase();
    if (nk) return 'n:' + nk;
    return '';
  }

  function profileKey(phone) {
    var a = api();
    if (a.normalizePhoneDigits) return a.normalizePhoneDigits(phone);
    var d = String(phone || '').replace(/\D/g, '');
    return d.length === 12 ? d : '';
  }

  function loadProfiles() {
    try {
      var raw = localStorage.getItem(STORAGE_PROFILE);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveProfiles(all) {
    try {
      localStorage.setItem(STORAGE_PROFILE, JSON.stringify(all));
    } catch (e2) {}
  }

  function getUserProfile() {
    var key = userStorageKey();
    if (!key) return null;
    var all = loadProfiles();
    if (!all[key]) {
      var user = api().getSessionUser() || {};
      var phoneKey = key.indexOf('p:') === 0 ? key.slice(2) : '';
      var base = phoneKey ? DEFAULT_PROFILES[phoneKey] || {} : {};
      all[key] = Object.assign(
        {
          phone: phoneKey ? '+' + phoneKey : '',
          name: user.name || '',
          pin: '',
          email: '',
        },
        base
      );
      if (user.name) all[key].name = user.name;
      saveProfiles(all);
    }
    return all[key];
  }

  function saveUserProfile(profile) {
    var key = userStorageKey();
    if (!key) return;
    var all = loadProfiles();
    var user = api().getSessionUser() || {};
    all[key] = {
      phone: String(profile.phone || user.phone || '').trim(),
      name: String(profile.name || '').trim(),
      pin: String(profile.pin || '').replace(/\D/g, ''),
      email: String(profile.email || '').trim(),
    };
    saveProfiles(all);
    if (api().setSessionUser) {
      api().setSessionUser({ name: all[key].name, phone: user.phone || '' });
    }
    if (all[key].pin === DEMO_PIN) setPin(DEMO_PIN);
  }

  function loadDocuments() {
    var key = userStorageKey();
    if (!key) return [];
    try {
      var raw = localStorage.getItem(STORAGE_DOCS);
      var all = raw ? JSON.parse(raw) : {};
      return all[key] || [];
    } catch (e) {
      return [];
    }
  }

  function saveDocuments(list) {
    var key = userStorageKey();
    if (!key) return;
    try {
      var raw = localStorage.getItem(STORAGE_DOCS);
      var all = raw ? JSON.parse(raw) : {};
      all[key] = list;
      localStorage.setItem(STORAGE_DOCS, JSON.stringify(all));
    } catch (e2) {}
  }

  function formatPhoneLocal(phone) {
    if (api().formatPhoneDisplay) return api().formatPhoneDisplay(phone);
    return phone;
  }

  /** Демо-данные: по ПИН или после входа по имени в кабинет */
  function hasDemo() {
    if (getPin() === DEMO_PIN) return true;
    return isCabinetLoggedIn();
  }

  function applyExtraI18n() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (EXTRA_I18N.ru[k]) el.textContent = te(k);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-placeholder');
      if (EXTRA_I18N.ru[k]) el.setAttribute('placeholder', te(k));
    });
    document.querySelectorAll('[data-i18n-q]').forEach(function (chip) {
      var k = chip.getAttribute('data-i18n-q');
      if (EXTRA_I18N.ru[k]) {
        chip.textContent = te(k);
        chip.setAttribute('data-q', te(k));
      }
    });
    document.querySelectorAll('[data-i18n-option]').forEach(function (opt) {
      var k = opt.getAttribute('data-i18n-option');
      if (EXTRA_I18N.ru[k]) opt.textContent = te(k);
    });

  }

  function getTotalExperienceYears() {
    return DEMO_EXP_YEARS;
  }

  /** Минимальный страховой стаж по графику ст. 9 Закона о пенс. страховании */
  function getMinInsuranceExp() {
    var y = new Date().getFullYear();
    if (y >= 2029) return 9;
    if (y >= 2028) return 8;
    if (y >= 2027) return 7;
    if (y >= 2026) return 6;
    return 5;
  }

  /** Актуарный коэффициент К при выходе на пенсию (ст. 22 п. 3, утверждается Набсоветом) */
  function actuarialK(ageAtPension) {
    if (ageAtPension < 45) return 0.04;
    if (ageAtPension < 50) return 0.055;
    if (ageAtPension < 55) return 0.07;
    if (ageAtPension < 58) return 0.085;
    if (ageAtPension < 63) return 0.1;
    return 0.11;
  }

  function solidaryRate(tariff) {
    return tariff === 'reduced' ? CALC_SOLIDARY_REDUCED : CALC_SOLIDARY_STANDARD;
  }

  function estimatePre1996Years(expTotal, age) {
    var birthYear = new Date().getFullYear() - age;
    var workStart = birthYear + 18;
    if (workStart >= CALC_PERSONALIZED_YEAR) return 0;
    var maxPre = CALC_PERSONALIZED_YEAR - workStart;
    return Math.min(expTotal, Math.max(0, maxPre));
  }

  /** СП1 = С × З (ст. 22 п. 3а); упрощённо при отсутствии справок о доходах до 1996 г. */
  function calcSP1(pre1996Years, salary) {
    if (pre1996Years <= 0) return 0;
    var Z = Math.max(salary * 0.55, CALC_MIN_WAGE_SP1);
    return Math.round(pre1996Years * 0.01 * Z);
  }

  /** СП2 = Σ (взнос/12 × К) с индексацией взносов (ст. 22 п. 3б, п. 5) */
  function calcSP2(salary, post1996Months, tariff, retireAge) {
    if (post1996Months <= 0) return 0;
    var rate = solidaryRate(tariff);
    var K = actuarialK(retireAge);
    var monthlyContrib = salary * rate;
    var sp2 = 0;
    for (var m = 0; m < post1996Months; m++) {
      var yrs = Math.floor(m / 12);
      var contrib = monthlyContrib * Math.pow(1 + CALC_ANNUAL_INDEX, yrs);
      sp2 += (contrib / 12) * K;
    }
    return Math.round(sp2);
  }

  function projectGnpfBalance(monthlyContrib, months, startBalance) {
    var balance = Number(startBalance) || 0;
    var r = CALC_ANNUAL_INDEX / 12;
    for (var m = 0; m < months; m++) {
      balance = balance * (1 + r) + monthlyContrib;
    }
    return Math.round(balance);
  }

  function calcGnpfPart(salary, expTotal, gender, useCabinetBalance) {
    var payout = CALC_PAYOUT_MONTHS[gender] || CALC_PAYOUT_MONTHS.m;
    var monthlyContrib = Math.round(salary * CALC_GNPF_RATE);
    var months = Math.round(Math.max(0, expTotal) * 12);
    var balance = useCabinetBalance && hasDemo() ? PENSION_BALANCE : 0;
    if (!balance && months > 0) {
      balance = projectGnpfBalance(monthlyContrib, months, 0);
    }
    return { monthly: months > 0 || balance > 0 ? Math.round(balance / payout) : 0, balance: balance };
  }

  function calcBasePart(gender, expTotal, insuranceTotal) {
    if (insuranceTotal > CALC_THREE_PMP) return 0;
    var fullExp = gender === 'f' ? CALC_BASE_EXP_F : CALC_BASE_EXP_M;
    var coef = Math.min(expTotal / fullExp, 1);
    return Math.round(CALC_BASE_FULL * coef);
  }

  function computePensionAge(input) {
    var retireAge = input.gender === 'f' ? CALC_RETIRE_F : CALC_RETIRE_M;
    var minExp = getMinInsuranceExp();
    var pre1996 = estimatePre1996Years(input.expTotal, input.age);
    var post1996Months = Math.max(0, Math.round((input.expTotal - pre1996) * 12));
    var sp1 = calcSP1(pre1996, input.salary);
    var sp2 = calcSP2(input.salary, post1996Months, input.tariff, retireAge);
    var insurance = sp1 + sp2;
    var basePart = calcBasePart(input.gender, input.expTotal, insurance);
    var gnpf = calcGnpfPart(input.salary, input.expTotal, input.gender, true);
    var solidary = basePart + insurance;
    var raw = solidary + gnpf.monthly;
    var minApplied = false;
    var total = raw;
    if (input.expTotal >= minExp && raw < CALC_MIN_PENSION_FLOOR) {
      total = CALC_MIN_PENSION_FLOOR;
      minApplied = true;
    }
    var yearsToRetire = Math.max(0, retireAge - input.age);
    var eligible = input.expTotal >= minExp && input.age >= retireAge;
    return {
      total: Math.round(total),
      yearly: Math.round(total) * 12,
      retireAge: retireAge,
      yearsToRetire: yearsToRetire,
      eligible: eligible,
      minExp: minExp,
      actuarialK: actuarialK(retireAge),
      breakdown: {
        basePart: basePart,
        sp1: sp1,
        sp2: sp2,
        insurance: insurance,
        gnpf: gnpf.monthly,
        minApplied: minApplied,
        pre1996: pre1996,
      },
    };
  }

  function computePension(input) {
    if (input.type === 'age') return computePensionAge(input);

    var ageResult = computePensionAge(input);
    var b = ageResult.breakdown;
    var basePart = b.basePart;
    var insurance = b.insurance;
    var gnpf = b.gnpf;

    if (input.type === 'disability') {
      basePart = Math.round(b.basePart);
      insurance = b.insurance;
    } else if (input.type === 'survivor') {
      basePart = Math.round(b.basePart * 0.5);
      insurance = Math.round(b.insurance * 0.55);
    } else if (input.type === 'social') {
      basePart = calcBasePart(input.gender, input.expTotal, 0);
      insurance = 0;
      gnpf = 0;
    }

    var total = Math.max(basePart + insurance + gnpf, input.expTotal >= getMinInsuranceExp() ? CALC_MIN_PENSION_FLOOR : 0);
    return {
      total: Math.round(total),
      yearly: Math.round(total) * 12,
      retireAge: ageResult.retireAge,
      yearsToRetire: ageResult.yearsToRetire,
      eligible: ageResult.eligible,
      minExp: ageResult.minExp,
      actuarialK: ageResult.actuarialK,
      breakdown: {
        basePart: basePart,
        sp1: input.type === 'social' ? 0 : b.sp1,
        sp2: input.type === 'social' ? 0 : b.sp2,
        insurance: insurance,
        gnpf: gnpf,
        minApplied: total >= CALC_MIN_PENSION_FLOOR && basePart + insurance + gnpf < CALC_MIN_PENSION_FLOOR,
        pre1996: b.pre1996,
      },
    };
  }

  function readCalcForm() {
    var gender = ($('calcGender') && $('calcGender').value) || 'm';
    var expYears = +($('calcExp') && $('calcExp').value) || 0;
    var expMonths = +($('calcExpMonths') && $('calcExpMonths').value) || 0;
    return {
      type: ($('calcType') && $('calcType').value) || 'age',
      gender: gender,
      age: +($('calcAge') && $('calcAge').value) || 58,
      expYears: expYears,
      expMonths: Math.min(11, Math.max(0, expMonths)),
      expTotal: expYears + Math.min(11, Math.max(0, expMonths)) / 12,
      salary: +($('calcSalary') && $('calcSalary').value) || 35000,
      tariff: ($('calcTariff') && $('calcTariff').value) || 'reduced',
      includeSavings: true,
    };
  }

  function saveCalcForm() {
    try {
      var f = readCalcForm();
      localStorage.setItem(
        CALC_STORAGE,
        JSON.stringify({
          type: f.type,
          gender: f.gender,
          age: f.age,
          expYears: f.expYears,
          expMonths: f.expMonths,
          salary: f.salary,
          tariff: f.tariff,
          includeSavings: f.includeSavings,
        })
      );
    } catch (e) {}
  }

  function loadCalcForm() {
    try {
      var raw = localStorage.getItem(CALC_STORAGE);
      if (!raw) return;
      var d = JSON.parse(raw);
      if ($('calcType') && d.type) $('calcType').value = d.type;
      if ($('calcGender') && d.gender) $('calcGender').value = d.gender;
      if ($('calcAge') && d.age != null) $('calcAge').value = d.age;
      if ($('calcExp') && d.expYears != null) $('calcExp').value = d.expYears;
      if ($('calcExpMonths') && d.expMonths != null) $('calcExpMonths').value = d.expMonths;
      if ($('calcSalary') && d.salary != null) $('calcSalary').value = d.salary;
      if ($('calcTariff') && d.tariff) $('calcTariff').value = d.tariff;
    } catch (e) {}
  }

  function renderCalcResult(result, input) {
    var res = $('calcResult');
    if (!res) return;

    var statusClass = result.eligible ? 'calc-status--ok' : 'calc-status--warn';
    var minExp = result.minExp != null ? result.minExp : getMinInsuranceExp();
    var statusText = result.eligible
      ? te('calc_eligible_yes')
      : teFmt('calc_eligible_no', { minExp: minExp, retireAge: result.retireAge });

    if (input.type === 'age' && result.yearsToRetire > 0 && input.expTotal >= minExp) {
      statusClass = 'calc-status--info';
      statusText = teFmt('calc_eligible_warn', { years: result.yearsToRetire });
    }
    if (input.type === 'age' && result.yearsToRetire === 0 && input.age >= result.retireAge) {
      statusText = te('calc_retire_now') + ' ' + te('calc_eligible_yes');
      statusClass = 'calc-status--ok';
    }

    var retireLine =
      result.yearsToRetire > 0
        ? teFmt('calc_eligible_warn', { years: result.yearsToRetire })
        : te('calc_retire_now');

    res.hidden = false;
    res.className = 'calc-result card';
    res.innerHTML =
      '<div class="calc-status ' +
      statusClass +
      '">' +
      esc(statusText) +
      '</div>' +
      '<p class="calc-result__label">' +
      esc(te('calc_result_lbl')) +
      '</p>' +
      '<p class="calc-result__sum">' +
      money(result.total) +
      '</p>' +
      '<p class="calc-result__year">' +
      esc(te('calc_result_year')) +
      ': <strong>' +
      money(result.yearly) +
      '</strong></p>' +
      '<p class="calc-result__retire">' +
      esc(teFmt('calc_retire_age', { age: result.retireAge })) +
      ' · ' +
      esc(retireLine) +
      '</p>' +
      '<div class="calc-breakdown">' +
      '<h3 class="calc-breakdown__title">' +
      esc(te('calc_breakdown_title')) +
      '</h3>' +
      '<dl class="calc-breakdown__list">' +
      '<dt>' +
      esc(te('calc_bd_exp')) +
      '</dt><dd>' +
      input.expTotal.toFixed(1) +
      ' ' +
      te('calc_exp_short') +
      '</dd>' +
      (result.breakdown.basePart > 0
        ? '<dt>' + esc(te('calc_bd_base')) + '</dt><dd>' + money(result.breakdown.basePart) + '</dd>'
        : '') +
      (result.breakdown.insurance > 0
        ? '<dt>' + esc(te('calc_bd_insurance')) + '</dt><dd>' + money(result.breakdown.insurance) + '</dd>'
        : '') +
      '<dt>' +
      esc(te('calc_bd_gnpf')) +
      '</dt><dd>' +
      money(result.breakdown.gnpf) +
      '</dd>' +
      (result.breakdown.minApplied
        ? '<dt>' + esc(te('calc_bd_min')) + '</dt><dd>' + money(CALC_MIN_PENSION_FLOOR) + '</dd>'
        : '') +
      '<dt class="calc-breakdown__total-lbl">' +
      esc(te('calc_bd_total')) +
      '</dt><dd class="calc-breakdown__total-val"><strong>' +
      money(result.total) +
      '</strong></dd>' +
      '</dl></div>' +
      '<p class="calc-result__note">' +
      esc(te('calc_note')) +
      '</p>' +
      '<button type="button" class="btn btn--outline" id="calcBookBtn">' +
      esc(te('calc_book')) +
      '</button>';

    var bookBtn = $('calcBookBtn');
    if (bookBtn) {
      bookBtn.addEventListener('click', function () {
        if (api().showSection) {
          api().showSection('booking');
          var svc = $('bfService');
          if (svc) {
            svc.value = 'pension';
            svc.dispatchEvent(new Event('change', { bubbles: true }));
          }
        }
      });
    }
  }

  function fillCalcFromCabinet() {
    var total = getTotalExperienceYears();
    var years = Math.floor(total);
    var months = Math.round((total - years) * 12);
    if ($('calcExp')) $('calcExp').value = years;
    if ($('calcExpMonths')) $('calcExpMonths').value = months;
    if (api().toast) {
      api().toast(hasDemo() ? te('calc_filled_ok') : te('calc_filled_no_pin'), hasDemo() ? 'ok' : 'info');
    }
  }

  function resetCalcForm() {
    if ($('calcType')) $('calcType').value = 'age';
    if ($('calcGender')) $('calcGender').value = 'm';
    if ($('calcAge')) $('calcAge').value = 58;
    if ($('calcExp')) $('calcExp').value = 25;
    if ($('calcExpMonths')) $('calcExpMonths').value = 0;
    if ($('calcSalary')) $('calcSalary').value = 35000;
    if ($('calcTariff')) $('calcTariff').value = 'reduced';
    var res = $('calcResult');
    if (res) res.hidden = true;
    try {
      localStorage.removeItem(CALC_STORAGE);
    } catch (e) {}
  }

  function runCalc() {
    var input = readCalcForm();
    var result = computePension(input);
    saveCalcForm();
    renderCalcResult(result, input);
  }

  function injectCalculator() {
    var existing = $('calculator');
    if (existing && !$('calcType')) existing.remove();

    if ($('calculator')) return;

    if (!$('booking')) return;

    var sec = document.createElement('section');
    sec.id = 'calculator';
    sec.className = 'section';
    sec.hidden = true;
    sec.innerHTML =
      '<div class="container">' +
      '<h2><i class="fa-solid fa-calculator" aria-hidden="true"></i> <span data-i18n="calc_title"></span></h2>' +
      '<div class="calc-layout">' +
      '<form id="calcForm" class="card calc-form" novalidate>' +
      '<h3 class="calc-form__heading" data-i18n="calc_params"></h3>' +
      '<label class="label" for="calcType" data-i18n="calc_type"></label>' +
      '<select id="calcType" class="input">' +
      '<option value="age" data-i18n-option="calc_type_age"></option>' +
      '<option value="disability" data-i18n-option="calc_type_disability"></option>' +
      '<option value="survivor" data-i18n-option="calc_type_survivor"></option>' +
      '<option value="social" data-i18n-option="calc_type_social"></option>' +
      '</select>' +
      '<label class="label" for="calcGender" data-i18n="calc_gender"></label>' +
      '<select id="calcGender" class="input">' +
      '<option value="m" data-i18n-option="calc_gender_m"></option>' +
      '<option value="f" data-i18n-option="calc_gender_f"></option>' +
      '</select>' +
      '<div class="calc-form__row">' +
      '<div><label class="label" for="calcAge" data-i18n="calc_age"></label>' +
      '<input type="number" id="calcAge" class="input" value="58" min="18" max="80" /></div>' +
      '<div><label class="label" for="calcExp" data-i18n="calc_exp"></label>' +
      '<input type="number" id="calcExp" class="input" value="25" min="0" max="50" step="0.5" /></div>' +
      '</div>' +
      '<label class="label" for="calcExpMonths" data-i18n="calc_exp_months"></label>' +
      '<input type="number" id="calcExpMonths" class="input" value="0" min="0" max="11" />' +
      '<label class="label" for="calcSalary" data-i18n="calc_salary"></label>' +
      '<input type="number" id="calcSalary" class="input" value="35000" min="5000" step="500" />' +
      '<label class="label" for="calcTariff" data-i18n="calc_tariff"></label>' +
      '<select id="calcTariff" class="input">' +
      '<option value="reduced" data-i18n-option="calc_tariff_reduced"></option>' +
      '<option value="standard" data-i18n-option="calc_tariff_standard"></option>' +
      '</select>' +
      '<p class="calc-form__hint" data-i18n="calc_gnpf_hint"></p>' +
      '<div class="calc-form__actions">' +
      '<button type="submit" class="btn btn--primary" data-i18n="calc_btn"></button>' +
      '<button type="button" class="btn btn--ghost" id="calcResetBtn" data-i18n="calc_reset"></button>' +
      '</div></form>' +
      '<aside class="card calc-info">' +
      '<h3 class="calc-info__title" data-i18n="calc_how_title"></h3>' +
      '<ul class="calc-info__list">' +
      '<li data-i18n="calc_how_1"></li>' +
      '<li data-i18n="calc_how_2"></li>' +
      '<li data-i18n="calc_how_3"></li>' +
      '</ul></aside>' +
      '</div>' +
      '<div id="calcResult" class="calc-result" hidden></div>' +
      '</div></div>';

    $('booking').parentNode.insertBefore(sec, $('booking'));
  }

  function initCalcBindings() {
    var calcForm = $('calcForm');
    if (!calcForm || calcForm.getAttribute('data-bound') === '1') return;
    calcForm.setAttribute('data-bound', '1');
    calcForm.addEventListener('submit', function (e) {
      e.preventDefault();
      runCalc();
    });
    var resetBtn = $('calcResetBtn');
    if (resetBtn) resetBtn.addEventListener('click', resetCalcForm);
  }

  function injectHtml() {
    if (!$('loginPin') && $('cabinetLogin')) {
      $('btnLogin').insertAdjacentHTML(
        'beforebegin',
        '<label class="label" for="loginPin" data-i18n="login_pin_lbl"></label>' +
          '<input type="text" id="loginPin" class="input" maxlength="14" inputmode="numeric" data-i18n-placeholder="login_pin_ph" />' +
          '<p class="section__desc login-pin-hint" data-i18n="login_pin_hint"></p>'
      );
    }

    var dash = $('cabinetDashboard');
    if (dash && !dash.querySelector('.cabinet-tabs')) {
      dash.innerHTML =
        '<div class="card cabinet-overview"><div class="cabinet__head">' +
        '<p><span data-i18n="cabinet_greet_start"></span> <strong id="cabinetUserName"></strong><span data-i18n="cabinet_greet_end"></span></p>' +
        '<button type="button" class="btn btn--outline btn--sm cabinet-logout-btn" id="btnLogout" data-i18n-aria-label="btn_logout">' +
        '<i class="fa-solid fa-right-from-bracket" aria-hidden="true"></i> <span data-i18n="btn_logout">Выход из кабинета</span></button></div>' +
        '<div class="dash-widgets" id="cabinetWidgets"></div></div>' +
        '<nav class="cabinet-tabs" aria-label="Cabinet">' +
        '<button type="button" class="cabinet-tabs__btn cabinet-tabs__btn--active" data-ctab="profile" data-i18n="ctab_profile"></button>' +
        '<button type="button" class="cabinet-tabs__btn" data-ctab="notifications" data-i18n="ctab_notifications"></button>' +
        '<button type="button" class="cabinet-tabs__btn" data-ctab="documents" data-i18n="ctab_documents"></button></nav>' +
        '<div class="card cabinet-panel cabinet-panel--active" data-ctab-panel="profile"><div id="cabinetProfile"></div></div>' +
        '<div class="card cabinet-panel" data-ctab-panel="notifications" hidden><div id="cabinetNotifications"></div></div>' +
        '<div class="card cabinet-panel" data-ctab-panel="documents" hidden><div id="cabinetDocuments"></div></div>';
      bindCabinetLogout();
    }

    injectCalculator();

    if (false) {
      var sec = document.createElement('section');
      sec.id = 'calculator';
      sec.className = 'section';
      sec.hidden = true;
      sec.innerHTML =
        '<div class="container"><h2><i class="fa-solid fa-calculator"></i> <span data-i18n="calc_title"></span></h2>' +
        '<p class="section__desc" data-i18n="calc_desc"></p>' +
        '<form id="calcForm" class="card card--narrow">' +
        '<label class="label" for="calcAge" data-i18n="calc_age"></label><input type="number" id="calcAge" class="input" value="58" min="50" max="70" />' +
        '<label class="label" for="calcExp" data-i18n="calc_exp"></label><input type="number" id="calcExp" class="input" value="25" min="5" max="45" />' +
        '<label class="label" for="calcSalary" data-i18n="calc_salary"></label><input type="number" id="calcSalary" class="input" value="35000" step="500" />' +
        '<button type="submit" class="btn btn--primary" data-i18n="calc_btn"></button></form>' +
        '<div id="calcResult" class="calc-result" hidden></div></div>';
      sec.innerHTML = sec.innerHTML.split('<div').join('<div').split('</div>').join('</div>').split('</div>').join('</div>');
      $('booking').parentNode.insertBefore(sec, $('booking'));
    }

    var chips = document.querySelector('.chat__chips');
    if (chips && !chips.querySelector('[data-i18n-q="chip_q4"]')) {
      chips.insertAdjacentHTML(
        'beforeend',
        '<button type="button" class="chip" data-i18n-q="chip_q4"></button>' +
          '<button type="button" class="chip" data-i18n-q="chip_q5"></button>'
      );
      if (api().bindChatChips) api().bindChatChips();
    }

    var panel = $('adminPanel');
    if (panel && !panel.querySelector('.admin-tabs')) {
      var table = $('adminTableWrap');
      panel.innerHTML =
        '<nav class="admin-tabs">' +
        '<button type="button" class="admin-tabs__btn admin-tabs__btn--active" data-atab="apps" data-i18n="admin_tab_apps"></button>' +
        '<button type="button" class="admin-tabs__btn" data-atab="queue" data-i18n="admin_tab_queue"></button>' +
        '<button type="button" class="admin-tabs__btn" data-atab="citizens" data-i18n="admin_tab_citizens"></button>' +
        '<button type="button" class="admin-tabs__btn" data-atab="reports" data-i18n="admin_tab_reports"></button></nav>' +
        '<div class="admin-view admin-view--active" data-atab-panel="apps">' +
        '<div class="admin-toolbar card"><label for="adminFilter" data-i18n="admin_filter_lbl"></label>' +
        '<select id="adminFilter" class="input input--inline"><option value="" data-i18n="admin_all_svc"></option>' +
        '<option value="pension" data-i18n="svc_pension"></option><option value="benefit" data-i18n="svc_benefit"></option>' +
        '<option value="certificate" data-i18n="svc_cert"></option><option value="consult" data-i18n="svc_consult"></option></select>' +
        '<button type="button" class="btn btn--outline" id="btnAdminRefresh" data-i18n="admin_refresh"></button></div>' +
        (table ? table.outerHTML : '<div id="adminTableWrap"></div>') + '</div>' +
        '<div class="admin-view" data-atab-panel="queue" hidden><div id="adminQueuePanel"></div></div>' +
        '<div class="admin-view" data-atab-panel="citizens" hidden><div id="adminCitizensPanel" class="card"></div></div>' +
        '<div class="admin-view" data-atab-panel="reports" hidden><div id="adminReportsPanel"></div></div>';
      panel.innerHTML = panel.innerHTML.split('<div').join('<div').split('</div>').join('</div>').split('</div>').join('</div>');
      panel.removeAttribute('data-admin-bound');
      if (api().fillBookingCatalogs) api().fillBookingCatalogs();
      if (api().bindAdminPanelEvents) api().bindAdminPanelEvents();
    }

    if ($('bookingSuccessModal') && !$('bookingModalSms')) {
      $('bookingModalStaff').insertAdjacentHTML('afterend',
        '<div id="bookingModalSms" class="modal__sms" hidden>' +
        '<p id="bookingModalSmsLabel" class="modal__sms-label"><i class="fa-solid fa-comment-sms" aria-hidden="true"></i> <span></span></p>' +
        '<div id="bookingModalSmsBubble" class="modal__sms-bubble" role="status"></div></div>');
    }
    if ($('bookingSuccessModal') && !$('bookingModalQr')) {
      var smsBox = $('bookingModalSms');
      var anchor = smsBox || $('bookingModalStaff');
      if (anchor) {
        anchor.insertAdjacentHTML('afterend',
          '<div id="bookingModalQr" class="modal__qr" hidden><img id="bookingModalQrImg" alt="QR" width="140" height="140" />' +
          '<p class="modal__qr-hint" data-i18n="modal_qr_hint"></p><p id="bookingModalTicket" class="modal__ticket"></p></div>');
      }
    }
  }

  function bindCabinetLogout() {
    var logoutBtn = $('btnLogout');
    if (!logoutBtn || logoutBtn.getAttribute('data-portal-bound') === '1') return;
    logoutBtn.setAttribute('data-portal-bound', '1');
    logoutBtn.addEventListener('click', function () {
      setPin('');
      if (api().handleLogout) api().handleLogout();
      else if (api().clearSessionUser) {
        api().clearSessionUser();
        if (api().refreshCabinet) api().refreshCabinet();
      }
    });
  }

  function setCabinetTab(tab) {
    if (tab === 'savings') tab = 'profile';
    document.querySelectorAll('.cabinet-tabs__btn').forEach(function (b) {
      b.classList.toggle('cabinet-tabs__btn--active', b.getAttribute('data-ctab') === tab);
    });
    document.querySelectorAll('[data-ctab-panel]').forEach(function (p) {
      var on = p.getAttribute('data-ctab-panel') === tab;
      p.hidden = !on;
      p.classList.toggle('cabinet-panel--active', on);
    });
    if (tab === 'profile') renderProfile();
    if (tab === 'notifications') renderNotifications();
    if (tab === 'documents') renderDocuments();
  }

  function renderWidgets() {
    var box = $('cabinetWidgets');
    if (!box) return;
    var unread = NOTIFICATIONS.filter(function (n) { return !n.read; }).length;
    var docCount = isCabinetLoggedIn() ? loadDocuments().length : 0;
    box.innerHTML =
      '<article class="dash-widget"><i class="fa-solid fa-bell"></i><p>' + esc(te('widget_notify')) + '</p><strong>' + unread + '</strong></article>' +
      '<article class="dash-widget"><i class="fa-solid fa-folder-open"></i><p>' + esc(te('widget_documents')) + '</p><strong>' + (hasDemo() ? docCount : '—') + '</strong></article>';
  }

  function renderProfile() {
    var box = $('cabinetProfile');
    if (!box) return;
    if (!isCabinetLoggedIn()) {
      box.innerHTML = '<p class="section__desc">' + esc(te('savings_need_pin')) + '</p>';
      return;
    }
    var user = api().getSessionUser() || {};
    var profile = getUserProfile() || { phone: '', name: user.name || '', pin: '', email: '' };
    box.innerHTML =
      '<h3 class="card__title"><i class="fa-solid fa-id-card" aria-hidden="true"></i> ' + esc(te('profile_title')) + '</h3>' +
      '<p class="section__desc">' + esc(te('profile_desc')) + '</p>' +
      '<form id="profileForm" class="profile-form" novalidate>' +
      '<div class="profile-form__grid">' +
      '<div><label class="label" for="profileName">' + esc(te('profile_lbl_name')) + '</label>' +
      '<input type="text" id="profileName" class="input" value="' + esc(profile.name || '') + '" autocomplete="name" /></div>' +
      '<div><label class="label" for="profilePhone">' + esc(te('profile_lbl_phone')) + '</label>' +
      '<input type="tel" id="profilePhone" class="input" value="' + esc(formatPhoneLocal(profile.phone || '')) + '" /></div>' +
      '<div><label class="label" for="profilePin">' + esc(te('profile_lbl_pin')) + '</label>' +
      '<input type="text" id="profilePin" class="input" maxlength="14" inputmode="numeric" value="' + esc(profile.pin || '') + '" /></div>' +
      '<div><label class="label" for="profileEmail">' + esc(te('profile_lbl_email')) + '</label>' +
      '<input type="email" id="profileEmail" class="input" value="' + esc(profile.email || '') + '" autocomplete="email" /></div></div>' +
      '<button type="submit" class="btn btn--primary btn--sm">' + esc(te('profile_btn_save')) + '</button></form>';
    var form = $('profileForm');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        saveUserProfile({
          phone: $('profilePhone') && $('profilePhone').value,
          name: $('profileName') && $('profileName').value,
          pin: $('profilePin') && $('profilePin').value,
          email: $('profileEmail') && $('profileEmail').value,
        });
        if (api().toast) api().toast(te('profile_saved'), 'ok');
        if (api().refreshCabinet) api().refreshCabinet();
        renderWidgets();
      });
    }
  }

  function renderDocuments() {
    var box = $('cabinetDocuments');
    if (!box) return;
    if (!isCabinetLoggedIn()) {
      box.innerHTML = '<p class="section__desc">' + esc(te('savings_need_pin')) + '</p>';
      return;
    }
    var docs = loadDocuments();
    var listHtml = docs.length
      ? docs
          .map(function (d) {
            return (
              '<li class="doc-item" data-doc-id="' +
              esc(d.id) +
              '"><div class="doc-item__info"><i class="fa-solid fa-file-lines" aria-hidden="true"></i><div><strong>' +
              esc(d.name) +
              '</strong><p class="doc-item__meta">' +
              esc(d.date) +
              ' · ' +
              esc(d.sizeLabel) +
              '</p></div></div><button type="button" class="btn btn--outline btn--sm" data-doc-del="' +
              esc(d.id) +
              '">' +
              esc(te('doc_btn_delete')) +
              '</button></li>'
            );
          })
          .join('')
      : '<li class="doc-item doc-item--empty">' + esc(te('documents_empty')) + '</li>';
    box.innerHTML =
      '<h3 class="card__title"><i class="fa-solid fa-cloud-arrow-up" aria-hidden="true"></i> ' + esc(te('documents_title')) + '</h3>' +
      '<p class="section__desc">' + esc(te('documents_desc')) + '</p>' +
      '<div class="doc-upload">' +
      '<input type="file" id="docFileInput" class="doc-upload__input" accept=".pdf,.jpg,.jpeg,.png" multiple hidden />' +
      '<button type="button" class="btn btn--primary btn--sm" id="docUploadBtn"><i class="fa-solid fa-upload" aria-hidden="true"></i> ' +
      esc(te('documents_upload')) +
      '</button></div>' +
      '<ul class="doc-list">' +
      listHtml +
      '</ul>';
    var uploadBtn = $('docUploadBtn');
    var fileInput = $('docFileInput');
    if (uploadBtn && fileInput) {
      uploadBtn.addEventListener('click', function () {
        fileInput.click();
      });
      fileInput.addEventListener('change', function () {
        var files = fileInput.files;
        if (!files || !files.length) return;
        var next = docs.slice();
        for (var i = 0; i < files.length; i++) {
          var f = files[i];
          next.unshift({
            id: 'doc-' + Date.now() + '-' + i,
            name: f.name,
            size: f.size,
            sizeLabel: f.size < 1024 * 1024 ? Math.round(f.size / 1024) + ' KB' : (f.size / (1024 * 1024)).toFixed(1) + ' MB',
            date: new Date().toISOString().slice(0, 10),
            type: f.type,
          });
        }
        saveDocuments(next.slice(0, 20));
        fileInput.value = '';
        if (api().toast) api().toast(te('documents_uploaded'), 'ok');
        renderDocuments();
        renderWidgets();
      });
    }
    box.querySelectorAll('[data-doc-del]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-doc-del');
        var rec = docs.find(function (d) { return d.id === id; });
        if (!rec) return;
        if (!confirm(teFmt('doc_confirm_delete', { name: rec.name }))) return;
        saveDocuments(docs.filter(function (d) { return d.id !== id; }));
        renderDocuments();
        renderWidgets();
      });
    });
  }

  function renderSavings() {
    var box = $('cabinetSavings');
    if (!box) return;
    if (!hasDemo()) {
      box.innerHTML = '<p class="section__desc">' + esc(te('savings_need_pin')) + '</p>';
      return;
    }
    var rows = CONTRIBUTIONS.map(function (c) {
      return '<tr><td>' + esc(c.date) + '</td><td>' + esc(c.employer) + '</td><td>' + money(c.amount) + '</td></tr>';
    }).join('');
    box.innerHTML =
      '<div class="savings-hero"><p>' + esc(te('savings_balance')) + '</p><p class="savings-hero__sum">' + money(PENSION_BALANCE) + '</p><p>' + esc(te('savings_updated')) + '</p></div>' +
      '<table class="data-table"><thead><tr><th>' + te('th_contrib_date') + '</th><th>' + te('th_contrib_emp') + '</th><th>' + te('th_contrib_sum') + '</th></tr></thead><tbody>' + rows + '</tbody></table>';
  }

  function renderNotifications() {
    var box = $('cabinetNotifications');
    if (!box) return;
    var list = NOTIFICATIONS.map(function (n, i) {
      var badge =
        n.channel === 'sms'
          ? '<span class="notify-item__badge notify-item__badge--sms">SMS</span>'
          : n.channel === 'email'
            ? '<span class="notify-item__badge notify-item__badge--email">Email</span>'
            : '';
      return (
        '<div class="notify-item' +
        (n.read ? '' : ' notify-item--unread') +
        '" data-ni="' +
        i +
        '"><div class="notify-item__head"><strong>' +
        esc(n.title) +
        '</strong>' +
        badge +
        '</div><p>' +
        esc(n.msg) +
        '</p></div>'
      );
    }).join('');
    list = list.split('<div').join('<div').split('</div>').join('</div>').split('</div>').join('</div>');
    box.innerHTML =
      '<div class="notify-settings"><label><input type="checkbox" checked /> ' + esc(te('notify_sms')) + '</label>' +
      '<label><input type="checkbox" checked /> ' + esc(te('notify_email')) + '</label></div><div class="notify-list">' + list + '</div>';
    box.querySelectorAll('.notify-item').forEach(function (el) {
      el.addEventListener('click', function () {
        var i = +el.getAttribute('data-ni');
        if (!isNaN(i)) { NOTIFICATIONS[i].read = true; renderNotifications(); renderWidgets(); }
      });
    });
  }

  function renderAdminQueue() {
    var box = $('adminQueuePanel');
    if (!box) return;
    var list = adminQueue.map(function (q) {
      return '<li class="admin-queue-item' + (q.ticket === adminCurrent ? ' admin-queue-item--active' : '') + '"><b>' + esc(q.ticket) + '</b> ' + esc(q.name) + ' ' + esc(q.time) +
        ' <span class="status-badge status-badge--' + (q.status === 'done' ? 'done' : 'processing') + '">' + esc(q.status === 'done' ? te('admin_served') : te('admin_waiting')) + '</span></li>';
    }).join('');
    box.innerHTML =
      '<div class="admin-queue-call card"><p>' + esc(te('admin_now_calling')) + '</p><p class="admin-queue-call__num">' + esc(adminCurrent) + '</p>' +
      '<button type="button" class="btn btn--primary" id="btnAdminCallNext">' + esc(te('admin_call_next')) + '</button></div>' +
      '<div class="card"><h3>' + esc(te('admin_queue_today')) + '</h3><ul class="admin-queue-list">' + list + '</ul></div>';
    var btn = $('btnAdminCallNext');
    if (btn) btn.onclick = function () {
      var i = adminQueue.findIndex(function (q) { return q.ticket === adminCurrent; });
      if (i >= 0 && i < adminQueue.length - 1) {
        adminQueue[i].status = 'done';
        adminCurrent = adminQueue[i + 1].ticket;
        renderAdminQueue();
      }
    };
  }

  function renderAdminCitizens() {
    var box = $('adminCitizensPanel');
    if (!box) return;
    var apps = api().loadApplications ? api().loadApplications() : [];
    var seen = {};
    box.innerHTML = apps.filter(function (a) {
      if (seen[a.name]) return false;
      seen[a.name] = true;
      return true;
    }).map(function (a) {
      return '<div class="citizen-card"><strong>' + esc(a.name) + '</strong><p>' + esc(a.id) + '</p></div>';
    }).join('') || '<p class="section__desc">—</p>';
  }

  function getOfficeRegionKey(officeId) {
    var cat = typeof SocFondBookingCatalog !== 'undefined' ? SocFondBookingCatalog : null;
    if (!cat || !officeId) return 'region_unknown';
    var id = officeId;
    if (cat.OFFICE_LEGACY && cat.OFFICE_LEGACY[officeId]) id = cat.OFFICE_LEGACY[officeId];
    for (var i = 0; i < cat.BOOKING_OFFICE_REGIONS.length; i++) {
      var reg = cat.BOOKING_OFFICE_REGIONS[i];
      if (reg.offices.indexOf(id) >= 0) return reg.regionKey;
    }
    return 'region_unknown';
  }

  function appGenderLocal(app) {
    if (api().appGender) return api().appGender(app);
    return 'u';
  }

  function serviceLabelLocal(key) {
    if (api().serviceLabel) return api().serviceLabel(key);
    return key;
  }

  function filterAppsByPeriod(apps, period) {
    var now = new Date();
    return apps.filter(function (a) {
      if (period === 'all') return true;
      var raw = a.createdAt || a.date;
      if (!raw) return period === 'year';
      var d = new Date(raw);
      if (isNaN(d.getTime())) return true;
      if (period === 'month') {
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
      }
      if (period === 'year') return d.getFullYear() === 2026 || d.getFullYear() === now.getFullYear();
      return true;
    });
  }

  function buildAdminReportStats(apps) {
    var stats = {
      total: 0,
      byStatus: { accepted: 0, processing: 0, done: 0 },
      gender: { m: 0, f: 0, u: 0 },
      genderDone: { m: 0, f: 0, u: 0 },
      byRegion: {},
      byService: {},
      byMonth: {},
      online: 0,
      walkIn: 0,
      actions: { pension: 0, benefit: 0, certificate: 0, consult: 0, other: 0 },
    };
    apps.forEach(function (a) {
      stats.total++;
      var st = a.status || 'accepted';
      if (stats.byStatus[st] !== undefined) stats.byStatus[st]++;
      else stats.byStatus.accepted++;
      var g = appGenderLocal(a);
      stats.gender[g] = (stats.gender[g] || 0) + 1;
      if (st === 'done') stats.genderDone[g] = (stats.genderDone[g] || 0) + 1;
      if (a.email && String(a.email).trim()) stats.online++;
      else stats.walkIn++;
      var rk = getOfficeRegionKey(a.office);
      if (!stats.byRegion[rk]) stats.byRegion[rk] = { total: 0, m: 0, f: 0, done: 0 };
      stats.byRegion[rk].total++;
      if (g === 'm' || g === 'f') stats.byRegion[rk][g]++;
      if (st === 'done') stats.byRegion[rk].done++;
      var sk = a.service || 'other';
      if (!stats.byService[sk]) stats.byService[sk] = { total: 0, done: 0 };
      stats.byService[sk].total++;
      if (st === 'done') stats.byService[sk].done++;
      if (/^pension/.test(sk) || sk === 'pension') stats.actions.pension++;
      else if (/^benefit/.test(sk) || sk === 'benefit') stats.actions.benefit++;
      else if (/^cert/.test(sk) || sk === 'certificate') stats.actions.certificate++;
      else if (sk === 'consult') stats.actions.consult++;
      else stats.actions.other++;
      var mk = 'unknown';
      if (a.createdAt) {
        var cd = new Date(a.createdAt);
        if (!isNaN(cd.getTime())) mk = cd.getFullYear() + '-' + String(cd.getMonth() + 1).padStart(2, '0');
      } else if (a.date) mk = String(a.date).slice(0, 7);
      stats.byMonth[mk] = (stats.byMonth[mk] || 0) + 1;
    });
    return stats;
  }

  function reportPct(part, whole) {
    if (!whole) return 0;
    return Math.round((part / whole) * 100);
  }

  function renderReportKpi(val, label, mod) {
    return (
      '<div class="report-stat card' +
      (mod ? ' report-stat--' + mod : '') +
      '"><strong class="report-stat__val">' +
      esc(String(val)) +
      '</strong><p>' +
      esc(label) +
      '</p></div>'
    );
  }

  function renderReportBarRow(label, count, max, mod) {
    var w = max ? Math.max(4, Math.round((count / max) * 100)) : 0;
    return (
      '<div class="admin-report-bar' +
      (mod ? ' admin-report-bar--' + mod : '') +
      '"><span class="admin-report-bar__lbl">' +
      esc(label) +
      '</span><span class="admin-report-bar__track"><span style="width:' +
      w +
      '%"></span></span><span class="admin-report-bar__num">' +
      esc(String(count)) +
      '</span></div>'
    );
  }

  function renderReportGenderBlock(stats, title) {
    var maxG = Math.max(stats.gender.m, stats.gender.f, stats.gender.u, 1);
    var html =
      '<div class="card admin-report-block"><h3>' +
      esc(title) +
      '</h3>' +
      renderReportBarRow(te('admin_reports_male'), stats.gender.m, maxG, 'male') +
      renderReportBarRow(te('admin_reports_female'), stats.gender.f, maxG, 'female');
    if (stats.gender.u) html += renderReportBarRow(te('admin_reports_gender_unknown'), stats.gender.u, maxG, 'unknown');
    html +=
      '<p class="admin-report-foot">' +
      esc(te('admin_reports_male_done')) +
      ': <b>' +
      stats.genderDone.m +
      '</b> · ' +
      esc(te('admin_reports_female_done')) +
      ': <b>' +
      stats.genderDone.f +
      '</b> (' +
      teFmt('admin_reports_pct', { n: reportPct(stats.genderDone.m + stats.genderDone.f, stats.total) }) +
      ')</p></div>';
    return html;
  }

  function renderReportActionsTable(stats) {
    var rows = [
      { key: 'pension', label: te('admin_reports_act_pension') },
      { key: 'benefit', label: te('admin_reports_act_benefit') },
      { key: 'certificate', label: te('admin_reports_act_certificate') },
      { key: 'consult', label: te('admin_reports_act_consult') },
      { key: 'other', label: te('admin_reports_act_other') },
    ];
    var max = 1;
    rows.forEach(function (r) {
      if (stats.actions[r.key] > max) max = stats.actions[r.key];
    });
    var body = rows
      .map(function (r) {
        return renderReportBarRow(r.label, stats.actions[r.key], max);
      })
      .join('');
    body +=
      renderReportBarRow(te('admin_reports_act_booking'), stats.total, stats.total) +
      renderReportBarRow(te('admin_reports_accepted'), stats.byStatus.accepted, stats.total) +
      renderReportBarRow(te('admin_reports_processing'), stats.byStatus.processing, stats.total) +
      renderReportBarRow(te('admin_reports_done'), stats.byStatus.done, stats.total);
    return '<div class="card admin-report-block"><h3>' + esc(te('admin_reports_actions_title')) + '</h3>' + body + '</div>';
  }

  function renderReportRegionTable(byRegion) {
    var keys = Object.keys(byRegion).sort(function (a, b) {
      return (byRegion[b].total || 0) - (byRegion[a].total || 0);
    });
    if (!keys.length) return '';
    var rows = keys
      .map(function (rk) {
        var r = byRegion[rk];
        var name = te(rk) !== rk ? te(rk) : rk;
        return '<tr><td>' + esc(name) + '</td><td>' + r.total + '</td><td>' + (r.m || 0) + '</td><td>' + (r.f || 0) + '</td><td>' + (r.done || 0) + '</td></tr>';
      })
      .join('');
    return (
      '<div class="card admin-report-block"><h3>' +
      esc(te('admin_reports_region_title')) +
      '</h3><div class="table-wrap"><table class="admin-report-table"><thead><tr><th>' +
      esc(te('admin_reports_col_region')) +
      '</th><th>' +
      esc(te('admin_reports_col_total')) +
      '</th><th>' +
      esc(te('admin_reports_col_m')) +
      '</th><th>' +
      esc(te('admin_reports_col_f')) +
      '</th><th>' +
      esc(te('admin_reports_col_done')) +
      '</th></tr></thead><tbody>' +
      rows +
      '</tbody></table></div></div>'
    );
  }

  function renderReportServiceTable(byService) {
    var keys = Object.keys(byService).sort(function (a, b) {
      return (byService[b].total || 0) - (byService[a].total || 0);
    });
    if (!keys.length) return '';
    var rows = keys
      .map(function (sk) {
        var s = byService[sk];
        return '<tr><td>' + esc(serviceLabelLocal(sk)) + '</td><td>' + s.total + '</td><td>' + (s.done || 0) + '</td></tr>';
      })
      .join('');
    return (
      '<div class="card admin-report-block"><h3>' +
      esc(te('admin_reports_service_title')) +
      '</h3><div class="table-wrap"><table class="admin-report-table"><thead><tr><th>' +
      esc(te('admin_reports_col_action')) +
      '</th><th>' +
      esc(te('admin_reports_col_count')) +
      '</th><th>' +
      esc(te('admin_reports_col_done')) +
      '</th></tr></thead><tbody>' +
      rows +
      '</tbody></table></div></div>'
    );
  }

  function renderReportMonthChart(byMonth) {
    var keys = Object.keys(byMonth)
      .filter(function (k) {
        return k !== 'unknown';
      })
      .sort();
    if (!keys.length) return '';
    var vals = keys.map(function (k) {
      return byMonth[k];
    });
    var max = Math.max.apply(null, vals.concat([1]));
    var monthNames = { '01': 'Янв', '02': 'Фев', '03': 'Мар', '04': 'Апр', '05': 'Май', '06': 'Июн', '07': 'Июл', '08': 'Авг', '09': 'Сен', '10': 'Окт', '11': 'Ноя', '12': 'Дек' };
    var bars = keys
      .map(function (k) {
        var v = byMonth[k];
        var parts = k.split('-');
        var lbl = parts[1] ? monthNames[parts[1]] || parts[1] : k;
        return '<div class="chart-bar"><div style="height:' + Math.round((v / max) * 100) + '%"></div><span>' + esc(lbl) + '</span><em>' + v + '</em></div>';
      })
      .join('');
    return '<div class="card admin-report-block"><h3>' + esc(te('admin_reports_chart_title')) + '</h3><div class="chart-bars chart-bars--report">' + bars + '</div></div>';
  }

  function mergeStatsForDisplay(real, useDemo) {
    if (!useDemo) return real;
    var demo = DEMO_BRANCH_REPORT;
    return {
      total: real.total + demo.total,
      byStatus: {
        accepted: real.byStatus.accepted + demo.byStatus.accepted,
        processing: real.byStatus.processing + demo.byStatus.processing,
        done: real.byStatus.done + demo.byStatus.done,
      },
      gender: { m: real.gender.m + demo.gender.m, f: real.gender.f + demo.gender.f, u: real.gender.u + demo.gender.u },
      genderDone: { m: real.genderDone.m + demo.genderDone.m, f: real.genderDone.f + demo.genderDone.f, u: real.genderDone.u + demo.genderDone.u },
      online: real.online + demo.online,
      walkIn: real.walkIn + demo.walkIn,
      byRegion: (function () {
        var out = {};
        Object.keys(demo.byRegion).forEach(function (k) {
          out[k] = Object.assign({}, demo.byRegion[k]);
        });
        Object.keys(real.byRegion).forEach(function (k) {
          if (!out[k]) out[k] = { total: 0, m: 0, f: 0, done: 0 };
          out[k].total += real.byRegion[k].total;
          out[k].m += real.byRegion[k].m || 0;
          out[k].f += real.byRegion[k].f || 0;
          out[k].done += real.byRegion[k].done || 0;
        });
        return out;
      })(),
      byService: real.byService,
      byMonth: (function () {
        var out = Object.assign({}, demo.byMonth);
        Object.keys(real.byMonth).forEach(function (k) {
          out[k] = (out[k] || 0) + real.byMonth[k];
        });
        return out;
      })(),
      actions: {
        pension: real.actions.pension + demo.actions.pension,
        benefit: real.actions.benefit + demo.actions.benefit,
        certificate: real.actions.certificate + demo.actions.certificate,
        consult: real.actions.consult + demo.actions.consult,
        other: real.actions.other + demo.actions.other,
      },
    };
  }

  var adminReportPdfBusy = false;

  function getAdminReportPeriodLabel() {
    if (adminReportPeriod === 'month') return te('admin_reports_period_month');
    if (adminReportPeriod === 'year') return te('admin_reports_period_year');
    return te('admin_reports_period_all');
  }

  function getAdminReportData() {
    var allApps = api().loadApplications ? api().loadApplications() : [];
    var filtered = filterAppsByPeriod(allApps, adminReportPeriod);
    var realStats = buildAdminReportStats(filtered);
    var useDemo = realStats.total < 8;
    var stats = useDemo ? mergeStatsForDisplay(realStats, true) : realStats;
    return {
      stats: stats,
      realStats: realStats,
      useDemo: useDemo,
      periodLabel: getAdminReportPeriodLabel(),
      generatedAt: new Date(),
    };
  }

  function getPdfMake() {
    if (typeof pdfMake !== 'undefined') return pdfMake;
    if (typeof window.pdfMake !== 'undefined') return window.pdfMake;
    return null;
  }

  function pdfRow() {
    var cells = [];
    for (var i = 0; i < arguments.length; i++) cells.push(String(arguments[i]));
    return cells;
  }

  function pdfHdrRow() {
    var cells = [];
    for (var i = 0; i < arguments.length; i++) {
      cells.push({ text: String(arguments[i]), color: '#ffffff', bold: true, fontSize: 8 });
    }
    return cells;
  }

  function pdfTableBlock(title, headerRow, bodyRows, widths) {
    var body = [headerRow].concat(bodyRows);
    return [
      { text: title, style: 'section' },
      {
        table: { headerRows: 1, widths: widths, body: body },
        layout: {
          fillColor: function (ri) {
            return ri === 0 ? '#0f172a' : ri % 2 === 0 ? '#f1f5f9' : null;
          },
          hLineColor: '#cbd5e1',
          vLineColor: '#cbd5e1',
          paddingLeft: function () { return 6; },
          paddingRight: function () { return 6; },
          paddingTop: function () { return 4; },
          paddingBottom: function () { return 4; },
        },
        margin: [0, 0, 0, 8],
      },
    ];
  }

  function buildReportPdfDocDefinition(payload) {
    var stats = payload.stats;
    var meta = payload;
    var dateStr = meta.generatedAt.toLocaleString('ru-RU', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });

    var content = [
      { text: te('admin_reports_pdf_doc_title'), style: 'header' },
      {
        text:
          te('admin_reports_pdf_generated') +
          ': ' +
          dateStr +
          '   |   ' +
          te('admin_reports_pdf_period') +
          ': ' +
          meta.periodLabel,
        style: 'meta',
      },
    ];

    if (meta.realStats.total === 0) {
      content.push({ text: te('admin_reports_demo_note'), style: 'note' });
    } else if (meta.useDemo) {
      content.push({
        text: te('admin_reports_your_data') + ': ' + meta.realStats.total + '. ' + te('admin_reports_demo_note'),
        style: 'note',
      });
    }

    var kpiBody = [
      pdfRow(te('admin_reports_total'), stats.total),
      pdfRow(te('admin_reports_done'), stats.byStatus.done),
      pdfRow(te('admin_reports_processing'), stats.byStatus.processing),
      pdfRow(te('admin_reports_accepted'), stats.byStatus.accepted),
      pdfRow(te('admin_reports_male'), stats.gender.m),
      pdfRow(te('admin_reports_female'), stats.gender.f),
      pdfRow(te('admin_reports_male_done'), stats.genderDone.m),
      pdfRow(te('admin_reports_female_done'), stats.genderDone.f),
      pdfRow(te('admin_reports_online'), stats.online),
      pdfRow(te('admin_reports_office'), stats.walkIn),
    ];
    content = content.concat(
      pdfTableBlock(
        te('admin_reports_pdf_section_kpi'),
        pdfHdrRow(te('admin_reports_col_action'), te('admin_reports_col_count')),
        kpiBody,
        ['*', 60]
      )
    );

    var genderBody = [
      pdfRow(te('admin_reports_male'), stats.gender.m),
      pdfRow(te('admin_reports_female'), stats.gender.f),
    ];
    if (stats.gender.u) genderBody.push(pdfRow(te('admin_reports_gender_unknown'), stats.gender.u));
    content = content.concat(
      pdfTableBlock(
        te('admin_reports_pdf_section_gender'),
        pdfHdrRow(te('admin_reports_col_action'), te('admin_reports_col_count')),
        genderBody,
        ['*', 60]
      )
    );

    var actionBody = [
      pdfRow(te('admin_reports_act_pension'), stats.actions.pension),
      pdfRow(te('admin_reports_act_benefit'), stats.actions.benefit),
      pdfRow(te('admin_reports_act_certificate'), stats.actions.certificate),
      pdfRow(te('admin_reports_act_consult'), stats.actions.consult),
      pdfRow(te('admin_reports_act_other'), stats.actions.other),
      pdfRow(te('admin_reports_act_booking'), stats.total),
      pdfRow(te('admin_reports_accepted'), stats.byStatus.accepted),
      pdfRow(te('admin_reports_processing'), stats.byStatus.processing),
      pdfRow(te('admin_reports_done'), stats.byStatus.done),
    ];
    content = content.concat(
      pdfTableBlock(
        te('admin_reports_pdf_section_actions'),
        pdfHdrRow(te('admin_reports_col_action'), te('admin_reports_col_count')),
        actionBody,
        ['*', 60]
      )
    );

    var regionKeys = Object.keys(stats.byRegion).sort(function (a, b) {
      return (stats.byRegion[b].total || 0) - (stats.byRegion[a].total || 0);
    });
    var regionBody = regionKeys.map(function (rk) {
      var r = stats.byRegion[rk];
      var name = te(rk) !== rk ? te(rk) : rk;
      return pdfRow(name, r.total, r.m || 0, r.f || 0, r.done || 0);
    });
    if (!regionBody.length) regionBody.push(pdfRow('—', '—', '—', '—', '—'));
    content = content.concat(
      pdfTableBlock(
        te('admin_reports_region_title'),
        pdfHdrRow(
          te('admin_reports_col_region'),
          te('admin_reports_col_total'),
          te('admin_reports_col_m'),
          te('admin_reports_col_f'),
          te('admin_reports_col_done')
        ),
        regionBody,
        ['*', 40, 28, 28, 28, 40]
      )
    );

    var serviceKeys = Object.keys(stats.byService).sort(function (a, b) {
      return (stats.byService[b].total || 0) - (stats.byService[a].total || 0);
    });
    var serviceBody = serviceKeys.map(function (sk) {
      var s = stats.byService[sk];
      return pdfRow(serviceLabelLocal(sk), s.total, s.done || 0);
    });
    if (!serviceBody.length) serviceBody.push(pdfRow('—', '—', '—'));
    content = content.concat(
      pdfTableBlock(
        te('admin_reports_service_title'),
        pdfHdrRow(te('admin_reports_col_action'), te('admin_reports_col_count'), te('admin_reports_col_done')),
        serviceBody,
        ['*', 45, 45]
      )
    );

    var monthNames = {
      '01': 'Янв', '02': 'Фев', '03': 'Мар', '04': 'Апр', '05': 'Май', '06': 'Июн',
      '07': 'Июл', '08': 'Авг', '09': 'Сен', '10': 'Окт', '11': 'Ноя', '12': 'Дек',
    };
    var monthBody = Object.keys(stats.byMonth)
      .filter(function (k) { return k !== 'unknown'; })
      .sort()
      .map(function (k) {
        var parts = k.split('-');
        var lbl = parts[1] ? monthNames[parts[1]] || parts[1] : k;
        if (parts[0]) lbl = parts[0] + ' ' + lbl;
        return pdfRow(lbl, stats.byMonth[k]);
      });
    if (!monthBody.length) monthBody.push(pdfRow('—', '—'));
    content = content.concat(
      pdfTableBlock(
        te('admin_reports_chart_title'),
        pdfHdrRow(te('admin_reports_chart_title'), te('admin_reports_col_count')),
        monthBody,
        ['*', 60]
      )
    );

    content.push({ text: te('admin_reports_pdf_footer'), style: 'footer' });

    return {
      pageSize: 'A4',
      pageMargins: [36, 40, 36, 40],
      content: content,
      defaultStyle: { font: 'Roboto', fontSize: 9, color: '#0f172a' },
      styles: {
        header: { fontSize: 15, bold: true, margin: [0, 0, 0, 6] },
        meta: { fontSize: 8, color: '#64748b', margin: [0, 0, 0, 6] },
        note: { fontSize: 8, color: '#64748b', italics: true, margin: [0, 0, 0, 8] },
        section: { fontSize: 10, bold: true, color: '#0d9488', margin: [0, 8, 0, 4] },
        footer: { fontSize: 7, color: '#94a3b8', margin: [0, 10, 0, 0] },
      },
    };
  }

  function loadPdfMakeLibs(done) {
    if (getPdfMake()) {
      done(true);
      return;
    }
    var urls = [
      'https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.2.10/pdfmake.min.js',
      'https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.2.10/vfs_fonts.js',
    ];
    var i = 0;
    function next() {
      if (i >= urls.length) {
        done(!!getPdfMake());
        return;
      }
      var s = document.createElement('script');
      s.src = urls[i];
      s.onload = function () {
        i++;
        next();
      };
      s.onerror = function () {
        done(false);
      };
      document.head.appendChild(s);
    }
    next();
  }

  function runPdfDownload() {
    var pm = getPdfMake();
    var btn = $('btnAdminReportPdf');
    var payload = getAdminReportData();
    var stamp = payload.generatedAt;
    var fname =
      'socfond-otchet-' +
      stamp.getFullYear() +
      '-' +
      String(stamp.getMonth() + 1).padStart(2, '0') +
      '-' +
      String(stamp.getDate()).padStart(2, '0') +
      '.pdf';
    try {
      pm.createPdf(buildReportPdfDocDefinition(payload)).download(fname, function () {
        adminReportPdfBusy = false;
        if (btn) btn.disabled = false;
        if (api().toast) api().toast(te('admin_reports_pdf_ok'), 'ok');
      });
    } catch (err) {
      adminReportPdfBusy = false;
      if (btn) btn.disabled = false;
      if (api().toast) api().toast(te('admin_reports_pdf_error'), 'err');
      if (typeof console !== 'undefined' && console.error) console.error('PDF error:', err);
    }
  }

  function downloadAdminReportPdf() {
    if (adminReportPdfBusy) return;
    adminReportPdfBusy = true;
    var btn = $('btnAdminReportPdf');
    if (btn) btn.disabled = true;
    if (api().toast) api().toast(te('admin_reports_pdf_generating'), 'info');

    function finish(ok) {
      if (!ok || !getPdfMake()) {
        adminReportPdfBusy = false;
        if (btn) btn.disabled = false;
        if (api().toast) api().toast(te('admin_reports_pdf_error'), 'err');
        return;
      }
      runPdfDownload();
    }

    if (getPdfMake()) finish(true);
    else loadPdfMakeLibs(finish);
  }

  function renderAdminReports() {
    var box = $('adminReportsPanel');
    if (!box) return;
    var payload = getAdminReportData();
    var stats = payload.stats;
    var realStats = payload.realStats;
    var useDemo = payload.useDemo;
    var periodSelect =
      '<label class="admin-report-period"><span>' +
      esc(te('admin_reports_period')) +
      '</span> <select id="adminReportPeriod" class="input input--inline">' +
      '<option value="all"' +
      (adminReportPeriod === 'all' ? ' selected' : '') +
      '>' +
      esc(te('admin_reports_period_all')) +
      '</option><option value="month"' +
      (adminReportPeriod === 'month' ? ' selected' : '') +
      '>' +
      esc(te('admin_reports_period_month')) +
      '</option><option value="year"' +
      (adminReportPeriod === 'year' ? ' selected' : '') +
      '>' +
      esc(te('admin_reports_period_year')) +
      '</option></select></label>' +
      '<button type="button" class="btn btn--primary btn--sm" id="btnAdminReportPdf">' +
      '<i class="fa-solid fa-file-pdf" aria-hidden="true"></i> ' +
      esc(te('admin_reports_download_pdf')) +
      '</button>';
    var note = '';
    if (realStats.total === 0) {
      note = '<p class="admin-report-note">' + esc(te('admin_reports_demo_note')) + '</p>';
    } else if (useDemo) {
      note =
        '<p class="admin-report-note">' +
        esc(te('admin_reports_your_data')) +
        ': <b>' +
        realStats.total +
        '</b>. ' +
        esc(te('admin_reports_demo_note')) +
        '</p>';
    }
    var kpis =
      '<div class="report-stats report-stats--wide">' +
      renderReportKpi(stats.total, te('admin_reports_total')) +
      renderReportKpi(stats.byStatus.done, te('admin_reports_done'), 'ok') +
      renderReportKpi(stats.byStatus.processing, te('admin_reports_processing'), 'warn') +
      renderReportKpi(stats.gender.m, te('admin_reports_male'), 'male') +
      renderReportKpi(stats.gender.f, te('admin_reports_female'), 'female') +
      renderReportKpi(stats.online, te('admin_reports_online')) +
      renderReportKpi(stats.walkIn, te('admin_reports_office')) +
      '</div>';
    var grid =
      '<div class="admin-report-grid">' +
      renderReportGenderBlock(stats, te('admin_reports_gender_title')) +
      renderReportActionsTable(stats) +
      '</div>';
    box.innerHTML =
      '<div class="admin-report-head card"><h3>' +
      esc(te('admin_reports_title')) +
      '</h3><p class="section__desc">' +
      esc(te('admin_reports_desc')) +
      '</p>' +
      '<div class="admin-report-toolbar">' +
      periodSelect +
      '</div>' +
      note +
      '</div>' +
      kpis +
      grid +
      renderReportRegionTable(stats.byRegion) +
      renderReportServiceTable(stats.byService) +
      renderReportMonthChart(stats.byMonth);
    var sel = $('adminReportPeriod');
    if (sel) {
      sel.onchange = function () {
        adminReportPeriod = sel.value;
        renderAdminReports();
      };
    }
    var pdfBtn = $('btnAdminReportPdf');
    if (pdfBtn) pdfBtn.onclick = downloadAdminReportPdf;
  }

  function setAdminTab(tab) {
    document.querySelectorAll('.admin-tabs__btn').forEach(function (b) {
      b.classList.toggle('admin-tabs__btn--active', b.getAttribute('data-atab') === tab);
    });
    document.querySelectorAll('[data-atab-panel]').forEach(function (p) {
      p.hidden = p.getAttribute('data-atab-panel') !== tab;
    });
    if (tab === 'apps' && api().renderAdminTable) api().renderAdminTable();
    if (tab === 'queue') renderAdminQueue();
    if (tab === 'citizens') renderAdminCitizens();
    if (tab === 'reports') renderAdminReports();
  }

  function showQr(id) {
    var box = $('bookingModalQr');
    var img = $('bookingModalQrImg');
    var ticket = $('bookingModalTicket');
    if (!box || !img) return;
    var tnum = 'A-' + String(id || '').replace(/\D/g, '').slice(-3).padStart(3, '0');
    img.src = 'https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=' + encodeURIComponent(id || tnum);
    if (ticket) ticket.textContent = te('modal_ticket') + ' ' + tnum;
    box.hidden = false;
  }

  function portalRefresh() {
    if (!isCabinetLoggedIn()) return;
    renderWidgets();
    renderProfile();
    renderNotifications();
    renderDocuments();
  }

  window.portalEnhancedAiReply = function (text) {
    var l = (text || '').toLowerCase();
    if (/накопл|жыйноо|saving/i.test(l)) {
      if (!hasDemo()) return te('savings_need_pin') + (api().showSection ? '\n→ ' + te('nav_savings') : '');
      return (
        te('widget_savings') +
        ': ' +
        money(PENSION_BALANCE) +
        '.\n' +
        te('savings_updated') +
        '.\n→ ' +
        te('nav_savings') +
        ' — ' +
        te('sav_lead')
      );
    }
    if (/стаж|experience/i.test(l)) {
      return (
        te('calc_how_1') +
        (api().showSection ? '\n→ ' + te('nav_calculator') : '')
      );
    }
    if (/калькулятор|calculator/i.test(l)) {
      return (
        te('calc_how_1') +
        '\n' +
        te('calc_how_2') +
        '\n' +
        te('calc_how_3') +
        (api().showSection ? '\n→ ' + te('nav_calculator') : '')
      );
    }
    return null;
  };

  function init() {
    mergeI18n();
    injectHtml();
    mergeI18n();
    if (api().applyI18n) api().applyI18n();
    else applyExtraI18n();

    document.querySelectorAll('.cabinet-tabs__btn').forEach(function (b) {
      b.addEventListener('click', function () { setCabinetTab(b.getAttribute('data-ctab')); });
    });
    document.querySelectorAll('[data-cabinet-tab]').forEach(function (el) {
      el.addEventListener('click', function () {
        setTimeout(function () { setCabinetTab(el.getAttribute('data-cabinet-tab')); }, 150);
      });
    });

    var loginBtn = $('btnLogin');
    if (loginBtn) {
      loginBtn.addEventListener(
        'click',
        function () {
          var pin = ($('loginPin') && $('loginPin').value || '').replace(/\D/g, '');
          if (pin === DEMO_PIN || !pin) {
            setPin(DEMO_PIN);
          } else {
            setPin('');
          }
        },
        true
      );
    }

    document.querySelectorAll('.admin-tabs__btn').forEach(function (b) {
      b.addEventListener('click', function () { setAdminTab(b.getAttribute('data-atab')); });
    });

    initCalcBindings();

    var a = api();
    if (a.showSection) {
      var orig = a.showSection;
      window.socfondApi.showSection = function (id) {
        orig(id);
        if (id === 'cabinet') { portalRefresh(); setCabinetTab('profile'); }
        if (id === 'calculator') {
          applyExtraI18n();
          loadCalcForm();
        }
        if (id === 'savings') applyExtraI18n();
        if (id === 'admin' && a.isAdmin && a.isAdmin()) setAdminTab('apps');
      };
    }
    if (a.refreshCabinet) {
      var origR = a.refreshCabinet;
      window.socfondApi.refreshCabinet = function () { origR(); portalRefresh(); };
    }
    window.socfondApi.renderAdminReports = renderAdminReports;
    window.socfondApi.downloadAdminReportPdf = downloadAdminReportPdf;
    window.socfondApi.getSavingsData = function () {
      return { balance: PENSION_BALANCE, contributions: CONTRIBUTIONS };
    };
    window.socfondApi.hasDemoPin = hasDemo;
    window.socfondApi.portalRefresh = portalRefresh;
    window.socfondApi.getEmploymentTotal = getTotalExperienceYears;
    window.socfondApi.getUserProfile = getUserProfile;
    window.socfondApi.onBookingSms = function (app, smsText) {
      NOTIFICATIONS.unshift({
        title: te('notify_app_created_title'),
        msg: smsText,
        channel: 'sms',
        date: new Date().toISOString().slice(0, 10),
        read: false,
      });
      portalRefresh();
    };
    if (a.renderAdminTable) {
      var origAdminTable = a.renderAdminTable;
      window.socfondApi.renderAdminTable = function () {
        origAdminTable();
        var reportsPanel = document.querySelector('[data-atab-panel="reports"]');
        if (reportsPanel && !reportsPanel.hidden) renderAdminReports();
      };
    }

    var modal = $('bookingSuccessModal');
    if (modal) {
      new MutationObserver(function () {
        if (!modal.hidden && $('bookingModalText')) {
          var m = $('bookingModalText').textContent.match(/SF-\d{4}-\d{4}/i);
          if (m) showQr(m[0]);
        }
      }).observe(modal, { attributes: true, attributeFilter: ['hidden'] });
    }

    document.querySelectorAll('.lang-switch__btn').forEach(function (b) {
      b.addEventListener('click', function () {
        setTimeout(function () {
          mergeI18n();
          applyExtraI18n();
          var reportsPanel = document.querySelector('[data-atab-panel="reports"]');
          if (reportsPanel && !reportsPanel.hidden) renderAdminReports();
        }, 60);
      });
    });

    if (api().bindChatChips) api().bindChatChips();

    if (isCabinetLoggedIn() && api().refreshCabinet) {
      api().refreshCabinet();
    }
  }

  function start() {
    if (window.socfondApi) { init(); applyExtraI18n(); }
    else setTimeout(start, 50);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
