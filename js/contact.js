// Rosaleigh — Contact page form
// Messages are sent through Formspree (https://formspree.io).
// Set your form ID in the form's action attribute in contact.html.
{
  const form = document.getElementById('contact-form');
  const err = document.getElementById('cf-err');
  const send = document.getElementById('cf-send');
  const sent = document.getElementById('cf-sent');

  form.addEventListener('submit', async e => {
    e.preventDefault();
    err.textContent = '';

    // Check required fields
    let first = null;
    form.querySelectorAll('[required]').forEach(f => {
      const bad = !f.value.trim() || (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value));
      f.setAttribute('aria-invalid', bad);
      if (bad && !first) first = f;
    });
    if (first) {
      err.textContent = 'Please complete the highlighted fields.';
      first.focus();
      return;
    }

    if (form.action.includes('YOUR_FORM_ID')) {
      err.textContent = 'This form is not connected yet. Please email us at care@rosaleigh.com.';
      return;
    }

    send.disabled = true;
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      if (!res.ok) throw new Error('Send failed');
      form.reset();
      form.hidden = true;
      sent.hidden = false;
    } catch (x) {
      err.textContent = 'Sorry, your message could not be sent. Please try again, or email us at care@rosaleigh.com.';
    } finally {
      send.disabled = false;
    }
  });

  form.addEventListener('input', e => {
    if (e.target.getAttribute('aria-invalid') === 'true') e.target.setAttribute('aria-invalid', false);
  });
}
