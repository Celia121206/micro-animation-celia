function animatePencil() {
  const path = document.getElementById("drawPath");
  const pencil = document.getElementById("pencil");

  const length = path.getTotalLength();

  path.style.strokeDasharray = length;
  path.style.strokeDashoffset = length;

  let start = null;
  const duration = 4000;

  function step(time) {
    if (!start) start = time;

    let progress = (time - start) / duration;
    if (progress > 1) progress = 1;

    // ✏️ dessin du trait
    path.style.strokeDashoffset = length * (1 - progress);

    // ✏️ position du crayon
    const point = path.getPointAtLength(length * progress);

    pencil.style.transform =
      `translate(${point.x - 30}px, ${point.y - 25}px)`;

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

animatePencil();

let currentSlide = 0;
const slides = document.querySelectorAll(".slide");

function showSlide(index) {
  slides.forEach(slide => slide.classList.remove("active"));
  slides[index].classList.add("active");
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}
function animateInfinityPlane() {
  const path = document.getElementById("infinityPath");
  const plane = document.getElementById("plane");

  const length = path.getTotalLength();

  let start = null;
  const duration = 6000;

  function step(time) {
    if (!start) start = time;

    let progress = ((time - start) % duration) / duration;

    const point = path.getPointAtLength(length * progress);

    const nextPoint = path.getPointAtLength(
      length * ((progress + 0.01) % 1)
    );

    const angle =
      Math.atan2(nextPoint.y - point.y, nextPoint.x - point.x) *
      (180 / Math.PI);

    // ⚠️ IMPORTANT : correction centrage écran
    const svg = path.ownerSVGElement;
    const rect = svg.getBoundingClientRect();

    const scaleX = rect.width / 800;
    const scaleY = rect.height / 500;

    plane.style.transform =
      `translate(${rect.left + point.x * scaleX - 40}px,
                  ${rect.top + point.y * scaleY - 40}px)
       rotate(${angle}deg)`;

    requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

animateInfinityPlane();

/* HORLOGE */
function updateClock() {
  const now = new Date();

  const sec = now.getSeconds();
  const min = now.getMinutes();
  const hr = now.getHours();

  document.querySelector(".second").style.transform =
    `rotate(${sec * 6}deg)`;

  document.querySelector(".minute").style.transform =
    `rotate(${min * 6}deg)`;

  document.querySelector(".hour").style.transform =
    `rotate(${hr * 30 + min / 2}deg)`;
}

setInterval(updateClock, 1000);
updateClock();

const path = document.getElementById("drawPath");
const pencil = document.getElementById("pencil");

// Longueur réelle du tracé
const pathLength = path.getTotalLength();

// Prépare le trait
path.style.strokeDasharray = pathLength;
path.style.strokeDashoffset = pathLength;

// Animation synchronisée
let start = null;
const duration = 4000; // 4s (comme ton animation)

function animate(time) {
  if (!start) start = time;
  let progress = (time - start) / duration;

  if (progress > 1) progress = 1;

  // Trait
  path.style.strokeDashoffset = pathLength * (1 - progress);

  // Position crayon (le long du path)
  const point = path.getPointAtLength(pathLength * progress);
  pencil.style.transform = `translate(${point.x - 40}px, ${point.y - 50}px)`;

  if (progress < 1) {
    requestAnimationFrame(animate);
  }
}

animate();