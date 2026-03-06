// ============================
// ALLES IN DOMCONTENTLOADED
// ============================
document.addEventListener("DOMContentLoaded", () => {

  // ============================
  // MENU TOGGLE
  // ============================
  const toggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (toggle && navLinks) {
    toggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }

  // ============================
  // CLOCK + DATE
  // ============================
  function updateClock() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateStr = now.toLocaleDateString('de-DE', options);
    const timeStr = now.toLocaleTimeString('de-DE');
    const clock = document.getElementById("clock");
    if(clock) clock.innerHTML = dateStr + " | " + timeStr;
  }
  setInterval(updateClock, 1000);
  updateClock();

  // ============================
  // TYPEWRITER EFFECT
  // ============================
  const baseText = "";
  const words = ["Product Designer"];
  const typeElement = document.getElementById("typewriter");

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    if (!typeElement) return;

    const currentWord = words[wordIndex];

    if (!isDeleting) {
      typeElement.textContent = baseText + currentWord.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === currentWord.length) setTimeout(() => isDeleting = true, 1200);
    } else {
      typeElement.textContent = baseText + currentWord.slice(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }

    setTimeout(typeEffect, isDeleting ? 80 : 120);
  }

  typeEffect();

  // ============================
  // GALLERY / SLIDER
  // ============================
 // ============================
// GALLERY / SLIDER – FIXED
// ============================
const track = document.querySelector(".gallery-track");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

if (track && next && prev) {
  const scrollStep = 300; // Breite + Abstand

  next.addEventListener("click", () => {
    track.scrollBy({ left: scrollStep, behavior: "smooth" });
  });

  prev.addEventListener("click", () => {
    track.scrollBy({ left: -scrollStep, behavior: "smooth" });
  });
}


  // ============================
  // GLOBAL CUSTOM CURSOR
  // ============================
  const cursor = document.querySelector('.cursor');
  if (cursor) {
    // Cursor folgen lassen
    document.addEventListener('mousemove', e => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });

    // Vergrößern bei Hover auf klickbare Elemente
    const interactiveElements = document.querySelectorAll('a, button');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(2)';
        cursor.style.backgroundColor = '#a855f7';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursor.style.backgroundColor = '#a855f7';
      });
    });
  }

}); // DOMContentLoaded Ende


document.addEventListener("DOMContentLoaded", () => {

  const revealElements = document.querySelectorAll(".reveal");

  if (revealElements.length === 0) return;

  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target); // فقط یک بار اجرا شود
        }
      });
    },
    {
      threshold: 0.15
    }
  );

  revealElements.forEach(el => observer.observe(el));
});



const canvas = document.getElementById("footerCanvas");
const ctx = canvas.getContext("2d");

// Text
const text = "Product Design";
let i = 0;
ctx.font = "bold 72px Poppins, sans-serif";
ctx.fillStyle = "#a855f7";

// Text-Maße berechnen
const textWidth = ctx.measureText(text).width;
const centerX = (canvas.width - textWidth) / 2;
const centerY = canvas.height / 2 + 25;

// Ball (Punkt für das I)
const dot = {
  x: canvas.width + 40,
  y: 40,
  radius: 14,
  vx: -6,
  vy: 0
};

const gravity = 0.6;
const damping = 0.7;
let dotArrived = false;

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Hintergrund
  ctx.fillStyle = "#0c0a14";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Text zeichnen
  ctx.fillStyle = "#a855f7";
  ctx.font = "bold 72px Poppins, sans-serif";
  ctx.fillText(text.substring(0,i), centerX, centerY);

  // Position vom "I" (in "Design")
  const beforeI = "Product Des";
  const iX = centerX + ctx.measureText(beforeI).width + 15; // leichte Korrektur
  const iY = centerY - 55;

  // Ball bewegen
  if(!dotArrived){
    dot.vy += gravity;
    dot.x += dot.vx;
    dot.y += dot.vy;

    // Boden
    if(dot.y + dot.radius > canvas.height){
      dot.y = canvas.height - dot.radius;
      dot.vy = -dot.vy * damping;
    }

    // Decke
    if(dot.y - dot.radius < 0){
      dot.y = dot.radius;
      dot.vy = -dot.vy * damping;
    }

    // Check: hat das "I" erreicht?
    if(i >= text.length && Math.abs(dot.x - iX) < 8 && Math.abs(dot.y - iY) < 8){
      dotArrived = true;
      dot.x = iX;
      dot.y = iY;
      dot.vx = 0;
      dot.vy = 0;
    }
  } else {
    // fixieren
    dot.x = iX;
    dot.y = iY;
  }

  // Ball zeichnen
  ctx.fillStyle = "#a855f7";
  ctx.beginPath();
  ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI*2);
  ctx.fill();
}

function writeText(){
  if(i < text.length){
    i++;
    setTimeout(writeText, 300);
  }
}

function animate(){
  draw();
  requestAnimationFrame(animate);
}

writeText();
animate();