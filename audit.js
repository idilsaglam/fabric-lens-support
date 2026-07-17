const form = document.getElementById('audit-request-form');
const linksField = document.getElementById('audit-links');
const count = document.getElementById('audit-link-count');
const status = document.getElementById('audit-form-status');
const parsedLinks = () => [...new Set(linksField.value.split(/\n+/).map((value) => value.trim()).filter(Boolean))];

linksField.addEventListener('input', () => {
  const links = parsedLinks();
  count.textContent = `${links.length} of 10 links`;
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  status.textContent = '';
  const links = parsedLinks();
  if (!form.reportValidity()) return;
  if (!links.length || links.length > 10) {
    status.textContent = 'Include between one and ten product links.';
    linksField.focus();
    return;
  }
  const invalid = links.find((value) => {
    try { return !['http:', 'https:'].includes(new URL(value).protocol); } catch { return true; }
  });
  if (invalid) {
    status.textContent = `This is not a valid HTTP or HTTPS link: ${invalid}`;
    linksField.focus();
    return;
  }
  const body = [
    'Fabric Lens €49 shortlist audit request', '',
    `Name: ${document.getElementById('audit-name').value.trim()}`,
    `Reply email: ${document.getElementById('audit-email').value.trim()}`,
    `Priority: ${document.getElementById('audit-priority').value}`, '',
    'Non-negotiables:', document.getElementById('audit-rules').value.trim() || 'None provided', '',
    'Product links:', ...links.map((value, index) => `${index + 1}. ${value}`), '',
    'Decision context:', document.getElementById('audit-context').value.trim() || 'None provided', '',
    'I understand this is evidence organization, not textile or sustainability certification.',
  ].join('\n');
  window.location.href = `mailto:idil.saglam@makepad.fr?subject=${encodeURIComponent('Fabric Lens €49 shortlist audit request')}&body=${encodeURIComponent(body)}`;
  status.textContent = 'Your email client should open with the request. Review it before sending.';
});
