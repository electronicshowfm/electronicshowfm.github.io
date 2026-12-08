const loadTikTok = document.querySelector('[data-load-tiktok]');
const feed = document.querySelector('[data-tiktok-feed]');
const status = document.querySelector('[data-tiktok-status]');

if (loadTikTok && feed && status) {
  loadTikTok.hidden = false;
  loadTikTok.addEventListener('click', () => {
    loadTikTok.disabled = true;
    status.textContent = status.dataset.loading;

    const profile = 'https://www.tiktok.com/@electronicshowfm';
    const embed = document.createElement('blockquote');
    embed.className = 'tiktok-embed';
    embed.cite = profile;
    embed.dataset.uniqueId = 'electronicshowfm';
    embed.dataset.embedType = 'creator';

    const section = document.createElement('section');
    const link = document.createElement('a');
    link.href = profile;
    link.textContent = '@electronicshowfm';
    section.append(link);
    embed.append(section);
    feed.append(embed);

    const script = document.createElement('script');
    script.src = 'https://www.tiktok.com/embed.js';
    script.async = true;
    script.onload = () => { status.textContent = ''; };
    script.onerror = () => {
      status.textContent = status.dataset.error;
      feed.replaceChildren();
      script.remove();
      loadTikTok.disabled = false;
    };
    document.head.append(script);
  });
}

const signup = document.querySelector('[data-newsletter-link]');
if (signup && /^https:\/\//.test(window.esNewsletterFormUrl || '')) {
  signup.href = window.esNewsletterFormUrl;
  signup.hidden = false;
  document.querySelector('[data-newsletter-pending]').hidden = true;
}

const newsletterFrame = document.querySelector('[data-newsletter-frame]');
if (newsletterFrame && /^https:\/\/[a-z0-9-]+\.sibforms\.com\/serve\//i.test(window.esNewsletterFormUrl || '')) {
  const signupUrl = new URL(window.esNewsletterFormUrl);
  const fallback = document.querySelector('[data-newsletter-fallback]');
  if (fallback) fallback.href = signupUrl.href;
  signupUrl.pathname = '/v2' + signupUrl.pathname;
  newsletterFrame.src = signupUrl.href;
  newsletterFrame.hidden = false;
}
