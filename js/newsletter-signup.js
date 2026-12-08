const newsletter = document.querySelector('.social-newsletter');

if (newsletter) {
  const button = newsletter.querySelector('button[type="submit"]');
  const message = newsletter.querySelector('#newsletter-note');
  newsletter.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    button.disabled = true;
    try {
      const response = await fetch(newsletter.action, {
        method: 'POST',
        body: new URLSearchParams(new FormData(newsletter)),
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error('Brevo rejected the submission');
      newsletter.reset();
      message.textContent = message.dataset.success;
    } catch {
      message.textContent = message.dataset.error;
    } finally {
      button.disabled = false;
    }
  });
}
