const tabCall = document.getElementById('tab-call');
const tabQuote = document.getElementById('tab-quote');
const panelCall = document.getElementById('panel-call');
const panelQuote = document.getElementById('panel-quote');
const confirmation = document.getElementById('contact-confirmation');
const confirmationTitle = document.getElementById('confirmation-title');
const confirmationBody = document.getElementById('confirmation-body');

function switchContactTab(mode) {
  const isCall = mode === 'call';

  tabCall.setAttribute('aria-selected', String(isCall));
  tabQuote.setAttribute('aria-selected', String(!isCall));
  tabCall.classList.toggle('tab--active', isCall);
  tabQuote.classList.toggle('tab--active', !isCall);

  panelCall.hidden = !isCall;
  panelQuote.hidden = isCall;
  confirmation.hidden = true;
}

function selectSlot(selected) {
  document.querySelectorAll('.slot').forEach((slot) => {
    const isActive = slot === selected;
    slot.classList.toggle('slot--active', isActive);
    slot.setAttribute('aria-pressed', String(isActive));
  });
}

function toggleServiceChip(chip) {
  const isActive = chip.getAttribute('aria-pressed') !== 'true';
  chip.classList.toggle('filter-chip--active', isActive);
  chip.setAttribute('aria-pressed', String(isActive));
}

document.addEventListener('click', (event) => {
  const modeTrigger = event.target.closest('[data-contact-mode]');
  if (modeTrigger) switchContactTab(modeTrigger.dataset.contactMode);

  const slot = event.target.closest('[data-slot]');
  if (slot) selectSlot(slot);

  const chip = event.target.closest('[data-service]');
  if (chip) toggleServiceChip(chip);
});

const formMessages = {
  booking: {
    title: 'Llamada reservada',
    body: 'Recibirás la invitación de calendario en tu correo en los próximos minutos.',
  },
  quote: {
    title: 'Solicitud de presupuesto recibida',
    body: 'Revisaré los detalles de tu proyecto y te responderé en menos de 24 horas laborables.',
  },
};

document.querySelectorAll('form[data-form]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const message = formMessages[form.dataset.form];
    if (!message) return;

    confirmationTitle.textContent = message.title;
    confirmationBody.textContent = message.body;
    confirmation.hidden = false;
  });
});
