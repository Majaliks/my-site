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

// ===== Плавная прокрутка с настраиваемой скоростью =====
function smoothScrollTo(targetY, duration = 400) {   // duration — время в миллисекундах
  const startY = window.scrollY;
  const distance = targetY - startY;
  const startTime = performance.now();
  const html = document.documentElement;
  html.style.scrollBehavior = 'auto';                // отключаем замедление из CSS на время анимации

  function step(now) {
    const t = Math.min((now - startTime) / duration, 1);
    const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    window.scrollTo(0, startY + distance * ease);
    if (t < 1) requestAnimationFrame(step);
    else html.style.scrollBehavior = '';
  }
  requestAnimationFrame(step);
}

// ===== Кнопка «Вверх» =====
const topBtn = document.getElementById('scrollToTopButton');
if (topBtn) {
  window.onscroll = function () {
    topBtn.style.display = (document.documentElement.scrollTop > 20) ? 'block' : 'none';
  };
  topBtn.addEventListener('click', () => smoothScrollTo(0, 400));
}

// ===== Ссылки меню (О фотографе, Галерея) =====
document.querySelectorAll('nav a[href^="#"]:not([data-open-order])').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    smoothScrollTo(target.getBoundingClientRect().top + window.scrollY, 400);
  });
});

// ===== Капча и отправка формы =====
const form = document.querySelector('.obratnuj-zvonok');
const captchaLabel = document.getElementById('captcha-label');
const captchaInput = document.getElementById('captcha-input');
let a, b;

function newCaptcha() {
  a = Math.floor(Math.random() * 90) + 10;
  b = Math.floor(Math.random() * 90) + 10;
  captchaLabel.innerHTML = `Сколько будет ${a} + ${b}? <span>*</span>`;
  captchaInput.value = '';
}
newCaptcha();

form.addEventListener('submit', async function (e) {
  e.preventDefault();

  if (parseInt(captchaInput.value, 10) !== a + b) {
    alert('Неверный ответ. Ты глуп.');
    newCaptcha();
    return;
  }

  const btn = form.querySelector('.bot-send-mail');
  const data = new FormData(form);
  data.delete('capcha');            // ответ на капчу на почту не нужен
  btn.disabled = true;
  btn.value = 'Отправка...';

  try {
    const res = await fetch('https://formsubmit.co/ajax/gojdovv@gmail.com', {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: data
    });
    const result = await res.json();
    if (!res.ok || result.success === 'false' || result.success === false) throw new Error(result.message);
    alert('Спасибо! Заявка отправлена.');
    form.reset();
    newCaptcha();
    closeModal();
  } catch (err) {
    alert('Не удалось отправить заявку. Попробуйте позже.');
  } finally {
    btn.disabled = false;
    btn.value = 'Послать заявку';
  }
});

// ===== Окно заказа поверх сайта =====
const modal = document.getElementById('order-modal');

function openModal() {
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.documentElement.style.overflow = 'hidden';   // страница под окном не прокручивается
  setTimeout(() => form.querySelector('input[name="name"]').focus(), 50);
}
function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.documentElement.style.overflow = '';
}
document.querySelectorAll('[data-open-order]').forEach(el => {
  el.addEventListener('click', e => { e.preventDefault(); openModal(); });
});
document.getElementById('modal-close').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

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
