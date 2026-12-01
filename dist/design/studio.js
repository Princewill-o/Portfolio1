const showreel = document.querySelector('.showreel');
const stage = showreel.querySelector('.stage');
const video = stage.querySelector('video');
const grid = stage.querySelector('.blueprint-grid');
const heading = stage.querySelector('h1');
const phrase = heading.querySelector('.focus-phrase');
const progressLabel = stage.querySelector('.reel-percent');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
let frame = 0;

function render() {
  frame = 0;
  if (!showreel.classList.contains('is-scrubbing')) return;

  const travel = showreel.offsetHeight - stage.offsetHeight;
  const progress = travel > 0
    ? Math.min(1, Math.max(0, -showreel.getBoundingClientRect().top / travel))
    : 0;
  const arc = Math.sin(progress * Math.PI);
  const drift = Math.sin(progress * 2 * Math.PI);
  showreel.style.setProperty('--travel', progress);
  showreel.style.setProperty('--camera-x', `${2.1 * drift}%`);
  showreel.style.setProperty('--camera-y', `${1.4 * arc}%`);
  showreel.style.setProperty('--camera-crop', `${51 + 4 * drift}%`);
  showreel.style.setProperty('--text-y', `${-24 * arc}px`);
  progressLabel.textContent = `${String(Math.round(progress * 100)).padStart(2, '0')}%`;

  if (!Number.isFinite(video.duration) || video.seeking) return;
  const end = Math.max(0, video.duration - 1 / 24);
  const targetTime = progress * end;
  if (Math.abs(video.currentTime - targetTime) >= 1 / 48) video.currentTime = targetTime;
}

function queueRender() {
  if (!frame && showreel.classList.contains('is-scrubbing')) {
    frame = requestAnimationFrame(render);
  }
}

// Follow the pointer with the lettering spotlight, like Aceternity's Text Hover Effect.
heading.addEventListener('pointermove', event => {
  if (!finePointer.matches || reducedMotion.matches) return;
  const bounds = phrase.getBoundingClientRect();
  const x = Math.max(0, Math.min(bounds.width, event.clientX - bounds.left));
  const y = Math.max(0, Math.min(bounds.height, event.clientY - bounds.top));
  phrase.style.setProperty('--hover-x', `${x}px`);
  phrase.style.setProperty('--hover-y', `${y}px`);
});

stage.addEventListener('pointermove', event => {
  if (!finePointer.matches || reducedMotion.matches) return;
  const bounds = stage.getBoundingClientRect();
  const x = event.clientX - bounds.left;
  const y = event.clientY - bounds.top;
  const cellSize = parseFloat(getComputedStyle(grid).getPropertyValue('--grid-size'));
  grid.style.setProperty('--cell-x', `${Math.floor(x / cellSize) * cellSize}px`);
  grid.style.setProperty('--cell-y', `${Math.floor(y / cellSize) * cellSize}px`);
  grid.classList.add('is-tracking');
  stage.style.setProperty('--draft-x', `${(x / bounds.width - .5) * 20}px`);
  stage.style.setProperty('--draft-y', `${(y / bounds.height - .5) * 16}px`);
});

function resetPointer() {
  grid.classList.remove('is-tracking');
  stage.style.removeProperty('--draft-x');
  stage.style.removeProperty('--draft-y');
}

function updateMotion() {
  const enabled = !reducedMotion.matches;
  showreel.classList.toggle('is-scrubbing', enabled);
  if (enabled) {
    if (!video.hasAttribute('src')) video.src = video.dataset.source;
    queueRender();
  } else {
    resetPointer();
    video.removeAttribute('src');
    video.load();
  }
}

window.addEventListener('scroll', queueRender, { passive: true });
window.addEventListener('resize', queueRender);
stage.addEventListener('pointerleave', resetPointer);
finePointer.addEventListener('change', resetPointer);
video.addEventListener('loadedmetadata', queueRender);
video.addEventListener('seeked', queueRender);
video.addEventListener('error', () => {
  showreel.classList.remove('is-scrubbing');
  video.removeAttribute('src');
  video.load();
});
reducedMotion.addEventListener('change', updateMotion);
updateMotion();

