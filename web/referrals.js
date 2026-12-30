const form = document.querySelector('#referralForm');
const rows = document.querySelector('#referralRows');
const now = new Date();
form.elements.date.value = [now.getFullYear(), String(now.getMonth()+1).padStart(2,'0'), String(now.getDate()).padStart(2,'0')].join('-');
form.elements.time.value = String(now.getHours()).padStart(2,'0') + ':' + String(now.getMinutes()).padStart(2,'0');
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const row = document.createElement('tr');
  for (const value of [data.get('studentName'), data.get('registration').trim().toUpperCase(), data.get('date')+' '+data.get('time'), data.get('hospital'), data.get('ambulance'), data.get('driver'), data.get('phone'), data.get('purpose')]) {
    const cell = document.createElement('td'); cell.textContent = value || '—'; row.append(cell);
  }
  rows.prepend(row); document.querySelector('#emptyReferrals').hidden = true;
  form.reset(); document.querySelector('.referral-list').scrollIntoView({behavior:'smooth'});
});
