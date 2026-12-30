const toast = document.querySelector('#toast');
 document.querySelector('#today').textContent = new Intl.DateTimeFormat(undefined, { weekday:'short',day:'numeric',month:'short',year:'numeric' }).format(new Date());
function showToast(text) { toast.textContent=text; toast.classList.remove('hidden'); setTimeout(()=>toast.classList.add('hidden'),3200); }
document.querySelector('#lookup').addEventListener('click', () => {
 const id=document.querySelector('#patientId').value.trim().toUpperCase();
 const out=document.querySelector('#historyResult');
 if (!id) { out.textContent='Enter a registration number to look up the patient’s visit history.'; return; }
 if (!/^[A-Z0-9-]{5,20}$/.test(id)) { out.textContent='Check the registration number format. Example: 24MIS1047'; return; }
 out.innerHTML=`<b>${id}</b> · Visit history window: last 6 months minimum <div class="footnote">No saved records in this dashboard preview. Once connected, visits for this registration number will appear here.</div>`;
});
document.querySelector('#logout').addEventListener('click',()=>showToast('Preview sign out. Server-side authentication will be added before real use.'));
