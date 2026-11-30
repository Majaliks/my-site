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

// ===== Проверка формы (простая капча) =====
const a = Math.floor(Math.random() * 9) + 1, b = Math.floor(Math.random() * 9) + 1;
document.getElementById('captcha-label').innerHTML = `Сколько будет ${a} + ${b}? <span>*</span>`;
document.querySelector('.obratnuj-zvonok').addEventListener('submit', function (e) {
  if (parseInt(document.getElementById('captcha-input').value, 10) !== a + b) {
    e.preventDefault();
    alert('Неверный ответ на проверочный вопрос. Попробуйте ещё раз.');
  }
});
