function announce(container, message) {
  container.querySelector('.sample-status').textContent = message;
}

function markSelected(buttons, selected) {
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
}

function setupGallery(filters) {
  const buttons = filters.querySelectorAll('[data-category-filter]');
  const cards = document.querySelectorAll('.library-card');
  const count = document.querySelector('[data-example-count]');

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const category = button.dataset.categoryFilter;
      let shown = 0;

      for (const card of cards) {
        card.hidden = category !== 'all' && card.dataset.category !== category;
        if (!card.hidden) shown++;
      }

      markSelected(buttons, button);
      count.textContent = shown === 1 ? '1 example' : shown + ' examples';
    });
  }

  filters.hidden = false;
}

function setupSampleForms() {
  const confirmations = {
    rsvp: (fields) => fields.get('reply') === 'accepts'
      ? 'Sample reply received. You’ll be there!'
      : 'Sample reply received. You won’t be attending.',
    booking: (fields) => 'Sample booking for Wednesday, 12 May · ' + fields.get('slot') + '.',
    entry: (fields) => 'Sample entry for ' + fields.get('wave') + '.',
    area: (fields) => fields.get('area') === 'covered'
      ? 'This neighbourhood is within the example service area.'
      : 'This neighbourhood is outside the example service area.'
  };

  for (const form of document.querySelectorAll('.sample-form[data-form]')) {
    const confirmation = confirmations[form.dataset.form];
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      announce(form, confirmation(new FormData(form)));
    });
    form.querySelector('[type="submit"]').disabled = false;
  }
}

function setupBag(form) {
  const label = document.querySelector('[data-bag-label]');
  const bag = document.querySelector('#bag');
  const count = bag.querySelector('[data-bag-count]');
  const total = bag.querySelector('[data-bag-total]');
  const clear = bag.querySelector('[data-bag-clear]');
  const money = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });
  let quantity = 0;

  function updateBag() {
    label.textContent = 'Bag (' + quantity + ')';
    count.textContent = quantity;
    count.nextSibling.textContent = quantity === 1 ? ' item · ' : ' items · ';
    total.textContent = money.format(quantity * 89);
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const added = Number(new FormData(form).get('quantity'));
    if (!Number.isInteger(added) || added < 1 || added > 10) return;

    quantity += added;
    updateBag();
    announce(bag, '');
    announce(form.closest('.hero-copy'), added === 1
      ? 'One lamp added to the sample bag.'
      : added + ' lamps added to the sample bag.');
  });

  clear.addEventListener('click', () => {
    quantity = 0;
    updateBag();
    announce(form.closest('.hero-copy'), '');
    announce(bag, 'The sample bag is empty.');
  });

  form.querySelector('[type="submit"]').disabled = false;
  clear.disabled = false;
}

function setupCopy(panel) {
  const buttons = panel.querySelectorAll('[data-copy]');
  const label = panel.querySelector('[data-copy-label]');
  const heading = panel.querySelector('[data-copy-heading]');
  const text = panel.querySelector('[data-copy-text]');
  const drafts = {
    original: ['First homepage draft', 'Space for everyone.', 'The perfect workspace for all your needs.'],
    revised: [label.textContent, heading.textContent, text.textContent]
  };

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const [version, title, description] = drafts[button.dataset.copy];
      markSelected(buttons, button);
      label.textContent = version;
      heading.textContent = title;
      text.textContent = description;
    });
    button.disabled = false;
  }
}

function setupPalette(stage) {
  const buttons = document.querySelectorAll('[data-colour]');
  const name = stage.querySelector('[data-swatch-name]');
  const colours = {
    orange: ['#e7783f', '#31180f'],
    crimson: ['#8b2631', '#f8e3cb'],
    cream: ['#f8e3cb', '#31180f'],
    ink: ['#31180f', '#f8e3cb']
  };

  name.setAttribute('aria-live', 'polite');

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const [background, ink] = colours[button.dataset.colour];
      markSelected(buttons, button);
      stage.style.setProperty('--swatch-bg', background);
      stage.style.setProperty('--swatch-ink', ink);
      name.textContent = button.textContent;
    });
    button.disabled = false;
  }
}

function setupReport(report) {
  const range = report.querySelector('[data-report-range]');
  const total = report.querySelector('[data-report-total]');
  const bars = report.querySelectorAll('[data-report-bars] i');
  const sources = document.querySelectorAll('[data-source-value]');
  const data = {
    30: { total: 164, sources: [72, 50, 27, 15], bars: [26, 35, 32, 48, 59, 55, 68, 81, 70, 89] },
    7: { total: 39, sources: [18, 12, 6, 3], bars: [24, 41, 37, 53, 48, 60, 51, 71, 61, 82] }
  };

  range.addEventListener('change', () => {
    const sample = data[range.value];
    total.textContent = sample.total;
    bars.forEach((bar, index) => bar.style.setProperty('--bar', sample.bars[index] + '%'));
    sources.forEach((source, index) => { source.textContent = sample.sources[index]; });
    announce(report, sample.total + ' sample enquiries in the last ' + range.value + ' days.');
  });
  range.disabled = false;
}

function setupActions() {
  const handlers = {
    approve(button) {
      const workspace = button.closest('#workspace');
      const state = workspace.querySelector('[data-approval-state]');
      const approve = state.textContent !== 'Approved';

      state.textContent = approve ? 'Approved' : 'Awaiting approval';
      button.textContent = approve ? 'Undo approval' : 'Approve example';
      announce(workspace, approve ? 'Sample homepage approved.' : 'Sample approval undone.');
    },
    focus(button) {
      announce(button.closest('[data-focus-panel]'), 'The example stopped here at the checkout button.');
    },
    status(button) {
      announce(button.closest('#releases'), 'Sample check complete. The example site is available.');
    },
    workflow(button) {
      const workflow = button.closest('[data-workflow]');
      const complete = workflow.toggleAttribute('data-complete');
      const steps = workflow.querySelectorAll('[data-step]');

      steps[0].textContent = complete ? 'Received' : 'Ready';
      steps[1].textContent = complete ? 'Created' : 'Ready';
      steps[2].textContent = complete ? 'Needs review' : 'Ready';
      button.textContent = complete ? 'Reset sample workflow' : 'Run sample workflow';
      announce(workflow, complete ? 'Sample follow-up awaiting review.' : 'Sample workflow reset.');
    }
  };

  for (const button of document.querySelectorAll('[data-sample-action]')) {
    button.addEventListener('click', () => handlers[button.dataset.sampleAction](button));
    button.disabled = false;
  }

  const focusToggle = document.querySelector('[data-focus-toggle]');
  if (focusToggle) {
    focusToggle.addEventListener('change', () => {
      focusToggle.closest('[data-focus-panel]').toggleAttribute('data-strong-focus', focusToggle.checked);
    });
    focusToggle.disabled = false;
  }
}

const filters = document.querySelector('.library-filters');
const bagForm = document.querySelector('[data-form="cart"]');
const copyPanel = document.querySelector('[data-copy-panel]');
const swatchStage = document.querySelector('[data-swatch-stage]');
const report = document.querySelector('[data-report]');

if (filters) setupGallery(filters);
if (bagForm) setupBag(bagForm);
if (copyPanel) setupCopy(copyPanel);
if (swatchStage) setupPalette(swatchStage);
if (report) setupReport(report);

setupSampleForms();
setupActions();
