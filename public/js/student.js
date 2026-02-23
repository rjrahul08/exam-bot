async function loadSubjects() {
  const subjectSelect = document.getElementById('subjectId');
  if (!subjectSelect) return;

  const subjects = await api.request('/api/subjects?activeOnly=true');
  subjectSelect.innerHTML = '<option value="">Select Subject</option>' + subjects
    .map((subject) => `<option value="${subject._id}">${subject.name}</option>`)
    .join('');
}

async function startExam(event) {
  event.preventDefault();
  const subjectId = document.getElementById('subjectId').value;
  const totalQuestions = Number(document.getElementById('totalQuestions').value);
  if (!subjectId || totalQuestions < 1) return;

  const payload = await api.request('/api/exams/generate', {
    method: 'POST',
    body: JSON.stringify({ subjectId, totalQuestions })
  });

  sessionStorage.setItem('abitm_current_exam', JSON.stringify(payload));
  window.location.href = '/exam/attempt';
}

function renderAttemptPage() {
  const root = document.getElementById('examAttemptRoot');
  if (!root) return;

  const exam = JSON.parse(sessionStorage.getItem('abitm_current_exam') || '{}');
  if (!exam.questions?.length) {
    root.innerHTML = '<p>No active exam found. Please start again.</p>';
    return;
  }

  root.innerHTML = `<form id="attemptForm">${exam.questions.map((q, idx) => `
    <div class="card question-item">
      <p><strong>Q${idx + 1}.</strong> ${q.question}</p>
      <div class="options">
        ${q.options.map((opt, i) => `
          <label class="option-label">
            <input type="radio" name="${q._id}" value="${i}" required>
            <span>${opt}</span>
          </label>
        `).join('')}
      </div>
    </div>
  `).join('')}<button type="submit">Submit Exam</button></form>`;

  document.getElementById('attemptForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const answers = Object.fromEntries(formData.entries());

    const result = await api.request('/api/exams/submit', {
      method: 'POST',
      body: JSON.stringify({
        subjectId: exam.subjectId,
        questionIds: exam.questions.map((q) => q._id),
        answers
      })
    });

    sessionStorage.setItem('abitm_exam_result', JSON.stringify(result));
    window.location.href = '/exam/result';
  });
}

function renderResultPage() {
  const root = document.getElementById('resultRoot');
  if (!root) return;
  const result = JSON.parse(sessionStorage.getItem('abitm_exam_result') || '{}');

  if (!result.attemptId) {
    root.innerHTML = '<p>No result available. Complete an exam first.</p>';
    return;
  }

  root.innerHTML = `
    <div class="card">
      <h2 class="page-title">Exam Result</h2>
      <p class="result-score">${result.score} / ${result.total}</p>
      <p>Percentage: <strong>${result.percentage}%</strong></p>
      <a href="/exam"><button>Attempt Another Subject</button></a>
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  loadSubjects().catch(console.error);
  const form = document.getElementById('examStartForm');
  if (form) form.addEventListener('submit', startExam);
  renderAttemptPage();
  renderResultPage();
});
