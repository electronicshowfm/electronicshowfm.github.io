// Midnight in Paris at the beginning of 8 December and 3 January.
const holidayStart = Date.parse('2026-12-08T00:00:00+01:00');
const holidayEnd = Date.parse('2027-01-03T00:00:00+01:00');

function updateHolidayTheme() {
  const now = Date.now();
  document.documentElement.classList.toggle('es-holidays', now >= holidayStart && now < holidayEnd);
}

updateHolidayTheme();
window.setInterval(updateHolidayTheme, 60_000);
