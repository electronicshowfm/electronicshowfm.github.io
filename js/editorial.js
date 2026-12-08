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

const newsletterFrame = document.querySelector('[data-newsletter-frame]');
if (newsletterFrame && /^https:\/\/[a-z0-9-]+\.sibforms\.com\/serve\//i.test(window.esNewsletterFormUrl || '')) {
  const signupUrl = new URL(window.esNewsletterFormUrl);
  signupUrl.pathname = '/v2' + signupUrl.pathname;
  newsletterFrame.src = signupUrl.href;
  newsletterFrame.hidden = false;
}

document.querySelectorAll('[data-post-id]').forEach((post) => {
  const button = post.querySelector('[data-play-post]');
  const container = post.querySelector('[data-post-player]');
  if (!button || !container) return;
  button.hidden = false;
  button.addEventListener('click', () => {
    const player = document.createElement('iframe');
    player.src = 'https://www.tiktok.com/player/v1/' + post.dataset.postId + '?autoplay=0';
    player.title = post.querySelector('h3').textContent;
    player.allow = 'fullscreen';
    container.append(player);
    button.disabled = true;
    player.tabIndex = 0;
    player.focus();
  }, { once: true });
});
