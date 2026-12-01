// ===== Слайдер =====
const slider = document.querySelector('.slider');
const prevButton = document.querySelector('.prev-button');
const nextButton = document.querySelector('.next-button');
const dotsBox = document.querySelector('.dots');
const slides = Array.from(slider.querySelectorAll('img'));
const slideCount = slides.length;
let slideIndex = 0;
let timer;

slides.forEach((_, i) => {
  const dot = document.createElement('span');
  dot.addEventListener('click', () => { slideIndex = i; updateSlider(); restartAuto(); });
  dotsBox.appendChild(dot);
});

prevButton.addEventListener('click', () => { showPreviousSlide(); restartAuto(); });
nextButton.addEventListener('click', () => { showNextSlide(); restartAuto(); });

function showPreviousSlide() {
  slideIndex = (slideIndex - 1 + slideCount) % slideCount;
  updateSlider();
}
function showNextSlide() {
  slideIndex = (slideIndex + 1) % slideCount;
  updateSlider();
}
function updateSlider() {
  slider.style.transform = `translateX(-${slideIndex * 100}%)`;
  Array.from(dotsBox.children).forEach((d, i) => d.classList.toggle('active', i === slideIndex));
}
function restartAuto() {
  clearInterval(timer);
  timer = setInterval(showNextSlide, 5000);
}
updateSlider();
restartAuto();

// ===== Полноэкранный просмотр =====
function openFullscreenImage(element) {
  document.getElementById('fullscreen-image').src = element.src;
  document.getElementById('fullscreen-container').style.display = 'block';
}
function closeFullscreenImage() {
  document.getElementById('fullscreen-container').style.display = 'none';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeFullscreenImage(); });
document.getElementById('fullscreen-container').addEventListener('click', e => {
  if (e.target.id === 'fullscreen-container') closeFullscreenImage();
});

// ===== Кнопка «Вверх» =====
window.onscroll = function () { scrollFunction(); };
function scrollFunction() {
  const btn = document.getElementById('scrollToTopButton');
  btn.style.display = (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) ? 'block' : 'none';
}
document.getElementById('scrollToTopButton').addEventListener('click', scrollToTop);
function scrollToTop() {
  const scrollStep = -window.scrollY / 15;
  const scrollInterval = setInterval(function () {
    if (window.scrollY > 0) window.scrollBy(0, scrollStep);
    else clearInterval(scrollInterval);
  }, 15);
}

// ===== Кнопка «Вверх» =====
const topBtn = document.getElementById('scrollToTopButton');
if (topBtn) {
  window.onscroll = function () {
    topBtn.style.display = (document.documentElement.scrollTop > 20) ? 'block' : 'none';
  };
  topBtn.addEventListener('click', scrollToTop);
}
function scrollToTop() {
  const scrollStep = -window.scrollY / 15;
  const scrollInterval = setInterval(function () {
    if (window.scrollY > 0) window.scrollBy(0, scrollStep);
    else clearInterval(scrollInterval);
  }, 15);
}

// ===== Проверка формы (простая капча) =====
const a = Math.floor(Math.random() * 90) + 10, b = Math.floor(Math.random() * 90) + 10;
document.getElementById('captcha-label').innerHTML = `Сколько будет ${a} + ${b}? <span>*</span>`;
document.querySelector('.obratnuj-zvonok').addEventListener('submit', function (e) {
  if (parseInt(document.getElementById('captcha-input').value, 10) !== a + b) {
    e.preventDefault();
    alert('Неверный ответ. Ты глуп.');
  }
});

// ===== Переключение темы =====
const themeBtn = document.getElementById('theme-toggle');
const root = document.documentElement;

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  themeBtn.textContent = theme === 'dark' ? '🌙' : '☀️';
  try { localStorage.setItem('theme', theme); } catch (e) {}
}

// сохранённая тема, иначе — как в настройках системы
let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}
const systemLight = window.matchMedia('(prefers-color-scheme: light)').matches;
applyTheme(saved || (systemLight ? 'light' : 'dark'));

themeBtn.addEventListener('click', () => {
  applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});