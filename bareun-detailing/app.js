/* =========================================================
   바른청년 출장세차 픽업세차 디테일링 — app.js
   ========================================================= */
(function () {
  'use strict';

  /* ---------------------------------------------------------
     [1] 연락처 설정 — phone 한 곳만 바꾸면
         사이트의 모든 전화 버튼/표기가 한 번에 바뀝니다.
         예) phone: "010-1234-5678"
     --------------------------------------------------------- */
  var CONTACT = {
    phone: '010-2465-4333',
    email: 'bareun.detailing@gmail.com',
    emptyLabel: '상담 번호 오픈 준비 중'
  };

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Toast ---------------- */
  var toastEl = $('#toast');
  var toastTimer;
  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-show'); }, 3600);
  }

  /* ---------------- Phone state ---------------- */
  function formatPhone(raw) {
    var d = String(raw).replace(/[^0-9]/g, '');
    if (d.length === 11) return d.slice(0, 3) + '-' + d.slice(3, 7) + '-' + d.slice(7);
    if (d.length === 10) return d.slice(0, 3) + '-' + d.slice(3, 6) + '-' + d.slice(6);
    return String(raw).trim();
  }

  function applyPhone() {
    var phone = formatPhone(CONTACT.phone || '');
    var live = phone.length > 0;

    $$('[data-phone-display]').forEach(function (el) {
      if (live) {
        el.textContent = phone;
      } else {
        el.textContent = el.getAttribute('data-phone-short') || CONTACT.emptyLabel;
      }
    });

    $$('[data-phone-action]').forEach(function (el) {
      if (live) {
        el.setAttribute('href', 'tel:' + phone.replace(/[^0-9+]/g, ''));
        el.setAttribute('aria-disabled', 'false');
        el.removeAttribute('title');
        el.classList.add('is-live');
      } else {
        el.setAttribute('href', '#');
        el.setAttribute('aria-disabled', 'true');
        el.setAttribute('title', '전화 · 문자 상담');
        el.classList.remove('is-live');
      }
    });
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-phone-action]');
    if (!el) return;
    if (el.getAttribute('aria-disabled') === 'true') {
      e.preventDefault();
      toast('전화 연결이 어려우면 이메일(' + CONTACT.email + ')로 문의해 주세요.');
    }
  });

  applyPhone();

  /* ---------------- Header ---------------- */
  var header = $('#siteHeader');
  var progress = $('#scrollProgress');

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 8);
    if (progress) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var pct = h > 0 ? Math.min(100, Math.max(0, (y / h) * 100)) : 0;
      progress.style.width = pct.toFixed(2) + '%';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- Reveal on scroll ---------------- */
  var io = null;
  if ('IntersectionObserver' in window && !reduceMotion) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
  }

  function observeReveals(root) {
    $$('[data-reveal]', root || document).forEach(function (el) {
      if (el.classList.contains('is-in')) return;
      if (io) io.observe(el);
      else el.classList.add('is-in');
    });
  }
  observeReveals(document);
  if (!io) $$('[data-reveal]').forEach(function (el) { el.classList.add('is-in'); });

  /* ---------------- Nav active state ---------------- */
  var navLinks = $$('.nav a[href^="#"]');
  var navSections = navLinks.map(function (a) { return $(a.getAttribute('href')); }).filter(Boolean);
  if ('IntersectionObserver' in window && navSections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navSections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------------- Tabs ---------------- */
  var tabs = $$('[role="tab"]');
  var panels = $$('[role="tabpanel"]');

  function activateTab(tab) {
    tabs.forEach(function (t) {
      var selected = t === tab;
      t.setAttribute('aria-selected', selected ? 'true' : 'false');
      t.setAttribute('tabindex', selected ? '0' : '-1');
    });
    panels.forEach(function (p) {
      var show = p.id === tab.getAttribute('aria-controls');
      p.hidden = !show;
      p.classList.remove('is-entering');
      if (show) {
        void p.offsetWidth;
        p.classList.add('is-entering');
        observeReveals(p);
      }
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () { activateTab(tab); });
    tab.addEventListener('keydown', function (e) {
      var i = tabs.indexOf(tab);
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') next = tabs[0];
      if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); next.focus(); activateTab(next); }
    });
  });

  function openTabByName(name) {
    var tab = $('#tab-' + name);
    if (tab) activateTab(tab);
  }

  /* ---------------- Calculator ---------------- */
  var form = $('#calcForm');
  var BASE = { sedan: 55000, suv: 70000, xl: 100000 };
  var PICKUP = { sedan: 150000, suv: 200000, xl: 250000 };
  var PREMIUM_ADD = 30000;

  var SERVICE_LABEL = {
    basic: '출장세차 베이직',
    premium: '출장세차 프리미엄',
    pickup: '픽업 디테일링세차'
  };
  var VEHICLE_LABEL = {
    sedan: '승용차 (소형/중형/대형)',
    suv: 'SUV (소형/중형/대형)',
    xl: '특대형 SUV (카니발·X7 등)'
  };

  var sumBase = $('#sumBase');
  var rowPremium = $('#rowPremium');
  var rowOptions = $('#rowOptions');
  var sumOptions = $('#sumOptions');
  var optionCount = $('#optionCount');
  var sumTotal = $('#sumTotal');
  var optionsField = $('#optionsField');
  var optionsNote = $('#optionsNote');
  var calcMail = $('#calcMail');
  var copyQuote = $('#copyQuote');
  var calcBox = $('#calculator');

  var shownTotal = 0;
  var totalRAF = null;

  function money(n) { return n.toLocaleString('ko-KR'); }

  function readState() {
    var service = form.querySelector('input[name="service"]:checked').value;
    var vehicle = form.querySelector('input[name="vehicle"]:checked').value;
    var optionInputs = $$('input[name="option"]', form);
    var options = service === 'pickup' ? [] : optionInputs.filter(function (i) { return i.checked; });
    var optionSum = options.reduce(function (acc, i) { return acc + Number(i.value); }, 0);
    var base = service === 'pickup' ? PICKUP[vehicle] : BASE[vehicle];
    var premiumAdd = service === 'premium' ? PREMIUM_ADD : 0;
    return {
      service: service,
      vehicle: vehicle,
      optionInputs: optionInputs,
      options: options,
      optionSum: optionSum,
      base: base,
      premiumAdd: premiumAdd,
      total: base + premiumAdd + optionSum
    };
  }

  function animateTotal(target) {
    if (totalRAF) cancelAnimationFrame(totalRAF);
    var from = shownTotal;
    if (reduceMotion || from === target) {
      shownTotal = target;
      sumTotal.textContent = money(target);
      return;
    }
    var start = performance.now();
    var dur = 420;
    function step(now) {
      var t = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(1 - t, 3);
      var value = Math.round(from + (target - from) * eased);
      sumTotal.textContent = money(value);
      if (t < 1) {
        totalRAF = requestAnimationFrame(step);
      } else {
        shownTotal = target;
      }
    }
    totalRAF = requestAnimationFrame(step);
  }

  function quoteText(s) {
    var optLabels = s.options.map(function (i) { return i.getAttribute('data-option-label'); });
    var lines = [
      '[바른청년 출장세차] 예상 견적',
      '· 세차 종류: ' + SERVICE_LABEL[s.service],
      '· 차종: ' + VEHICLE_LABEL[s.vehicle],
      '· 추가 옵션: ' + (optLabels.length ? optLabels.join(', ') : '없음'),
      '· 예상 금액: ' + money(s.total) + '원 (1회 기준)',
      '',
      '※ 실제 금액은 차종·오염도 확인 후 가격표 안에서 확정됩니다.',
      '문의: ' + CONTACT.email
    ];
    return lines.join('\n');
  }

  function mailtoHref(s) {
    var optLabels = s.options.map(function (i) { return i.getAttribute('data-option-label'); });
    var subject = '[바른청년] 예약 문의 — ' + SERVICE_LABEL[s.service] + ' / ' + s.vehicle.toUpperCase();
    var body = [
      '바른청년 출장세차 픽업세차 디테일링 예약 문의',
      '',
      '· 세차 종류: ' + SERVICE_LABEL[s.service],
      '· 차종: ' + VEHICLE_LABEL[s.vehicle],
      '· 추가 옵션: ' + (optLabels.length ? optLabels.join(', ') : '없음'),
      '· 예상 금액: ' + money(s.total) + '원 (1회 기준)',
      '',
      '방문 또는 픽업 희망 지역:',
      '희망 날짜 / 시간:',
      '차량 모델:',
      '오염 상태 메모:'
    ].join('\n');
    return 'mailto:' + CONTACT.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  function updateCalc() {
    var s = readState();

    sumBase.textContent = money(s.base) + '원';
    rowPremium.hidden = s.service !== 'premium';
    rowOptions.hidden = s.optionSum <= 0;
    sumOptions.textContent = '+' + money(s.optionSum) + '원';
    optionCount.textContent = s.options.length ? '(' + s.options.length + ')' : '';

    var pickup = s.service === 'pickup';
    optionsField.classList.toggle('is-off', pickup);
    optionsNote.hidden = !pickup;
    s.optionInputs.forEach(function (i) { i.disabled = pickup; });

    animateTotal(s.total);
    calcMail.setAttribute('href', mailtoHref(s));
    return s;
  }

  if (form) {
    form.addEventListener('change', updateCalc);
    updateCalc();

    /* 서비스 카드·비교 섹션의 "이 구성으로 견적" → 계산기 프리셋 */
    $$('[data-preset]').forEach(function (link) {
      link.addEventListener('click', function () {
        var preset = link.getAttribute('data-preset');
        var radio = form.querySelector('input[name="service"][value="' + preset + '"]');
        if (radio) {
          radio.checked = true;
          updateCalc();
          openTabByName(preset === 'pickup' ? 'pickup' : 'wash');
          if (calcBox && !reduceMotion) {
            calcBox.classList.remove('is-flash');
            void calcBox.offsetWidth;
            calcBox.classList.add('is-flash');
          }
        }
      });
    });

    copyQuote.addEventListener('click', function () {
      var text = quoteText(readState());
      var done = function () { toast('견적 내용을 복사했습니다. 이메일에 붙여 넣어 보내주세요.'); };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done).catch(fallback);
      } else {
        fallback();
      }
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); }
        catch (err) { toast('복사가 지원되지 않는 환경입니다. 금액을 직접 적어 보내주세요.'); }
        document.body.removeChild(ta);
      }
    });
  }

  /* ---------------- Price menu lightbox ---------------- */
  var dialog = $('#menuDialog');
  if (dialog && typeof dialog.showModal === 'function') {
    $$('[data-lightbox]').forEach(function (btn) {
      btn.addEventListener('click', function () { dialog.showModal(); });
    });
    $$('[data-lightbox-close]').forEach(function (btn) {
      btn.addEventListener('click', function () { dialog.close(); });
    });
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) dialog.close();
    });
  }

  /* ---------------- Site photos lightbox (실시공) ---------------- */
  var workDialog = $('#workDialog');
  if (workDialog && typeof workDialog.showModal === 'function') {
    var workImg = $('#workDialogImg');
    var workCap = $('#workDialogCap');
    $$('[data-work]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cap = btn.getAttribute('data-cap') || '';
        workImg.setAttribute('src', btn.getAttribute('data-work'));
        workImg.setAttribute('alt', cap);
        var w = btn.querySelector('img');
        if (w) {
          workImg.setAttribute('width', w.getAttribute('width') || '');
          workImg.setAttribute('height', w.getAttribute('height') || '');
        }
        if (workCap) workCap.textContent = cap;
        workDialog.showModal();
      });
    });
    $$('[data-work-close]').forEach(function (btn) {
      btn.addEventListener('click', function () { workDialog.close(); });
    });
    workDialog.addEventListener('click', function (e) {
      if (e.target === workDialog) workDialog.close();
    });
  }

  /* ---------------- Year ---------------- */
  var year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
