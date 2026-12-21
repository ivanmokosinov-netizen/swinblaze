(() => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('#main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('is-open', !expanded);
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const gate = document.querySelector('#entry-gate');
  if (!gate) return;

  const steps = [...gate.querySelectorAll('.gate-step')];
  const progress = [...gate.querySelectorAll('.gate-progress span')];
  const closeButton = gate.querySelector('.gate-close');
  let currentStep = 0;
  let isClosed = false;

  const closeGate = () => {
    if (isClosed) return;
    isClosed = true;
    gate.classList.add('is-hidden');
    document.body.classList.remove('gate-open');
  };

  const showStep = (stepIndex) => {
    currentStep = Math.max(0, Math.min(stepIndex, steps.length - 1));
    steps.forEach((step, index) => {
      const active = index === currentStep;
      step.classList.toggle('is-active', active);
      step.setAttribute('aria-hidden', String(!active));
    });
    progress.forEach((bar, index) => {
      bar.classList.toggle('is-current', index <= currentStep);
    });
    gate.setAttribute('aria-labelledby', `gate-title-${currentStep + 1}`);
    const firstControl = steps[currentStep].querySelector('a, button');
    if (firstControl) firstControl.focus({ preventScroll: true });
  };

  gate.querySelectorAll('[data-gate-next]').forEach((button) => {
    button.addEventListener('click', () => showStep(currentStep + 1));
  });

  gate.querySelectorAll('[data-gate-dismiss]').forEach((control) => {
    control.addEventListener('click', closeGate);
  });

  if (closeButton) closeButton.addEventListener('click', closeGate);
  gate.addEventListener('click', (event) => {
    if (event.target === gate) closeGate();
  });

  document.addEventListener('keydown', (event) => {
    if (isClosed) return;
    if (event.key === 'Escape') {
      closeGate();
      return;
    }
    if (event.key !== 'Tab') return;

    const activeStep = steps[currentStep];
    const focusable = [closeButton, ...activeStep.querySelectorAll('a[href], button:not([disabled])')].filter(Boolean);
    if (event.shiftKey && document.activeElement === focusable[0]) {
      event.preventDefault();
      focusable[focusable.length - 1]?.focus();
    } else if (!event.shiftKey && document.activeElement === focusable[focusable.length - 1]) {
      event.preventDefault();
      focusable[0]?.focus();
    }
  });

  document.body.classList.add('gate-open');
  showStep(0);
})();
