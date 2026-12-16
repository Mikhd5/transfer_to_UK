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

  // Booking: two-way passenger routes, separate parcel handover point, one WhatsApp flow.
  // Custom date picker: fixed, viewport-centred calendar instead of the browser's
  // native popup, which can be clipped or pushed outside narrow form columns.
  const bookingDateInput = document.getElementById('trip-date');
  const bookingDateDisplay = document.getElementById('trip-date-display');
  const datePicker = document.getElementById('tripDatePicker');

  if (bookingDateInput && bookingDateDisplay && datePicker) {
    const calendar = document.createElement('div');
    calendar.className = 'date-picker__backdrop';
    calendar.id = 'tripDateBackdrop';
    calendar.hidden = true;
    calendar.innerHTML = `
      <section class="date-picker__dialog" id="tripDateCalendar" role="dialog" aria-modal="true" aria-labelledby="tripDateMonth">
        <header class="date-picker__header">
          <div><span class="date-picker__eyebrow">TRANSFER TO UK</span><h3 id="tripDateMonth" aria-live="polite"></h3></div>
          <button class="date-picker__close" type="button" aria-label="Закрити календар"><svg class="ui-icon ui-icon--close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m6 6 12 12"/><path d="m18 6-12 12"/></svg></button>
        </header>
        <div class="date-picker__navigation">
          <button type="button" data-date-prev aria-label="Попередній місяць"><svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m15 18-6-6 6-6"/></svg></button>
          <button type="button" data-date-next aria-label="Наступний місяць"><svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m9 18 6-6-6-6"/></svg></button>
        </div>
        <div class="date-picker__weekdays" aria-hidden="true"><span>Пн</span><span>Вт</span><span>Ср</span><span>Чт</span><span>Пт</span><span>Сб</span><span>Нд</span></div>
        <div class="date-picker__days" id="tripDateDays"></div>
        <footer class="date-picker__footer"><span>Оберіть дату поїздки</span><button type="button" data-date-today>Сьогодні</button></footer>
      </section>`;
    document.body.append(calendar);

    const monthTitle = calendar.querySelector('#tripDateMonth');
    const daysGrid = calendar.querySelector('#tripDateDays');
    const closeButton = calendar.querySelector('.date-picker__close');
    const prevButton = calendar.querySelector('[data-date-prev]');
    const nextButton = calendar.querySelector('[data-date-next]');
    const todayButton = calendar.querySelector('[data-date-today]');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let visibleMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    const toISODate = date => [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, '0'),
      String(date.getDate()).padStart(2, '0')
    ].join('-');

    const fromISODate = value => {
      if (!value) return null;
      const [year, month, day] = value.split('-').map(Number);
      return new Date(year, month - 1, day);
    };

    const formatDateLabel = date => new Intl.DateTimeFormat('uk-UA', {
      day: 'numeric', month: 'long', year: 'numeric'
    }).format(date);

    const renderCalendar = () => {
      monthTitle.textContent = new Intl.DateTimeFormat('uk-UA', {
        month: 'long', year: 'numeric'
      }).format(visibleMonth);
      daysGrid.replaceChildren();

      const year = visibleMonth.getFullYear();
      const month = visibleMonth.getMonth();
      const firstOffset = (new Date(year, month, 1).getDay() + 6) % 7;
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      const selected = fromISODate(bookingDateInput.value);

      for (let i = 0; i < firstOffset; i++) {
        const blank = document.createElement('span');
        blank.className = 'date-picker__blank';
        blank.setAttribute('aria-hidden', 'true');
        daysGrid.append(blank);
      }

      for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);
        const button = document.createElement('button');
        const iso = toISODate(date);
        button.type = 'button';
        button.className = 'date-picker__day';
        button.textContent = String(day);
        button.dataset.date = iso;
        button.disabled = date < today;
        if (date.getTime() === today.getTime()) button.classList.add('is-today');
        if (selected && iso === toISODate(selected)) button.classList.add('is-selected');
        button.setAttribute('aria-label', formatDateLabel(date));
        if (button.classList.contains('is-selected')) button.setAttribute('aria-pressed', 'true');
        daysGrid.append(button);
      }

      prevButton.disabled = year === today.getFullYear() && month <= today.getMonth();
    };

    const closeCalendar = (restoreFocus = true) => {
      calendar.hidden = true;
      document.body.classList.remove('is-calendar-open');
      bookingDateDisplay.setAttribute('aria-expanded', 'false');
      if (restoreFocus) bookingDateDisplay.focus({ preventScroll: true });
    };

    const openCalendar = () => {
      const selected = fromISODate(bookingDateInput.value);
      visibleMonth = selected
        ? new Date(selected.getFullYear(), selected.getMonth(), 1)
        : new Date(today.getFullYear(), today.getMonth(), 1);
      renderCalendar();
      calendar.hidden = false;
      document.body.classList.add('is-calendar-open');
      bookingDateDisplay.setAttribute('aria-expanded', 'true');
      closeButton.focus({ preventScroll: true });
    };

    bookingDateDisplay.addEventListener('click', openCalendar);
    bookingDateDisplay.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openCalendar();
      }
    });
    closeButton.addEventListener('click', () => closeCalendar());
    calendar.addEventListener('click', event => {
      if (event.target === calendar) closeCalendar();
      const dayButton = event.target.closest('[data-date]');
      if (!dayButton || dayButton.disabled) return;
      bookingDateInput.value = dayButton.dataset.date;
      bookingDateDisplay.value = formatDateLabel(fromISODate(dayButton.dataset.date));
      bookingDateDisplay.setCustomValidity('');
      closeCalendar();
    });
    prevButton.addEventListener('click', () => {
      visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() - 1, 1);
      renderCalendar();
    });
    nextButton.addEventListener('click', () => {
      visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1);
      renderCalendar();
    });
    todayButton.addEventListener('click', () => {
      bookingDateInput.value = toISODate(today);
      bookingDateDisplay.value = formatDateLabel(today);
      bookingDateDisplay.setCustomValidity('');
      closeCalendar();
    });
    document.addEventListener('keydown', event => {
      if (calendar.hidden) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        closeCalendar();
        return;
      }
      if (event.key !== 'Tab') return;

      const focusable = [...calendar.querySelectorAll(
        'button:not(:disabled), a[href], input:not(:disabled), [tabindex]:not([tabindex="-1"])'
      )];
      if (!focusable.length) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  const form = document.getElementById('bookingForm');
  const status = document.getElementById('formStatus');
  const modeButtons = form ? [...form.querySelectorAll('[data-booking-mode]')] : [];
  const modePanels = form ? [...form.querySelectorAll('[data-booking-panel]')] : [];
  const optionalStepNumber = form?.querySelector('.booking-step--optional .booking-step__number');

  const tripDirection = document.getElementById('trip-direction');
  const tripFrom = document.getElementById('trip-from');
  const tripTo = document.getElementById('trip-to');
  const tripFromLabel = document.getElementById('trip-from-label');
  const tripToLabel = document.getElementById('trip-to-label');
  const tripAddressLabel = document.getElementById('trip-address-label');
  const tripFromOtherWrap = document.getElementById('trip-from-other-wrap');
  const tripToOtherWrap = document.getElementById('trip-to-other-wrap');
  const tripFromOther = document.getElementById('trip-from-other');
  const tripToOther = document.getElementById('trip-to-other');

  const parcelTo = document.getElementById('parcel-to-city');
  const parcelToOtherWrap = document.getElementById('parcel-to-other-wrap');
  const parcelToOther = document.getElementById('parcel-to-other');

  const UA_CITIES = ['Львів', 'Івано-Франківськ'];
  const UK_CITIES = ['Лондон', 'Кентербері', 'Мейдстоун'];

  const fillCityOptions = (select, cities, placeholder = 'Оберіть місто') => {
    if (!select) return;
    const currentValue = select.value;
    select.replaceChildren();

    const placeholderOption = document.createElement('option');
    placeholderOption.value = '';
    placeholderOption.disabled = true;
    placeholderOption.selected = true;
    placeholderOption.textContent = placeholder;
    select.append(placeholderOption);

    [...cities, 'Інше місто'].forEach(city => {
      const option = document.createElement('option');
      option.value = city;
      option.textContent = city;
      select.append(option);
    });

    select.value = cities.includes(currentValue) || currentValue === 'Інше місто' ? currentValue : '';
  };

  const syncOtherCity = (select, wrap, input) => {
    if (!select || !wrap || !input) return;
    const isOther = select.value === 'Інше місто';
    wrap.hidden = !isOther;
    input.disabled = !isOther;
    input.required = isOther;
    if (!isOther) input.value = '';
  };

  const updateTripRoute = (resetChoices = false) => {
    if (!tripDirection || !tripFrom || !tripTo) return;
    const ukToUa = tripDirection.value === 'Велика Британія — Україна';
    const originCities = ukToUa ? UK_CITIES : UA_CITIES;
    const destinationCities = ukToUa ? UA_CITIES : UK_CITIES;

    if (resetChoices) {
      tripFrom.value = '';
      tripTo.value = '';
    }
    fillCityOptions(tripFrom, originCities);
    fillCityOptions(tripTo, destinationCities);

    if (tripFromLabel) tripFromLabel.textContent = ukToUa
      ? 'Місто відправлення у Великій Британії'
      : 'Місто відправлення в Україні';
    if (tripToLabel) tripToLabel.textContent = ukToUa
      ? 'Місто прибуття в Україні'
      : 'Місто прибуття у Великій Британії';
    if (tripAddressLabel) tripAddressLabel.innerHTML = ukToUa
      ? 'Адреса або деталі місця посадки / висадки в Україні <span>(необов’язково)</span>'
      : 'Адреса або деталі місця посадки / висадки у Великій Британії <span>(необов’язково)</span>';

    syncOtherCity(tripFrom, tripFromOtherWrap, tripFromOther);
    syncOtherCity(tripTo, tripToOtherWrap, tripToOther);
  };

  tripDirection?.addEventListener('change', () => updateTripRoute(true));
  tripFrom?.addEventListener('change', () => syncOtherCity(tripFrom, tripFromOtherWrap, tripFromOther));
  tripTo?.addEventListener('change', () => syncOtherCity(tripTo, tripToOtherWrap, tripToOther));
  parcelTo?.addEventListener('change', () => syncOtherCity(parcelTo, parcelToOtherWrap, parcelToOther));

  fillCityOptions(parcelTo, UK_CITIES);
  updateTripRoute(false);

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

    if (optionalStepNumber) optionalStepNumber.textContent = mode === 'parcel' ? '04' : '03';
    if (status) status.textContent = '';
  };

  modeButtons.forEach(button => {
    button.addEventListener('click', () => setBookingMode(button.dataset.bookingMode));
  });
  setBookingMode('trip');

  const selectedCity = (select, otherInput) => {
    if (!select) return '';
    return select.value === 'Інше місто'
      ? (otherInput?.value.trim() || 'Інше місто')
      : select.value;
  };

  const formatBookingDate = value => {
    if (!value) return '';
    const [year, month, day] = value.split('-');
    return [day, month, year].join('.');
  };

  form?.addEventListener('submit', event => {
    event.preventDefault();
    const mode = form.dataset.mode || 'trip';
    if (mode === 'trip' && bookingDateInput && !bookingDateInput.value) {
      if (status) status.textContent = 'Оберіть дату поїздки, щоб продовжити.';
      bookingDateDisplay?.focus({ preventScroll: true });
      bookingDateDisplay?.click();
      return;
    }
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    let fields = [];

    if (mode === 'trip') {
      const direction = data.get('trip_direction');
      const from = selectedCity(tripFrom, tripFromOther);
      const to = selectedCity(tripTo, tripToOther);
      fields = [
        'Доброго дня! Хочу забронювати поїздку через TRANSFER TO UK.',
        '',
        'ЗАЯВКА НА ПОЇЗДКУ',
        `Напрямок: ${direction}`,
        `Маршрут: ${from} — ${to}`,
        `Дата поїздки: ${formatBookingDate(data.get('trip_date'))}`,
        `Кількість пасажирів: ${data.get('passengers')}`,
        `Адреса / місце посадки або висадки: ${data.get('trip_address') || 'Не вказано'}`,
        '',
        'КОНТАКТНІ ДАНІ',
        `Ім’я: ${data.get('trip_name')}`,
        `Телефон: ${data.get('trip_phone')}`,
        `Коментар: ${data.get('details') || 'Немає'}`,
        '',
        'Будь ласка, повідомте про наявність місць і підтвердіть деталі поїздки.'
      ];
    } else {
      const parcelDestination = selectedCity(parcelTo, parcelToOther);
      fields = [
        'Доброго дня! Хочу оформити доставку посилки через TRANSFER TO UK.',
        '',
        'ЗАЯВКА НА ДОСТАВКУ ПОСИЛКИ',
        '',
        'МАРШРУТ',
        `Звідки: ${data.get('parcel_from_city')}`,
        `Куди: ${parcelDestination}, Велика Британія`,
        '',
        'ПОСИЛКА',
        `Тип: ${data.get('parcel_type')}`,
        `Вміст: ${data.get('parcel_content')}`,
        `Орієнтовна вага: ${data.get('parcel_weight') ? data.get('parcel_weight') + ' кг' : 'Не вказана'}`,
        `Адреса доставки: ${data.get('parcel_recipient_address')}`,
        '',
        'ВІДПРАВНИК',
        `ПІБ: ${data.get('parcel_sender_name')}`,
        `Телефон: ${data.get('parcel_sender_phone')}`,
        '',
        'ОТРИМУВАЧ',
        `ПІБ: ${data.get('parcel_recipient_name')}`,
        `Телефон: ${data.get('parcel_recipient_phone')}`,
        '',
        `Додатковий коментар: ${data.get('details') || 'Немає'}`,
        '',
        'Будь ласка, підтвердіть можливість доставки, вартість та найближчі умови відправлення.'
      ];
    }

    const whatsappUrl = `https://wa.me/380988536842?text=${encodeURIComponent(fields.join('\n'))}`;
    const opened = window.open(whatsappUrl, '_blank');
    if (opened) {
      try { opened.opener = null; } catch { /* Browser-specific safety fallback. */ }
      if (status) status.textContent = 'Повідомлення з заявкою відкрито у WhatsApp. Перевірте дані та натисніть «Надіслати».';
    } else {
      if (status) {
        status.textContent = 'Браузер заблокував нову вкладку. Натисніть, щоб відкрити WhatsApp: ';
        const link = document.createElement('a');
        link.href = whatsappUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'Відкрити WhatsApp із заявкою';
        status.append(link);
      }
    }
  });

  // Parcel information card only redirects to the unified form; it is not a second booking flow.
  const parcelBookingLink = document.getElementById('parcelBookingLink');
  parcelBookingLink?.addEventListener('click', () => {
    setBookingMode('parcel');
    document.getElementById('booking')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start'
    });
    window.setTimeout(() => {
      document.getElementById('parcel-from-city')?.focus({ preventScroll: true });
    }, 450);
  });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Only load the hero video that matches the current viewport.
  // This avoids downloading the desktop 4K video on mobile devices.
  const heroMedia = window.matchMedia('(max-width: 800px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const networkConnection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const shouldSkipHeroVideo = () => (
    reducedMotion.matches ||
    document.hidden ||
    networkConnection?.saveData === true ||
    ['slow-2g', '2g'].includes(networkConnection?.effectiveType || '')
  );
  const desktopHeroVideo = document.querySelector('.hero__desktop-video video');
  const mobileHeroVideo = document.querySelector('.hero__video');
  let activeHeroVideo = null;

  const syncHeroVideo = () => {
    const nextVideo = heroMedia.matches ? mobileHeroVideo : desktopHeroVideo;
    const inactiveVideo = heroMedia.matches ? desktopHeroVideo : mobileHeroVideo;
    if (inactiveVideo && !inactiveVideo.paused) inactiveVideo.pause();
    activeHeroVideo = nextVideo;
    if (!activeHeroVideo) return;
    if (shouldSkipHeroVideo()) {
      if (!activeHeroVideo.paused) activeHeroVideo.pause();
      return;
    }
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
  networkConnection?.addEventListener?.('change', syncHeroVideo);
  document.addEventListener('visibilitychange', () => {
    if (!activeHeroVideo) return;
    if (document.hidden) activeHeroVideo.pause();
    else syncHeroVideo();
  });
  window.addEventListener('pagehide', () => activeHeroVideo?.pause());
})();
