// Midnight in Paris at the beginning of 8 December and 3 January.
const holidayStart = Date.parse('2026-12-08T00:00:00+01:00');
const holidayEnd = Date.parse('2027-01-03T00:00:00+01:00');
let holidayDecor;

function createHolidayDecor() {
  const consolePanel = document.querySelector('.console');
  if (!consolePanel) return;

  const decor = document.createElement('div');
  decor.className = 'holiday-decor';
  decor.setAttribute('aria-hidden', 'true');

  const garland = document.createElement('div');
  garland.className = 'holiday-garland';
  for (let strand = 0; strand < 3; strand++) {
    const branch = document.createElement('div');
    branch.className = 'holiday-garland__strand';
    for (let index = 0; index < 17; index++) {
      const bulb = document.createElement('i');
      const position = index / 16;
      bulb.style.left = (position * 100) + '%';
      bulb.style.top = (Math.sin(Math.PI * position) ** 0.75 * 100) + '%';
      branch.append(bulb);
    }
    garland.append(branch);
  }
  decor.append(garland);

  for (const kind of ['santa', 'tree']) {
    const prop = document.createElement('div');
    prop.className = 'holiday-prop holiday-prop--' + kind;
    decor.append(prop);
  }
  const snow = document.createElement('div');
  snow.className = 'holiday-snow';
  decor.append(snow);
  consolePanel.prepend(decor);
  return decor;
}

function updateHolidayTheme() {
  const now = Date.now();
  const active = now >= holidayStart && now < holidayEnd;
  document.documentElement.classList.toggle('es-holidays', active);
  if (active && !holidayDecor) holidayDecor = createHolidayDecor();
  if (!active && holidayDecor) {
    holidayDecor.remove();
    holidayDecor = undefined;
  }
}

updateHolidayTheme();
window.setInterval(updateHolidayTheme, 60_000);
