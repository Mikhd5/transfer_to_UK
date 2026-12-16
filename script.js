(() => {
  document.documentElement.classList.add('js');
  const preloader = document.getElementById('preloader');
  let loaderDismissed = false;
  const hideLoader = () => {
    if (loaderDismissed || !preloader) return;
    loaderDismissed = true;
    window.setTimeout(() => {
      preloader.classList.add('is-hidden');
      window.setTimeout(() => preloader.remove(), 520);
    }, 180);
  };
  if (document.readyState === 'complete') hideLoader();
  else window.addEventListener('load', hideLoader, { once: true });
  window.setTimeout(hideLoader, 2200);

  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const menuLinks = mobileMenu ? [...mobileMenu.querySelectorAll('a')] : [];
  const setMenuOpen = (open, restoreFocus = false) => {
    menuToggle?.setAttribute('aria-expanded', String(open));
    menuToggle?.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
    mobileMenu?.classList.toggle('is-open', open);
    mobileMenu?.setAttribute('aria-hidden', String(!open));
    if (mobileMenu) {
      if (open) mobileMenu.removeAttribute('inert');
      else mobileMenu.setAttribute('inert', '');
    }
    document.body.classList.toggle('menu-open', open);
    if (restoreFocus) menuToggle?.focus();
    if (open) menuLinks[0]?.focus({ preventScroll: true });
  };
  const closeMenu = (restoreFocus = false) => setMenuOpen(false, restoreFocus);
  menuToggle?.addEventListener('click', () => setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true'));
  menuLinks.forEach(link => link.addEventListener('click', () => closeMenu()));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuToggle?.getAttribute('aria-expanded') === 'true') closeMenu(true);
  });
  document.addEventListener('click', event => {
    if (menuToggle?.getAttribute('aria-expanded') !== 'true') return;
    if (mobileMenu?.contains(event.target) || menuToggle?.contains(event.target)) return;
    closeMenu();
  });

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  const bookingDateInput = document.getElementById('trip-date');
  if (bookingDateInput) {
    const today = new Date();
    const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    bookingDateInput.min = localToday;
  }

  const form = document.getElementById('bookingForm');
  const status = document.getElementById('formStatus');
  const modeButtons = form ? [...form.querySelectorAll('[data-booking-mode]')] : [];
  const modePanels = form ? [...form.querySelectorAll('[data-booking-panel]')] : [];
  const fromSelect = document.getElementById('booking-from');
  const toSelect = document.getElementById('booking-to');
  const fromOtherWrap = document.getElementById('booking-from-other-wrap');
  const toOtherWrap = document.getElementById('booking-to-other-wrap');
  const fromOtherInput = document.getElementById('booking-from-other');
  const toOtherInput = document.getElementById('booking-to-other');
  const parcelOriginHint = document.getElementById('parcelOriginHint');

  const syncCustomCity = (select, wrap, input) => {
    if (!select || !wrap || !input) return;
    const isOther = select.value === 'Інше місто';
    wrap.hidden = !isOther;
    input.disabled = !isOther;
    input.required = isOther;
    if (!isOther) input.value = '';
  };

  const syncRouteFields = mode => {
    if (fromSelect) {
      const isParcel = mode === 'parcel';
      if (isParcel) fromSelect.value = 'Долина';
      fromSelect.disabled = isParcel;
      fromSelect.setAttribute('aria-disabled', String(isParcel));
    }
    syncCustomCity(fromSelect, fromOtherWrap, fromOtherInput);
    syncCustomCity(toSelect, toOtherWrap, toOtherInput);
  };

  fromSelect?.addEventListener('change', () => syncCustomCity(fromSelect, fromOtherWrap, fromOtherInput));
  toSelect?.addEventListener('change', () => syncCustomCity(toSelect, toOtherWrap, toOtherInput));

  const setBookingMode = mode => {
    if (!form || !['trip', 'parcel'].includes(mode)) return;
    form.dataset.mode = mode;

    modeButtons.forEach(button => {
      const active = button.dataset.bookingMode === mode;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    modePanels.forEach(panel => {
      const active = panel.dataset.bookingPanel === mode;
      panel.hidden = !active;
      panel.toggleAttribute('inert', !active);
      panel.setAttribute('aria-hidden', String(!active));
      panel.querySelectorAll('input, select, textarea').forEach(field => {
        field.disabled = !active;
      });
    });

    syncRouteFields(mode);
    if (parcelOriginHint) parcelOriginHint.hidden = mode !== 'parcel';
    if (status) status.textContent = '';
  };

  modeButtons.forEach(button => {
    button.addEventListener('click', () => setBookingMode(button.dataset.bookingMode));
  });
  setBookingMode('trip');

  const getCityValue = (select, otherInput) => {
    if (!select) return '';
    return select.value === 'Інше місто' ? (otherInput?.value.trim() || 'Інше місто') : select.value;
  };

  form?.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const mode = form.dataset.mode || 'trip';
    const departureCity = mode === 'parcel'
      ? 'Долина — Нова пошта №1'
      : getCityValue(fromSelect, fromOtherInput);
    const arrivalCity = getCityValue(toSelect, toOtherInput);

    const common = [
      'Доброго дня! Хочу залишити заявку на TRANSFER TO UK.',
      '',
      `Тип заявки: ${mode === 'trip' ? 'Пасажирська поїздка' : 'Передача посилки'}`,
      `Напрямок: ${data.get('direction')}`,
      `Місто відправлення: ${departureCity}`,
      `Місто прибуття: ${arrivalCity}`
    ];

    const tripDetails = [
      `Дата поїздки: ${data.get('trip_date')}`,
      `Кількість пасажирів: ${data.get('passengers')}`,
      `Адреса прибуття / висадки: ${data.get('trip_dropoff_address')}`,
      `Ім’я: ${data.get('trip_name')}`,
      `Телефон: ${data.get('trip_phone')}`
    ];

    const parcelDetails = [
      `Тип відправлення: ${data.get('parcel_type')}`,
      `Орієнтовна вага: ${data.get('parcel_weight') ? data.get('parcel_weight') + ' кг' : 'Не вказана'}`,
      `Адреса отримувача: ${data.get('parcel_recipient_address')}`,
      `Телефон отримувача: ${data.get('parcel_recipient_phone')}`,
      `Вміст посилки: ${data.get('parcel_content') || 'Не вказано'}`
    ];

    const fields = [
      ...common,
      '',
      ...(mode === 'trip' ? tripDetails : parcelDetails),
      '',
      `Додаткова інформація: ${data.get('details') || 'Немає'}`
    ];

    const whatsappUrl = `https://wa.me/380988536842?text=${encodeURIComponent(fields.join('\n'))}`;
    if (status) status.textContent = 'Відкриваємо WhatsApp із підготовленою заявкою…';
    const opened = window.open(whatsappUrl, '_blank');
    if (opened) opened.opener = null;
    else window.location.href = whatsappUrl;
  });

  // Parcel section now points to the single unified booking form.
  const parcelBookingLink = document.getElementById('parcelBookingLink');
  parcelBookingLink?.addEventListener('click', () => {
    setBookingMode('parcel');
    const fromInput = document.getElementById('booking-from');
    if (fromInput) fromInput.value = 'Долина';

    document.getElementById('booking')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start'
    });
    window.setTimeout(() => {
      document.getElementById('parcel-weight')?.focus({ preventScroll: true });
    }, 450);
  });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Only load the hero video that matches the current viewport.
  // This avoids downloading the desktop 4K video on mobile devices.
  const heroMedia = window.matchMedia('(max-width: 800px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktopHeroVideo = document.querySelector('.hero__desktop-video video');
  const mobileHeroVideo = document.querySelector('.hero__video');
  let activeHeroVideo = null;

  const syncHeroVideo = () => {
    const nextVideo = heroMedia.matches ? mobileHeroVideo : desktopHeroVideo;
    const inactiveVideo = heroMedia.matches ? desktopHeroVideo : mobileHeroVideo;
    if (inactiveVideo && !inactiveVideo.paused) inactiveVideo.pause();
    activeHeroVideo = nextVideo;
    if (!activeHeroVideo || reducedMotion.matches || document.hidden) return;
    activeHeroVideo.play().catch(() => {
      // The poster stays visible when autoplay is unavailable or blocked.
    });
  };

  syncHeroVideo();
  if (typeof heroMedia.addEventListener === 'function') {
    heroMedia.addEventListener('change', syncHeroVideo);
    reducedMotion.addEventListener('change', syncHeroVideo);
  } else {
    heroMedia.addListener(syncHeroVideo);
    reducedMotion.addListener(syncHeroVideo);
  }
  document.addEventListener('visibilitychange', () => {
    if (!activeHeroVideo) return;
    if (document.hidden) activeHeroVideo.pause();
    else syncHeroVideo();
  });
  window.addEventListener('pagehide', () => activeHeroVideo?.pause());
})();
