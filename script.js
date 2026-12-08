function trackGoal(name, parameters = {}) {
  if (typeof window.ym === 'function') window.ym(114960425, 'reachGoal', name, parameters);
}

const modes = document.querySelectorAll('[data-mode]');
for (const button of modes) button.addEventListener('click', () => {
  const full = button.dataset.mode === 'full';
  document.body.classList.toggle('full', full);
  trackGoal(full ? 'view_details' : 'view_short');
  modes.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
});
document.querySelector('#copy').addEventListener('click', async () => {
  const status = document.querySelector('#copy-status');
  try {
    await navigator.clipboard.writeText('daniildorogoff@gmail.com');
    status.textContent = 'Почта скопирована';
    trackGoal('copy_email');
  } catch {
    status.textContent = 'Выделите и скопируйте адрес почты выше.';
  }
});

document.addEventListener('click', event => {
  const link = event.target.closest('a[href]');
  if (!link) return;
  if (link.closest('#contact')) {
    trackGoal(link.protocol === 'mailto:' ? 'contact_email' : 'contact_telegram');
  } else if (link.closest('#work, .highlights') && link.protocol === 'https:') {
    trackGoal('open_work', {title: link.textContent.trim(), url: link.href});
  }
});
