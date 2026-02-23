function setNavActive() {
  const links = document.querySelectorAll('.admin-nav a');
  links.forEach((link) => {
    if (window.location.pathname === link.getAttribute('href')) {
      link.classList.add('active');
    }
  });
}

async function adminLogin(event) {
  event.preventDefault();
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  const result = await api.request('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });

  localStorage.setItem('abitm_admin_token', result.token);
  window.location.href = '/admin/dashboard';
}

async function hydrateSimpleList(endpoint, tableId, rowMapper) {
  const table = document.getElementById(tableId);
  if (!table) return;
  const rows = await api.request(endpoint);
  table.innerHTML = rows.map(rowMapper).join('') || '<tr><td colspan="6">No data found.</td></tr>';
}

document.addEventListener('DOMContentLoaded', () => {
  setNavActive();
  const loginForm = document.getElementById('adminLoginForm');
  if (loginForm) loginForm.addEventListener('submit', (e) => adminLogin(e).catch(alert));

  hydrateSimpleList('/api/subjects', 'subjectRows', (subject) => `
    <tr><td>${subject.name}</td><td>${subject.description || '-'}</td><td>${subject.isActive ? 'Yes' : 'No'}</td><td>${new Date(subject.createdAt).toLocaleDateString()}</td></tr>
  `).catch(() => {});

  hydrateSimpleList('/api/topics', 'topicRows', (topic) => `
    <tr><td>${topic.subjectId}</td><td>${topic.name}</td><td>${topic.weightage}%</td><td>${new Date(topic.createdAt).toLocaleDateString()}</td></tr>
  `).catch(() => {});

  hydrateSimpleList('/api/questions', 'questionRows', (q) => `
    <tr><td>${q.question}</td><td>${q.difficulty}</td><td>${q.options.join(' | ')}</td><td>${new Date(q.createdAt).toLocaleDateString()}</td></tr>
  `).catch(() => {});
});
