const modal = document.querySelector('#modal');
const toast = document.querySelector('#toast');
document.querySelector('#today').textContent = new Intl.DateTimeFormat(undefined, { weekday:'short',day:'numeric',month:'short',year:'numeric' }).format(new Date());
const open = () => modal.classList.remove('hidden');
const close = () => modal.classList.add('hidden');
document.querySelector('#addVisit').addEventListener('click', open);
document.querySelector('#closeModal').addEventListener('click', close);
document.querySelector('#cancel').addEventListener('click', close);
modal.addEventListener('click', e => { if (e.target === modal) close(); });
function showToast(text) { toast.textContent=text; toast.classList.remove('hidden'); setTimeout(()=>toast.classList.add('hidden'),3200); }
document.querySelector('#visitForm').addEventListener('submit', e => {
  e.preventDefault();
  const id = document.querySelector('#regNo').value.trim().toUpperCase();
  if (!/^[A-Z0-9-]{5,20}$/.test(id)) { document.querySelector('#regNo').setCustomValidity('Enter a valid registration number, for example 24MIS1047.'); document.querySelector('#regNo').reportValidity(); return; }
  document.querySelector('#regNo').setCustomValidity('');
  close(); e.target.reset(); showToast('Preview only: connect the secure database to save this visit.');
});
document.querySelector('#regNo').addEventListener('input', e => e.target.setCustomValidity(''));
document.querySelector('#lookup').addEventListener('click', () => {
 const id=document.querySelector('#patientId').value.trim().toUpperCase();
 const out=document.querySelector('#historyResult');
 if (!id) { out.textContent='Enter a registration number to look up the patient’s visit history.'; return; }
 if (!/^[A-Z0-9-]{5,20}$/.test(id)) { out.textContent='Check the registration number format. Example: 24MIS1047'; return; }
 out.innerHTML=`<b>${id}</b> · Visit history window: last 6 months minimum <div class="footnote">No saved records in this dashboard preview. Once connected, visits for this registration number will appear here.</div>`;
});
document.querySelector('#logout').addEventListener('click',()=>showToast('Preview sign out. Server-side authentication will be added before real use.'));
