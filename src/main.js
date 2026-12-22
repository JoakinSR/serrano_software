const form = document.getElementById('contact-form');
const status = document.getElementById('contact-form-status');

if (form && status) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton ? submitButton.textContent.trim() : '';

    status.className = 'form-status';
    status.textContent = 'Enviando solicitud...';
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = 'Enviando...';
    }

    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        form.reset();
        status.className = 'form-status form-status--success';
        status.textContent = 'Solicitud enviada correctamente. Te responderé en menos de 24 horas laborables.';
      } else {
        let message = 'No se pudo enviar el formulario. Inténtalo de nuevo o escribe a hola@softwarebyia.dev.';
        try {
          const data = await response.json();
          if (data && Array.isArray(data.errors) && data.errors.length > 0) {
            message = data.errors.map((error) => error.message).join(' ');
          }
        } catch (_) {
          // Ignore JSON parse errors and use fallback message.
        }
        status.className = 'form-status form-status--error';
        status.textContent = message;
      }
    } catch (_) {
      status.className = 'form-status form-status--error';
      status.textContent = 'Error de conexión. Revisa tu red e inténtalo de nuevo.';
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = originalText || 'Enviar solicitud';
      }
    }
  });
}
