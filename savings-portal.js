/**
 * savings-portal.js — раздел «Пенсионные накопления»
 * Калькулятор, график (Chart.js), LocalStorage, PDF.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'socfond_savings_calc';
  var NOTIFY_KEY = 'socfond_savings_notify';

  /** Закон КР «О тарифах страховых взносов…», ст. 9 — в ГНПФ (накопительная часть ЛСС) */
  var GNPF_EMPLOYEE_RATE = 2;

  /** Пенсионный возраст: Закон «О государственном пенсионном социальном страховании», ст. 9 */
  var RETIRE_AGE = { m: 63, f: 58 };

  /** Минимальный страховой стаж с 01.01.2026 (демо-актуализация) */
  var MIN_INSURANCE_EXP_2026 = 6;

  /**
   * Среднемесячная ЗП по республике (демо, НСК КР) для минимальной базы взносов, ст. 13 Закона о тарифах.
   * Льготный тариф (ст. 2-2): не ниже 100% средней ЗП; общий (ст. 2): не ниже 60%.
   */
  var DEMO_AVG_WAGE = 23400;

  /** Ожидаемый период выплат накопительной части (мес., демо-актуарный коэффициент) */
  var PAYOUT_MONTHS = { m: 168, f: 192 };

  /** Индексация накоплений и инвестиционный доход ГНПФ (демо, ~ИПЦ/доходность) */
  var ANNUAL_INDEX_RATE = 0.04;

  var chartInstance = null;

  function $(id) {
    return document.getElementById(id);
  }

  function api() {
    return window.socfondApi || {};
  }

  function t(key, vars) {
    if (api().t) return api().t(key, vars);
    return key;
  }

  function toast(msg, type) {
    if (api().toast) api().toast(msg, type || 'ok');
  }

  function money(n) {
    var v = Math.round(Number(n) || 0);
    return v.toLocaleString('ru-RU') + ' сом';
  }

  function esc(s) {
    if (api().escapeHtml) return api().escapeHtml(s);
    var d = document.createElement('div');
    d.textContent = s;
    return d.innerHTML;
  }

  function getLang() {
    if (api().getLang) return api().getLang();
    return 'ru';
  }

  function hasDemoPin() {
    if (api().hasDemoPin) return api().hasDemoPin();
    try {
      if (sessionStorage.getItem('socfond_mvp_pin') === '12345678901234') return true;
      var raw = sessionStorage.getItem('socfond_mvp_user');
      if (raw) {
        var u = JSON.parse(raw);
        return !!(u && u.name);
      }
    } catch (e) {}
    return false;
  }

  function getSavingsData() {
    if (api().getSavingsData) return api().getSavingsData();
    return {
      balance: 487250,
      contributions: [
        { date: '2026-04-01', employer: 'ОсОО «ТехноКыргыз»', amount: 900 },
        { date: '2026-03-01', employer: 'ОсОО «ТехноКыргыз»', amount: 900 },
        { date: '2026-02-01', employer: 'ОсОО «ТехноКыргыз»', amount: 900 },
        { date: '2026-01-01', employer: 'ГУП Кыргызпочта', amount: 468 },
      ],
    };
  }

  function getTariff() {
    var el = $('savTariff');
    return el && el.value === 'standard' ? 'standard' : 'reduced';
  }

  function getGender() {
    var el = $('savGender');
    return el && el.value === 'f' ? 'f' : 'm';
  }

  function retireAge(gender) {
    return RETIRE_AGE[gender] || RETIRE_AGE.m;
  }

  /** Минимальная база для начисления взносов (ст. 13 Закона о тарифах) */
  function minContributionBase(tariff) {
    var pct = tariff === 'reduced' ? 1 : 0.6;
    return Math.round(DEMO_AVG_WAGE * pct);
  }

  function taxableSalary(salary, tariff) {
    return Math.max(Number(salary) || 0, minContributionBase(tariff));
  }

  /** Ежемесячное отчисление работника в ГНПФ — 2% (ст. 9) */
  function monthlyGnpfContribution(salary, tariff) {
    return Math.round(taxableSalary(salary, tariff) * GNPF_EMPLOYEE_RATE / 100);
  }

  /** Накопления с учётом ежемесячных 2% и годовой индексации (ст. 22 п. 5 — демо) */
  function projectGnpfBalance(monthlyContrib, months, startBalance) {
    var balance = Number(startBalance) || 0;
    var r = ANNUAL_INDEX_RATE / 12;
    for (var m = 0; m < months; m++) {
      balance = balance * (1 + r) + monthlyContrib;
    }
    return Math.round(balance);
  }

  function estimateCurrentSavings(salary, experience, tariff) {
    var monthly = monthlyGnpfContribution(salary, tariff);
    var months = Math.round(Math.max(0, Number(experience) || 0) * 12);
    return projectGnpfBalance(monthly, months, 0);
  }

  function syncAutoFields(opts) {
    opts = opts || {};
    var salary = parseFloat($('savSalary') && $('savSalary').value) || 0;
    var exp = parseFloat($('savExp') && $('savExp').value) || 0;
    var tariff = getTariff();
    var currentEl = $('savCurrent');
    if (!opts.keepCurrent && currentEl) {
      if (opts.useCabinet && hasDemoPin()) {
        currentEl.value = getSavingsData().balance;
      } else if (salary > 0) {
        currentEl.value = estimateCurrentSavings(salary, exp, tariff);
      }
    }
    var hint = $('savMonthlyHint');
    if (hint) {
      if (salary < 5000) {
        hint.textContent = '';
      } else {
        var base = taxableSalary(salary, tariff);
        var contrib = monthlyGnpfContribution(salary, tariff);
        hint.textContent = t('sav_monthly_hint', {
          amount: money(contrib),
          base: money(base),
        });
      }
    }
  }

  function readForm() {
    syncAutoFields({ keepCurrent: true });
    var tariff = getTariff();
    var gender = getGender();
    var salary = parseFloat($('savSalary') && $('savSalary').value) || 0;
    return {
      salary: salary,
      experience: parseFloat($('savExp') && $('savExp').value) || 0,
      tariff: tariff,
      gender: gender,
      age: parseInt($('savAge') && $('savAge').value, 10) || 40,
      current: parseFloat($('savCurrent') && $('savCurrent').value) || 0,
      retireAge: retireAge(gender),
      contributionBase: taxableSalary(salary, tariff),
      monthlyGnpf: monthlyGnpfContribution(salary, tariff),
    };
  }

  function saveForm(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {}
  }

  function loadForm() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var d = JSON.parse(raw);
      if ($('savSalary') && d.salary) $('savSalary').value = d.salary;
      if ($('savExp') && d.experience != null) $('savExp').value = d.experience;
      if ($('savTariff') && d.tariff) $('savTariff').value = d.tariff;
      if ($('savGender') && d.gender) $('savGender').value = d.gender;
      if ($('savAge') && d.age) $('savAge').value = d.age;
      if ($('savCurrent') && d.current != null) $('savCurrent').value = d.current;
    } catch (e2) {}
  }

  function projectBalance(input, years) {
    var months = Math.max(0, Math.round(years * 12));
    var monthlyContrib = input.monthlyGnpf;
    var balance = projectGnpfBalance(monthlyContrib, months, input.current);
    return { balance: balance, monthlyContrib: monthlyContrib };
  }

  function computeSavings(input) {
    var yearsLeft = Math.max(0, input.retireAge - input.age);
    var atRetire = projectBalance(input, yearsLeft);
    var payoutMonths = PAYOUT_MONTHS[input.gender] || PAYOUT_MONTHS.m;
    var monthlyPension = Math.round(atRetire.balance / payoutMonths);
    var forecast5 = projectBalance(input, 5);
    var forecast10 = projectBalance(input, 10);
    var forecast15 = projectBalance(input, 15);
    var labels = [];
    var data = [];
    var step = Math.max(1, Math.ceil(yearsLeft / 12));
    for (var y = 0; y <= yearsLeft; y += step) {
      labels.push(String(input.age + y));
      data.push(projectBalance(input, y).balance);
    }
    if (labels[labels.length - 1] !== String(input.age + yearsLeft)) {
      labels.push(String(input.age + yearsLeft));
      data.push(atRetire.balance);
    }
    var progress =
      atRetire.balance > 0 ? Math.min(100, Math.round((input.current / atRetire.balance) * 100)) : 0;
    var hasMinExp = input.experience >= MIN_INSURANCE_EXP_2026;
    return {
      monthlyContrib: atRetire.monthlyContrib,
      totalAtRetire: atRetire.balance,
      monthlyPension: monthlyPension,
      payoutMonths: payoutMonths,
      yearsLeft: yearsLeft,
      progress: progress,
      hasMinExp: hasMinExp,
      forecast: [
        { years: 5, amount: forecast5.balance },
        { years: 10, amount: forecast10.balance },
        { years: 15, amount: forecast15.balance },
      ],
      chartLabels: labels,
      chartData: data,
    };
  }

  function renderLegalBreakdown(input, result) {
    var box = $('savLegalBreakdown');
    if (!box) return;
    var rows = [
      [t('sav_bd_base'), money(input.contributionBase)],
      [t('sav_bd_gnpf'), money(input.monthlyGnpf) + ' (' + GNPF_EMPLOYEE_RATE + '%)'],
      [t('sav_bd_tariff'), t(input.tariff === 'reduced' ? 'sav_tariff_reduced' : 'sav_tariff_standard')],
      [t('sav_bd_retire'), String(input.retireAge) + ' ' + t('sav_years_short')],
      [t('sav_bd_payout'), String(result.payoutMonths) + ' ' + t('sav_months_short')],
      [t('sav_bd_accum_pension'), money(result.monthlyPension)],
    ];
    box.innerHTML =
      '<dl>' +
      rows
        .map(function (r) {
          return '<dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd>';
        })
        .join('') +
      '</dl>' +
      '<p class="sav-legal-breakdown__note">' +
      esc(t('sav_legal_note')) +
      '</p>' +
      (result.hasMinExp
        ? ''
        : '<p class="sav-legal-breakdown__warn">' +
          esc(t('sav_warn_min_exp', { min: String(MIN_INSURANCE_EXP_2026) })) +
          '</p>');
  }

  function animateCount(el, target, suffix) {
    if (!el) return;
    suffix = suffix || ' сом';
    var start = parseFloat(el.getAttribute('data-count')) || 0;
    var from = start;
    var to = Math.round(target);
    var dur = 900;
    var t0 = null;
    function frame(ts) {
      if (!t0) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur);
      var ease = 1 - Math.pow(1 - p, 3);
      var val = Math.round(from + (to - from) * ease);
      el.textContent = val.toLocaleString('ru-RU') + suffix;
      if (p < 1) requestAnimationFrame(frame);
      else el.setAttribute('data-count', String(to));
    }
    requestAnimationFrame(frame);
  }

  function renderStats(input, result) {
    animateCount($('savStatBalance'), input.current);
    animateCount($('savStatMonthly'), result.monthlyContrib);
    animateCount($('savStatTotal'), result.totalAtRetire);
    animateCount($('savStatPension'), result.monthlyPension);
    var pct = $('savProgressPct');
    var fill = $('savProgressFill');
    var bar = $('savProgressBar');
    if (pct) pct.textContent = result.progress + '%';
    if (fill) fill.style.width = result.progress + '%';
    if (bar) bar.setAttribute('aria-valuenow', String(result.progress));
  }

  function renderForecast(result) {
    var box = $('savForecast');
    if (!box) return;
    box.innerHTML = result.forecast
      .map(function (f) {
        return (
          '<div class="sav-forecast__item"><p>' +
          esc(t('sav_forecast_years', { n: String(f.years) })) +
          '</p><strong>' +
          esc(money(f.amount)) +
          '</strong></div>'
        );
      })
      .join('');
  }

  function renderChart(result) {
    var canvas = $('savChart');
    if (!canvas || typeof Chart === 'undefined') return;
    if (chartInstance) chartInstance.destroy();
    chartInstance = new Chart(canvas, {
      type: 'line',
      data: {
        labels: result.chartLabels,
        datasets: [
          {
            label: t('sav_chart_label'),
            data: result.chartData,
            borderColor: '#1d4ed8',
            backgroundColor: 'rgba(29, 78, 216, 0.12)',
            fill: true,
            tension: 0.35,
            pointRadius: 3,
            pointHoverRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: function (ctx) {
                return money(ctx.parsed.y);
              },
            },
          },
        },
        scales: {
          x: {
            title: { display: true, text: t('sav_chart_age') },
            grid: { display: false },
          },
          y: {
            ticks: {
              callback: function (v) {
                return (v / 1000).toFixed(0) + 'k';
              },
            },
          },
        },
      },
    });
  }

  function runCalculation(silent) {
    syncAutoFields();
    var input = readForm();
    if (input.salary < 5000) {
      if (!silent) toast(t('sav_err_salary'), 'err');
      return;
    }
    saveForm(input);
    var result = computeSavings(input);
    renderStats(input, result);
    renderLegalBreakdown(input, result);
    renderForecast(result);
    renderChart(result);
    if (!silent) {
      pushNotify(t('sav_notify_calc'), 'calc');
      toast(t('sav_toast_calc'), 'ok');
    }
  }

  function fillFromCabinet() {
    if (!hasDemoPin()) {
      toast(t('savings_need_pin'), 'info');
      if (api().showSection) api().showSection('cabinet');
      return;
    }
    var data = getSavingsData();
    var exp = 0;
    if (api().getEmploymentTotal) exp = api().getEmploymentTotal();
    else exp = 11.2;
    if ($('savExp')) $('savExp').value = exp.toFixed(1);
    if ($('savSalary')) $('savSalary').value = 45000;
    syncAutoFields({ useCabinet: true });
    toast(t('sav_toast_filled'), 'ok');
    runCalculation();
  }

  function renderAccount() {
    var body = $('savAccountBody');
    var wrap = $('savPaymentsWrap');
    var tbody = $('savPaymentsBody');
    if (!body) return;
    if (!hasDemoPin()) {
      body.innerHTML =
        '<div class="sav-account-guest"><p>' +
        esc(t('sav_guest_text')) +
        '</p><button type="button" class="btn btn--primary btn--sm" data-nav="cabinet">' +
        esc(t('btn_enter')) +
        '</button></div>';
      if (wrap) wrap.hidden = true;
      return;
    }
    var data = getSavingsData();
    body.innerHTML =
      '<div class="sav-account-profile">' +
      '<div><p style="margin:0;opacity:.9;font-size:.85rem">' +
      esc(t('savings_balance')) +
      '</p><p class="sav-account-profile__sum">' +
      esc(money(data.balance)) +
      '</p><p style="margin:0;opacity:.85;font-size:.78rem">' +
      esc(t('savings_updated')) +
      '</p></div></div>';
    if (wrap) wrap.hidden = false;
    if (tbody) {
      tbody.innerHTML = data.contributions
        .map(function (c) {
          return (
            '<tr><td>' +
            esc(c.date) +
            '</td><td>' +
            esc(c.employer) +
            '</td><td>' +
            esc(money(c.amount)) +
            '</td><td>' +
            esc(t('sav_type_contrib')) +
            '</td></tr>'
          );
        })
        .join('');
    }
  }

  function loadNotify() {
    try {
      var raw = localStorage.getItem(NOTIFY_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveNotify(list) {
    try {
      localStorage.setItem(NOTIFY_KEY, JSON.stringify(list.slice(0, 8)));
    } catch (e2) {}
  }

  function pushNotify(text, type) {
    var list = loadNotify();
    list.unshift({ text: text, type: type || 'info', date: new Date().toISOString(), unread: true });
    saveNotify(list);
    renderNotify();
  }

  function renderNotify() {
    var box = $('savNotifyList');
    if (!box) return;
    var list = loadNotify();
    if (!list.length) {
      box.innerHTML = '<li class="sav-notify-item">' + esc(t('sav_notify_empty')) + '</li>';
      return;
    }
    box.innerHTML = list
      .map(function (n) {
        var d = new Date(n.date);
        var ds = isNaN(d.getTime()) ? '' : d.toLocaleDateString(getLang() === 'ky' ? 'ky-KG' : 'ru-RU');
        return (
          '<li class="sav-notify-item' +
          (n.unread ? ' sav-notify-item--new' : '') +
          '"><time>' +
          esc(ds) +
          '</time>' +
          esc(n.text) +
          '</li>'
        );
      })
      .join('');
  }

  function downloadPdf() {
    if (typeof pdfMake === 'undefined') {
      toast(t('sav_pdf_err'), 'err');
      return;
    }
    if (!hasDemoPin()) {
      toast(t('savings_need_pin'), 'info');
      return;
    }
    var input = readForm();
    var result = computeSavings(input);
    var data = getSavingsData();
    var rows = data.contributions.map(function (c) {
      return [c.date, c.employer, money(c.amount)];
    });
    var doc = {
      content: [
        { text: t('sav_pdf_title'), style: 'header', margin: [0, 0, 0, 8] },
        { text: t('sav_pdf_sub'), style: 'sub', margin: [0, 0, 0, 16] },
        { text: t('savings_balance') + ': ' + money(data.balance), bold: true, margin: [0, 0, 0, 12] },
        { text: t('sav_result_title'), style: 'h3', margin: [0, 8, 0, 6] },
        {
          ul: [
            t('sav_lbl_salary') + ': ' + money(input.salary),
            t('sav_bd_base') + ': ' + money(input.contributionBase),
            t('sav_bd_gnpf') + ': ' + money(input.monthlyGnpf) + ' (' + GNPF_EMPLOYEE_RATE + '%)',
            t('sav_bd_tariff') + ': ' + t(input.tariff === 'reduced' ? 'sav_tariff_reduced' : 'sav_tariff_standard'),
            t('sav_bd_retire') + ': ' + input.retireAge + ' ' + t('sav_years_short'),
            t('sav_stat_total') + ': ' + money(result.totalAtRetire),
            t('sav_bd_accum_pension') + ': ' + money(result.monthlyPension),
          ],
        },
        { text: t('sav_legal_note'), style: 'note', margin: [0, 8, 0, 0] },
        { text: t('sav_payments_title'), style: 'h3', margin: [0, 16, 0, 6] },
        {
          table: {
            headerRows: 1,
            widths: ['auto', '*', 'auto'],
            body: [[t('th_contrib_date'), t('th_contrib_emp'), t('th_contrib_sum')]].concat(rows),
          },
          layout: 'lightHorizontalLines',
          fontSize: 9,
        },
        { text: t('sav_pdf_note'), style: 'note', margin: [0, 16, 0, 0] },
      ],
      styles: {
        header: { fontSize: 16, bold: true, color: '#1d4ed8' },
        sub: { fontSize: 10, color: '#64748b' },
        h3: { fontSize: 11, bold: true },
        note: { fontSize: 8, color: '#94a3b8', italics: true },
      },
      defaultStyle: { font: 'Roboto' },
    };
    pdfMake.createPdf(doc).download('socfond-savings-statement.pdf');
    pushNotify(t('sav_notify_pdf'), 'pdf');
    toast(t('sav_toast_pdf'), 'ok');
  }

  function bindEvents() {
    var form = $('savCalcForm');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        runCalculation();
      });
    }
    var fillBtn = $('savFillCabinet');
    if (fillBtn) fillBtn.addEventListener('click', fillFromCabinet);
    var calcBtn = $('savBtnCalc');
    if (calcBtn) {
      calcBtn.addEventListener('click', function () {
        var formEl = $('savCalcForm');
        if (formEl) formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        runCalculation();
      });
    }
    var pdfBtn = $('savBtnPdf');
    if (pdfBtn) pdfBtn.addEventListener('click', downloadPdf);
    var statusBtn = $('savBtnStatus');
    if (statusBtn) {
      statusBtn.addEventListener('click', function () {
        if (api().showSection) api().showSection('status');
        toast(t('sav_toast_status'), 'info');
      });
    }
    ['savSalary', 'savExp', 'savAge'].forEach(function (id) {
      var el = $(id);
      if (!el) return;
      el.addEventListener('input', function () {
        syncAutoFields();
        runCalculation(true);
      });
    });
    ['savTariff', 'savGender'].forEach(function (id) {
      var el = $(id);
      if (!el) return;
      el.addEventListener('change', function () {
        syncAutoFields();
        runCalculation(true);
      });
    });
  }

  function onSectionShow() {
    loadForm();
    syncAutoFields(hasDemoPin() ? { useCabinet: true } : {});
    renderAccount();
    renderNotify();
    runCalculation(true);
  }

  function hookShowSection() {
    var a = api();
    if (!a.showSection || a._savingsHooked) return;
    a._savingsHooked = true;
    var orig = a.showSection;
    window.socfondApi.showSection = function (id) {
      orig(id);
      if (id === 'savings') onSectionShow();
    };
  }

  function onLogout() {
    syncAutoFields();
    renderAccount();
    runCalculation(true);
  }

  function init() {
    if (!$('savings')) return;
    document.addEventListener('socfond-logout', onLogout);
    bindEvents();
    hookShowSection();
    loadForm();
    syncAutoFields();
    renderAccount();
    renderNotify();
    runCalculation(true);
  }

  function start() {
    if (window.socfondApi) {
      init();
    } else {
      setTimeout(start, 50);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
