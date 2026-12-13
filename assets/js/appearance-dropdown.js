(() => {
  const dropdown = document.querySelector('#navbar-main .theme-dropdown');
  if (!dropdown) return;

  const trigger = dropdown.querySelector('[data-toggle="dropdown"]');
  const menu = dropdown.querySelector('.dropdown-menu');
  const toggle = $(trigger);

  trigger.setAttribute('aria-expanded', 'false');

  // The shared navbar handler applies a hover timer to every dropdown.
  $(dropdown).on('mouseenter mouseleave', event => event.stopPropagation());
  $(dropdown).on('hidden.bs.dropdown', () => {
    trigger.setAttribute('aria-expanded', 'false');
  });

  trigger.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse') return;

    // Bootstrap's show method moves focus to the trigger. Preserve focus on hover.
    dropdown.classList.add('show');
    menu.classList.add('show');
    trigger.setAttribute('aria-expanded', 'true');
  });

  dropdown.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse' && !menu.contains(document.activeElement)) {
      toggle.dropdown('hide');
    }
  });

  trigger.addEventListener('click', event => {
    const fromMouse = event.pointerType === 'mouse' ||
      (!event.pointerType && event.detail > 0 && matchMedia('(hover: hover)').matches);
    if (fromMouse && menu.classList.contains('show')) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, {capture: true});

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('show')) {
      if (menu.contains(document.activeElement)) trigger.focus();
      toggle.dropdown('hide');
    }
  });

  // Initialize Bootstrap for keyboard and touch activation and outside clicks.
  toggle.dropdown();
})();
