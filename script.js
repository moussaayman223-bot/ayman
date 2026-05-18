// ── Theme Toggle ──────────────────────────────────
const themeBtn = document.getElementById('themeBtn');
const html = document.documentElement;

themeBtn.addEventListener('click', () => {
  const isDark = html.dataset.theme === 'dark';
  html.dataset.theme = isDark ? 'light' : 'dark';
  themeBtn.textContent = isDark ? '🌙' : '☀️';
});

// ── Typewriter ────────────────────────────────────
const roles = ['Front-End Developer.', 'UI/UX Designer.', 'Creative Coder.', 'Problem Solver.'];
let ri = 0, ci = 0, deleting = false;
const tw = document.getElementById('typewriter');

function type() {
  const current = roles[ri];
  tw.textContent = deleting ? current.slice(0, ci--) : current.slice(0, ci++);
  let delay = deleting ? 60 : 100;
  if (!deleting && ci > current.length) { delay = 1800; deleting = true; }
  else if (deleting && ci < 0) { deleting = false; ri = (ri + 1) % roles.length; ci = 0; delay = 400; }
  setTimeout(type, delay);
}
type();

// ── Smooth Scroll ─────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ── Scroll Reveal ─────────────────────────────────
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 100);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => observer.observe(el));

// ── To-Do List ────────────────────────────────────
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTask');
const taskList = document.getElementById('taskList');
const emptyMsg = document.getElementById('emptyMsg');

function updateEmpty() {
  emptyMsg.style.display = taskList.children.length ? 'none' : 'block';
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) { taskInput.focus(); return; }

  const li = document.createElement('li');
  const span = document.createElement('span');
  span.textContent = text;

  const del = document.createElement('button');
  del.textContent = '✕';
  del.setAttribute('aria-label', 'Delete task');
  del.addEventListener('click', () => {
    li.style.opacity = '0';
    li.style.transform = 'translateX(20px)';
    li.style.transition = 'all .25s ease';
    setTimeout(() => { li.remove(); updateEmpty(); }, 250);
  });

  li.appendChild(span);
  li.appendChild(del);
  taskList.appendChild(li);
  taskInput.value = '';
  taskInput.focus();
  updateEmpty();
}

addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keydown', e => { if (e.key === 'Enter') addTask(); });
updateEmpty();
