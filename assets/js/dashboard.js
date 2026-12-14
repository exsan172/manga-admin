/** Fixed sample values for the dashboard period controls. */
const chartPeriods = {
  month: {
    total: '$128,430',
    label: 'revenue this month · demo data',
    path: 'M35 145L115 120 195 132 275 70 355 87 435 37 515 48 595 15',
    ticks: ['01 Dec', '05 Dec', '10 Dec', '15 Dec', '20 Dec', '25 Dec', '30 Dec'],
  },
  week: {
    total: '$32,180',
    label: 'revenue this week · demo data',
    path: 'M35 150L115 143 195 105 275 120 355 65 435 90 515 45 595 65',
    ticks: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  },
};

function updateRevenueChart(selectedButton) {
  const period = chartPeriods[selectedButton.dataset.period];
  if (!period) return;

  document.querySelectorAll('[data-period]').forEach((button) => {
    const isActive = button === selectedButton;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });

  document.getElementById('chartTotal').textContent = period.total;
  document.getElementById('chartLabel').textContent = period.label;
  document.getElementById('chartPath').setAttribute('d', period.path);
  document.querySelector('.chart-area').setAttribute('d', `${period.path}V160H35Z`);
  document.querySelectorAll('[data-chart-tick]').forEach((tick, index) => {
    tick.textContent = period.ticks[index];
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-period]').forEach((button) => {
    button.addEventListener('click', () => updateRevenueChart(button));
  });
});
