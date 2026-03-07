// ============================
// ALLES IN DOMCONTENTLOADED
// ============================
document.addEventListener("DOMContentLoaded", () => {

  // ============================
  // SMOOTH SCROLL (same behavior as Projekte for #about, #projects, #contact)
  // ============================
  function scrollToId(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  const scrollTargets = ["about", "projects", "contact"];
  const isIndexPage = () => {
    const p = window.location.pathname;
    return p === "/" || p === "" || p.endsWith("index.html") || p.endsWith("/");
  };
  scrollTargets.forEach((id) => {
    document.querySelectorAll(`a[href="#${id}"], a[href="index.html#${id}"]`).forEach((link) => {
      link.addEventListener("click", (e) => {
        if (isIndexPage()) {
          e.preventDefault();
          scrollToId(id);
        }
      });
    });
  });
  const hash = window.location.hash.slice(1);
  if (scrollTargets.includes(hash)) {
    requestAnimationFrame(() => { scrollToId(hash); });
  }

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
  // TYPEWRITER EFFECT (requestAnimationFrame, no lag)
  // ============================
  const typewriterText = document.getElementById("typewriter-text");
  if (typewriterText) {
    const words = ["Product Designer | UI/UX Designer"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let lastStep = 0;
    const TYPE_MS = 90;
    const DELETE_MS = 50;
    const PAUSE_AT_END_MS = 1800;
    let pauseUntil = 0;

    function typewriterTick(now) {
      requestAnimationFrame(typewriterTick);
      if (pauseUntil > 0) {
        if (now >= pauseUntil) pauseUntil = 0;
        return;
      }
      const delay = isDeleting ? DELETE_MS : TYPE_MS;
      if (now - lastStep < delay) return;
      lastStep = now;

      const word = words[wordIndex];
      if (!isDeleting) {
        charIndex++;
        typewriterText.textContent = word.slice(0, charIndex);
        if (charIndex >= word.length) {
          isDeleting = true;
          pauseUntil = now + PAUSE_AT_END_MS;
        }
      } else {
        charIndex--;
        typewriterText.textContent = word.slice(0, charIndex);
        if (charIndex <= 0) {
          isDeleting = false;
          charIndex = 0;
          wordIndex = (wordIndex + 1) % words.length;
        }
      }
    }

    requestAnimationFrame((now) => {
      lastStep = now;
      requestAnimationFrame(typewriterTick);
    });
  }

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
if (!canvas) {
  // No footer canvas on this page (e.g. 404)
} else {
const ctx = canvas.getContext("2d");
const container = canvas.parentElement;

// Logical size (drawing coordinates)
const baseWidth = 400;
const baseHeight = 150;

// Text
const text = "Product Design";
let i = 0;

// Ball (Punkt für das I) – values in logical 400x150 space
const dot = {
  x: baseWidth + 40,
  y: 40,
  radius: 14,
  vx: -6,
  vy: 0
};

const gravity = 0.6;
const damping = 0.7;
let dotArrived = false;

function resizeCanvas() {
  if (!container) return;
  const w = Math.max(200, Math.min(container.clientWidth, baseWidth));
  const scale = w / baseWidth;
  canvas.width = w;
  canvas.height = baseHeight * scale;
}

function draw() {
  const scale = canvas.width / baseWidth;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.scale(scale, scale);

  // Hintergrund (logical size)
  ctx.fillStyle = "#0c0a14";
  ctx.fillRect(0, 0, baseWidth, baseHeight);

  // Text zeichnen
  ctx.fillStyle = "#a855f7";
  ctx.font = "bold 72px Poppins, sans-serif";
  const textWidth = ctx.measureText(text.substring(0, i)).width;
  const centerX = (baseWidth - ctx.measureText(text).width) / 2;
  const centerY = baseHeight / 2 + 25;
  ctx.fillText(text.substring(0, i), centerX, centerY);

  // Position vom "I" (in "Design")
  const beforeI = "Product Des";
  const iX = centerX + ctx.measureText(beforeI).width + 15;
  const iY = centerY - 55;

  // Ball bewegen
  if (!dotArrived) {
    dot.vy += gravity;
    dot.x += dot.vx;
    dot.y += dot.vy;

    if (dot.y + dot.radius > baseHeight) {
      dot.y = baseHeight - dot.radius;
      dot.vy = -dot.vy * damping;
    }
    if (dot.y - dot.radius < 0) {
      dot.y = dot.radius;
      dot.vy = -dot.vy * damping;
    }
    if (i >= text.length && Math.abs(dot.x - iX) < 8 && Math.abs(dot.y - iY) < 8) {
      dotArrived = true;
      dot.x = iX;
      dot.y = iY;
      dot.vx = 0;
      dot.vy = 0;
    }
  } else {
    dot.x = iX;
    dot.y = iY;
  }

  ctx.fillStyle = "#a855f7";
  ctx.beginPath();
  ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
  ctx.fill();
}

function writeText() {
  if (i < text.length) {
    i++;
    setTimeout(writeText, 300);
  }
}

function animate() {
  draw();
  requestAnimationFrame(animate);
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);
writeText();
animate();
}