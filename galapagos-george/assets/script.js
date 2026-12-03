const days = [...document.querySelectorAll('#days details')];
const button = document.querySelector('#toggle');
button.hidden = false;
function sync() { button.textContent = days.every(day => day.open) ? 'Collapse all days' : 'Expand all days'; }
button.addEventListener('click', () => { const open = !days.every(day => day.open); days.forEach(day => day.open = open); sync(); });
days.forEach(day => day.addEventListener('toggle', sync));
