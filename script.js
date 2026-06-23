const demoBtn = document.querySelector('#demoBtn');
const updates = document.querySelector('#updates');
const variants = [
  ['Work order: Replaced compressor and verified cooling cycle.', 'Parts: Add capacitor to replenishment list.', 'Customer: Send ductwork quote follow-up.', 'Photos: Capture and tag equipment plate.'],
  ['Work order: Cleared condensate line and tested drain pan.', 'Parts: 3/4 inch PVC coupling used.', 'Customer: Explain maintenance plan option.', 'Follow-up: Schedule seasonal check in 90 days.'],
  ['Work order: Replaced blower motor and checked airflow.', 'Parts: Filter replacement recommended.', 'Customer: Send comfort balancing quote.', 'Photos: Attach serial plate and before/after shot.']
];
let i = 0;
demoBtn?.addEventListener('click', () => {
  i = (i + 1) % variants.length;
  updates.innerHTML = variants[i].map(item => `<li><b>${item.split(':')[0]}:</b>${item.substring(item.indexOf(':') + 1)}</li>`).join('');
  demoBtn.textContent = 'Structured ✓ try another';
});