// Scroll position determines which words are lit, so nothing advances while the page is still.
const revealBlocks = [...document.querySelectorAll('[data-scroll-reveal]')].map(element => {
  const fragment = document.createDocumentFragment();
  let wordCount = 0;
  for (const token of element.textContent.match(/\S+|\s+/gu) ?? []) {
    if (!token.trim()) {
      fragment.append(token);
      continue;
    }

    const word = document.createElement('span');
    word.className = 'reveal-word';
    word.style.setProperty('--word-index', wordCount++);
    word.textContent = token;
    fragment.append(word);
  }
  element.replaceChildren(fragment);
  return { element, wordCount };
});

let revealFrame = 0;

function renderReveals() {
  revealFrame = 0;
  if (reducedMotion.matches) return;

  const start = window.innerHeight * .94;
  const travel = Math.min(230, window.innerHeight * .36);
  const tops = revealBlocks.map(({ element }) => element.getBoundingClientRect().top);
  revealBlocks.forEach(({ element, wordCount }, index) => {
    const progress = Math.min(1, Math.max(0, (start - tops[index]) / travel));
    element.style.setProperty('--revealed-words', progress * wordCount);
  });
}

function queueReveals() {
  if (!revealFrame && !reducedMotion.matches) {
    revealFrame = requestAnimationFrame(renderReveals);
  }
}

window.addEventListener('scroll', queueReveals, { passive: true });
window.addEventListener('resize', queueReveals);
reducedMotion.addEventListener('change', queueReveals);
document.fonts.ready.then(queueReveals);
queueReveals();

const conceptDialog = document.querySelector('#concept-dialog');

if (typeof conceptDialog.showModal === 'function') {
  const conceptTitle = conceptDialog.querySelector('#concept-title');
  const conceptImage = conceptDialog.querySelector('#concept-image');
  const conceptDescription = conceptDialog.querySelector('#concept-description');
  const conceptFile = conceptDialog.querySelector('#concept-file');
  const conceptExample = conceptDialog.querySelector('#concept-example');
  const conceptClose = conceptDialog.querySelector('#concept-close');

  document.querySelectorAll('[data-concept]').forEach(link => {
    const title = link.closest('figure').querySelector('figcaption b').textContent;
    link.setAttribute('aria-haspopup', 'dialog');
    link.setAttribute('aria-label', `Enlarge ${title} concept`);

    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      conceptTitle.textContent = title;
      conceptImage.src = link.href;
      conceptDescription.textContent = link.querySelector('img').alt;
      conceptFile.href = link.href;
      conceptExample.href = link.closest('.service').querySelector('.example-link').href;
      conceptDialog.showModal();
    });
  });

  conceptClose.addEventListener('click', () => conceptDialog.close());
  conceptDialog.addEventListener('click', event => {
    if (event.target !== conceptDialog) return;
    const bounds = conceptDialog.getBoundingClientRect();
    const outside = event.clientX < bounds.left || event.clientX > bounds.right
      || event.clientY < bounds.top || event.clientY > bounds.bottom;
    if (outside) conceptDialog.close();
  });
}

async function loadStudioPayment() {
  const link = document.querySelector('#studio-payment-link');
  const status = document.querySelector('#studio-payment-status');
  try {
    const response = await fetch('/api/studio-payment');
    if (!response.ok) return;
    const payment = await response.json();
    if (!payment.available || !payment.url) return;

    link.href = payment.url;
    if (payment.testMode) {
      link.textContent = 'Open Stripe test checkout';
      status.textContent = 'This checkout is in test mode. No money will move.';
    } else {
      status.textContent = 'Open Stripe Checkout to pay for your website.';
    }
    link.hidden = false;
  } catch {
    // Keep the quote instructions when checkout is unavailable.
  }
}

loadStudioPayment();
