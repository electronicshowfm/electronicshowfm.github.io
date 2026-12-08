const allow = document.querySelector('[data-tiktok-allow]');
const revoke = document.querySelector('[data-tiktok-revoke]');
const notice = document.querySelector('[data-tiktok-notice]');
const feed = document.querySelector('[data-tiktok-feed]');
const status = document.querySelector('[data-tiktok-status]');
const posts = document.querySelectorAll('[data-post-id]');
const preferenceKey = 'es-tiktok-enabled';
let creatorScript;

function setPreference(enabled) {
  try {
    localStorage.setItem(preferenceKey, enabled ? 'yes' : 'no');
  } catch {
    // The preference still applies on this page if browser storage is disabled.
  }
}

function showTikTok(enabled) {
  allow.hidden = enabled;
  revoke.hidden = !enabled;
  notice.hidden = enabled;
  for (const post of posts) {
    const container = post.querySelector('[data-post-player]');
    container.replaceChildren();
    if (!enabled) continue;
    const player = document.createElement('iframe');
    player.src = 'https://www.tiktok.com/player/v1/' + post.dataset.postId + '?autoplay=0';
    player.title = post.querySelector('h3').textContent;
    player.loading = 'lazy';
    player.allow = 'fullscreen';
    container.append(player);
  }

  feed.replaceChildren();
  status.textContent = '';
  if (creatorScript) creatorScript.remove();
  if (!enabled) return;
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

  status.textContent = status.dataset.loading;
  creatorScript = document.createElement('script');
  creatorScript.src = 'https://www.tiktok.com/embed.js';
  creatorScript.async = true;
  creatorScript.onload = () => { status.textContent = ''; };
  creatorScript.onerror = () => { status.textContent = status.dataset.error; };
  document.head.append(creatorScript);
}

if (allow && revoke && notice && feed && status) {
  let enabled = false;
  try {
    enabled = localStorage.getItem(preferenceKey) === 'yes';
  } catch {
    // Embedded media remains off until the visitor chooses to load it.
  }
  showTikTok(enabled);
  allow.addEventListener('click', () => {
    setPreference(true);
    showTikTok(true);
    revoke.focus();
  });
  revoke.addEventListener('click', () => {
    setPreference(false);
    showTikTok(false);
    allow.focus();
    // Reload to unload the third-party script already executed in this document.
    location.reload();
  });
}
