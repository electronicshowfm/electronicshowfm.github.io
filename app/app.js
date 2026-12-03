'use strict';

const tabs = ['ecouter', 'radio', 'univers'];
const navigation = document.querySelectorAll('nav a');
function showTab() {
  const requested = location.hash.slice(1);
  const tab = tabs.includes(requested) ? requested : 'ecouter';
  for (const id of tabs) document.getElementById(id).hidden = id !== tab;
  for (const link of navigation) {
    if (link.hash === '#' + tab) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('hashchange', showTab);
showTab();

const title = document.getElementById('episode');
const cover = document.getElementById('cover');
const label = document.getElementById('episode-label');
const player = document.getElementById('player');
const play = document.getElementById('play');
const external = document.getElementById('external');
const status = document.getElementById('status');
const episodeKey = /^\/FlorianMallet\/[a-z\d][a-z\d_-]*\/$/i;
const requestedKey = new URLSearchParams(location.search).get('mix');

function showEpisode(key, show, linked) {
  label.textContent = linked ? 'Mix sélectionné' : 'Dernier mix';
  title.textContent = show?.name || 'Electronic Show';
  if (show?.pictures?.large) cover.src = show.pictures.large;
  external.href = 'https://www.mixcloud.com' + key;
  play.onclick = () => {
    const frame = document.createElement('iframe');
    frame.title = 'Lecteur Mixcloud Electronic Show';
    frame.src = 'https://www.mixcloud.com/widget/iframe/?hide_cover=1&light=0&feed=' + encodeURIComponent(key);
    player.replaceChildren(frame);
    play.hidden = true;
  };
  play.hidden = false;
}

async function loadEpisodes() {
  const linked = episodeKey.test(requestedKey || '');
  if (linked) showEpisode(requestedKey, null, true);
  try {
    const response = await fetch('https://api.mixcloud.com/FlorianMallet/cloudcasts/?limit=24');
    if (!response.ok) throw new Error('Mixcloud indisponible');
    const shows = (await response.json()).data.filter(show => episodeKey.test(show.key));
    if (!shows.length) throw new Error('Aucun mix trouvé');
    if (linked) {
      const match = shows.find(show => show.key.toLowerCase() === requestedKey.toLowerCase());
      if (match) {
        title.textContent = match.name;
        if (match.pictures?.large) cover.src = match.pictures.large;
      }
    } else showEpisode(shows[0].key, shows[0], false);

    const archive = document.getElementById('archive');
    for (const show of shows.filter(show => show.key.toLowerCase() !== (linked ? requestedKey : shows[0].key).toLowerCase())) {
      const row = document.createElement('li');
      const link = document.createElement('a');
      link.href = './?mix=' + encodeURIComponent(show.key) + '#ecouter';
      link.textContent = show.name;
      row.dataset.category = /\bBFR\b|\bBFR\d/i.test(show.name) ? 'bfr' : /\bguest\b|freirad|freifenster/i.test(show.name) ? 'guest' : 'es';
      row.append(link);
      archive.append(row);
    }
    const filter = document.getElementById("archive-filter");
    filter.addEventListener("change", () => {
      for (const row of archive.children) row.hidden = filter.value !== "tous" && row.dataset.category !== filter.value;
      document.getElementById("archive-empty").hidden = Array.from(archive.children).some(row => !row.hidden);
    });
  } catch {
    status.textContent = 'Le catalogue intégré est indisponible. Le lien Mixcloud reste accessible.';
  }
}

async function loadBroadcasts() {
  const host = document.getElementById('broadcasts');
  try {
    const response = await fetch('./radio.json');
    if (!response.ok) throw new Error('Agenda indisponible');
    const broadcasts = (await response.json()).filter(item => Date.parse(item.end) > Date.now());
    broadcasts.sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
    if (!broadcasts.length) host.textContent = 'Aucune prochaine diffusion confirmée dans l’agenda.';
    const format = new Intl.DateTimeFormat('fr-FR', {dateStyle: 'full', timeStyle: 'short'});
    for (const item of broadcasts) {
      const row = document.createElement('article');
      row.className = 'card';
      const name = document.createElement('h2');
      name.textContent = item.station;
      const details = document.createElement('p');
      details.textContent = item.mix + ' · ' + format.format(new Date(item.start)) + ' (heure locale)';
      const link = document.createElement('a');
      link.href = item.url;
      link.textContent = 'Écouter la radio';
      row.append(name, details, link);
      host.append(row);
    }
  } catch {
    host.textContent = 'Agenda temporairement indisponible.';
  }
}
loadEpisodes();
loadBroadcasts();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});

async function loadStations() {
  const host = document.getElementById('stations');
  try {
    const response = await fetch('./stations.json');
    if (!response.ok) throw new Error('Annuaire indisponible');
    const stations = await response.json();
    for (const [station, url, format] of stations) {
      const row = document.createElement('li');
      const link = document.createElement('a');
      link.href = url;
      link.textContent = station;
      const detail = document.createElement('small');
      detail.textContent = format;
      link.append(detail);
      row.append(link);
      host.append(row);
    }
  } catch {
    const row = document.createElement('li');
    row.textContent = 'Annuaire temporairement indisponible.';
    host.append(row);
  }
}
loadStations();

