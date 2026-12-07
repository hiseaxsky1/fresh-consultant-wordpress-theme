/**
 * Fresh Consultant Theme Interactivity
 * - Mobile navigation drawer & Header search toggle
 * - Live AJAX filtering, search & server-side pagination
 * - Accordion modules & smooth anchor tabs with scroll-spy
 * - Multi-step wizard (Langkah 1 - 3) with field validation & confirmation card
 * - Toast notifications (Success / Error)
 */
(function () {
  'use strict';

  function showToast(message, type) {
    var container = document.getElementById('fc-toast-container');
    if (!container) return;

    var toast = document.createElement('div');
    toast.className = 'fc-toast fc-toast--' + (type === 'error' ? 'error' : 'success');
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 200ms ease';
      setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 220);
    }, 4500);
  }

  // Mobile Menu Toggle
  var mobileBtn = document.getElementById('fc-mobile-menu-toggle');
  var mobileDrawer = document.getElementById('fc-mobile-drawer');
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', function () {
      var isHidden = mobileDrawer.hasAttribute('hidden');
      if (isHidden) {
        mobileDrawer.removeAttribute('hidden');
        mobileBtn.setAttribute('aria-expanded', 'true');
      } else {
        mobileDrawer.setAttribute('hidden', '');
        mobileBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Header Quick Search Toggle
  var headerSearchBtn = document.getElementById('fc-header-search-trigger');
  var headerSearchBar = document.getElementById('fc-header-search-bar');
  var headerSearchInput = document.getElementById('fc-header-search-input');
  if (headerSearchBtn && headerSearchBar) {
    headerSearchBtn.addEventListener('click', function () {
      var isHidden = headerSearchBar.hasAttribute('hidden');
      if (isHidden) {
        headerSearchBar.removeAttribute('hidden');
        if (headerSearchInput) headerSearchInput.focus();
      } else {
        headerSearchBar.setAttribute('hidden', '');
      }
    });
  }

  // Accordions (Detail Pelatihan)
  document.querySelectorAll('.fc-accordion-trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var parent = trigger.closest('.fc-accordion');
      if (!parent) return;
      var isOpen = parent.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });

  // Smooth Anchor Tabs & Scroll Spy
  var detailTabs = document.querySelectorAll('.fc-detail-tab');
  detailTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      detailTabs.forEach(function (t) { t.classList.remove('is-active'); });
      tab.classList.add('is-active');
    });
  });

  if (detailTabs.length && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.getAttribute('id');
          detailTabs.forEach(function (t) {
            t.classList.toggle('is-active', t.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });

    document.querySelectorAll('.fc-detail-block[id]').forEach(function (sec) {
      observer.observe(sec);
    });
  }

  // Validation Helper
  function validateContainer(container) {
    var isValid = true;
    var fields = container.querySelectorAll('input[required], select[required], textarea[required]');

    fields.forEach(function (field) {
      var wrapper = field.closest('.fc-field');
      var errorEl = wrapper ? wrapper.querySelector('.fc-field-error') : null;
      var val = field.value.trim();
      var errorMsg = '';

      if (!val) {
        errorMsg = 'Kolom ini wajib diisi.';
      } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        errorMsg = 'Masukkan alamat email yang valid.';
      } else if (field.type === 'tel' && !/^[0-9+\-\s]{8,18}$/.test(val)) {
        errorMsg = 'Masukkan nomor HP minimal 8 digit angka.';
      }

      if (wrapper) wrapper.classList.toggle('has-error', Boolean(errorMsg));
      if (errorEl) errorEl.textContent = errorMsg;
      if (errorMsg) isValid = false;
    });

    return isValid;
  }

  function applyServerErrors(formEl, errors) {
    if (!errors) return;
    Object.keys(errors).forEach(function (name) {
      var input = formEl.querySelector('[name="' + name + '"]');
      var wrapper = input ? input.closest('.fc-field') : null;
      var errorEl = wrapper ? wrapper.querySelector('.fc-field-error') : null;
      if (wrapper) wrapper.classList.add('has-error');
      if (errorEl) errorEl.textContent = errors[name];
    });
  }

  // AJAX Submit Registration Helper
  function submitRegistrationForm(formEl, onSuccess) {
    if (typeof fcThemeData === 'undefined') {
      showToast('Pendaftaran berhasil disimulasikan!', 'success');
      if (onSuccess) onSuccess();
      return;
    }

    var submitBtn = formEl.querySelector('button[type="submit"]');
    var originalLabel = submitBtn ? submitBtn.textContent : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Mengirim...';
    }

    var formData = new FormData(formEl);
    formData.append('action', 'fc_submit_pendaftaran');
    formData.append('nonce', fcThemeData.nonce);

    fetch(fcThemeData.ajaxUrl, {
      method: 'POST',
      body: formData,
    })
      .then(function (res) { return res.json(); })
      .then(function (json) {
        if (json.success) {
          showToast(json.data.message, 'success');
          if (onSuccess) onSuccess(json.data);
          formEl.reset();
        } else {
          if (json.data && json.data.errors) applyServerErrors(formEl, json.data.errors);
          showToast((json.data && json.data.message) || 'Gagal mengirim pendaftaran.', 'error');
        }
      })
      .catch(function () {
        showToast('Terjadi gangguan jaringan. Silakan coba lagi.', 'error');
      })
      .finally(function () {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        }
      });
  }

  // Sidebar Quick Registration Form (Design 1.2)
  var quickForm = document.getElementById('fc-quick-register-form');
  if (quickForm) {
    quickForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateContainer(quickForm)) {
        showToast('Mohon lengkapi seluruh kolom bertanda bintang (*).', 'error');
        return;
      }
      submitRegistrationForm(quickForm);
    });
  }

  // 3-Step Registration Wizard (Design 1.3)
  var wizardForm = document.getElementById('fc-wizard-form');
  var wizardSuccess = document.getElementById('fc-wizard-success');
  var wizardSuccessText = document.getElementById('fc-wizard-success-text');
  var wizardResetBtn = document.getElementById('fc-wizard-reset-btn');

  if (wizardForm) {
    var stepNames = {
      1: 'Kebutuhan Pelatihan',
      2: 'Data Penanggung Jawab',
      3: 'Jadwal & Konfirmasi',
    };

    function goToStep(stepNum) {
      wizardForm.querySelectorAll('.fc-wizard-step').forEach(function (stepEl) {
        var current = Number(stepEl.getAttribute('data-step')) === stepNum;
        stepEl.classList.toggle('is-active', current);
        if (current) {
          stepEl.removeAttribute('hidden');
        } else {
          stepEl.setAttribute('hidden', '');
        }
      });

      document.querySelectorAll('.fc-step-bar').forEach(function (bar) {
        var idx = Number(bar.getAttribute('data-step-bar'));
        bar.classList.toggle('is-active', idx === stepNum);
        bar.classList.toggle('is-done', idx < stepNum);
      });

      var counter = document.getElementById('fc-step-counter');
      var label = document.getElementById('fc-step-name');
      if (counter) counter.textContent = 'Langkah ' + stepNum + ' dari 3';
      if (label) label.textContent = stepNames[stepNum] || '';
    }

    wizardForm.querySelectorAll('.fc-wizard-next').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var currentStep = btn.closest('.fc-wizard-step');
        if (!validateContainer(currentStep)) {
          showToast('Lengkapi data wajib sebelum melanjutkan ke langkah berikutnya.', 'error');
          return;
        }
        goToStep(Number(btn.getAttribute('data-next')));
      });
    });

    wizardForm.querySelectorAll('.fc-wizard-prev').forEach(function (btn) {
      btn.addEventListener('click', function () {
        goToStep(Number(btn.getAttribute('data-prev')));
      });
    });

    wizardForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var step3 = wizardForm.querySelector('.fc-wizard-step[data-step="3"]');
      if (!validateContainer(step3)) {
        showToast('Mohon lengkapi metode pelatihan terlebih dahulu.', 'error');
        return;
      }
      submitRegistrationForm(wizardForm, function (data) {
        if (wizardSuccess && wizardSuccessText && data && data.summary) {
          wizardForm.style.display = 'none';
          wizardSuccessText.textContent =
            'Terima kasih ' + data.summary.nama_lengkap + ' dari ' + data.summary.nama_perusahaan +
            '. Proposal dan jadwal untuk "' + data.summary.judul_pelatihan + '" telah dicatat dan dikirim ke ' + data.summary.email + '.';
          wizardSuccess.style.display = 'block';
        } else {
          goToStep(1);
        }
      });
    });

    if (wizardResetBtn) {
      wizardResetBtn.addEventListener('click', function () {
        if (wizardSuccess) wizardSuccess.style.display = 'none';
        wizardForm.style.display = 'block';
        goToStep(1);
      });
    }
  }

  // Live AJAX Filter & Real Pagination on Archive / Front Page (Design 1.1)
  var filterForm = document.getElementById('fc-catalog-filter-form');
  if (filterForm && typeof fcThemeData !== 'undefined') {
    var pageCert = 1;
    var pageNon = 1;

    function buildCardHtml(item) {
      return '<article class="fc-program-card">' +
        '<a href="' + item.url + '" class="fc-program-card-link">' +
          '<div class="fc-program-thumb">' +
            '<img src="' + item.image + '" alt="' + item.title + '" loading="lazy" />' +
            '<span class="fc-mode-badge">' + item.metode + '</span>' +
          '</div>' +
          '<div class="fc-program-body">' +
            '<h3 class="fc-program-title">' + item.title + '</h3>' +
            '<p class="fc-program-meta">' + item.kategori + '  |  ' + item.lokasi + '</p>' +
            '<p class="fc-program-date">' + item.tanggal + '</p>' +
          '</div>' +
        '</a>' +
      '</article>';
    }

    function renderPagination(navEl, currentPage, maxPages) {
      if (!navEl) return;
      navEl.setAttribute('data-max-pages', String(maxPages));
      var html = '<button type="button" class="fc-page-btn" data-page="prev" aria-label="Sebelumnya">&lsaquo;</button>';
      for (var i = 1; i <= maxPages; i++) {
        html += '<button type="button" class="fc-page-btn' + (i === currentPage ? ' is-active' : '') + '" data-page="' + i + '">' + i + '</button>';
      }
      html += '<button type="button" class="fc-page-btn" data-page="next" aria-label="Berikutnya">&rsaquo;</button>';
      navEl.innerHTML = html;
    }

    function runFilter() {
      var sertFilter = (document.getElementById('fc-filter-sertifikasi') || {}).value || '';
      var data = new FormData();
      data.append('action', 'fc_filter_pelatihan');
      data.append('nonce', fcThemeData.nonce);
      data.append('search', (document.getElementById('fc-search-keyword') || {}).value || '');
      data.append('kategori', (document.getElementById('fc-filter-kategori') || {}).value || '');
      data.append('metode', (document.getElementById('fc-filter-metode') || {}).value || '');
      data.append('sertifikasi', sertFilter);
      data.append('lokasi', (document.getElementById('fc-filter-lokasi') || {}).value || '');
      data.append('urutkan', (document.getElementById('fc-filter-urutkan') || {}).value || 'terbaru');
      data.append('page_cert', String(pageCert));
      data.append('page_non', String(pageNon));

      fetch(fcThemeData.ajaxUrl, { method: 'POST', body: data })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (!res.success) return;

          var secCert = document.getElementById('fc-section-sertifikasi');
          var secNon = document.getElementById('fc-section-non-sertifikasi');
          var sertGrid = document.getElementById('fc-grid-sertifikasi');
          var nonGrid = document.getElementById('fc-grid-non-sertifikasi');

          if (secCert) secCert.style.display = (!sertFilter || sertFilter === 'sertifikasi') ? '' : 'none';
          if (secNon) secNon.style.display = (!sertFilter || sertFilter === 'non-sertifikasi') ? '' : 'none';

          if (sertGrid && res.data.sertifikasi) {
            var certItems = res.data.sertifikasi.items || [];
            sertGrid.innerHTML = certItems.length
              ? certItems.map(buildCardHtml).join('')
              : '<p class="fc-empty-state">Tidak ada program sertifikasi yang sesuai filter.</p>';
            renderPagination(
              document.getElementById('fc-pagination-sertifikasi'),
              res.data.sertifikasi.currentPage,
              res.data.sertifikasi.maxPages
            );
          }

          if (nonGrid && res.data.nonSertifikasi) {
            var nonItems = res.data.nonSertifikasi.items || [];
            nonGrid.innerHTML = nonItems.length
              ? nonItems.map(buildCardHtml).join('')
              : '<p class="fc-empty-state">Tidak ada program non sertifikasi yang sesuai filter.</p>';
            renderPagination(
              document.getElementById('fc-pagination-non-sertifikasi'),
              res.data.nonSertifikasi.currentPage,
              res.data.nonSertifikasi.maxPages
            );
          }
        });
    }

    filterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      pageCert = 1;
      pageNon = 1;
      runFilter();
    });

    ['fc-filter-kategori', 'fc-filter-metode', 'fc-filter-sertifikasi', 'fc-filter-lokasi', 'fc-filter-urutkan'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.addEventListener('change', function () {
          pageCert = 1;
          pageNon = 1;
          runFilter();
        });
      }
    });

    document.querySelectorAll('.fc-pagination').forEach(function (nav) {
      nav.addEventListener('click', function (e) {
        var btn = e.target.closest('.fc-page-btn');
        if (!btn) return;
        var section = nav.getAttribute('data-section');
        var maxPages = Number(nav.getAttribute('data-max-pages') || 1);
        var val = btn.getAttribute('data-page');
        var current = section === 'non-sertifikasi' ? pageNon : pageCert;

        var target = current;
        if (val === 'prev') target = Math.max(1, current - 1);
        else if (val === 'next') target = Math.min(maxPages, current + 1);
        else target = Math.max(1, Math.min(maxPages, Number(val)));

        if (section === 'non-sertifikasi') pageNon = target;
        else pageCert = target;

        runFilter();
      });
    });
  }
})();
