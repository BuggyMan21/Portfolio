// Custom cursor
const cursor = document.getElementById("cursor");
const ring = document.getElementById("cursor-ring");
let mx = 0;
let my = 0;
let rx = 0;
let ry = 0;

document.addEventListener("mousemove", (e) => {
  mx = e.clientX;
  my = e.clientY;
  cursor.style.left = `${mx}px`;
  cursor.style.top = `${my}px`;
});

function animateRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = `${rx}px`;
  ring.style.top = `${ry}px`;
  requestAnimationFrame(animateRing);
}
animateRing();

document.querySelectorAll("a, button, .game-card").forEach((el) => {
  el.addEventListener("mouseenter", () => {
    cursor.style.width = "18px";
    cursor.style.height = "18px";
    ring.style.width = "50px";
    ring.style.height = "50px";
  });
  el.addEventListener("mouseleave", () => {
    cursor.style.width = "10px";
    cursor.style.height = "10px";
    ring.style.width = "36px";
    ring.style.height = "36px";
  });
});

// Scroll reveal
const reveals = document.querySelectorAll(".reveal");
const obs = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add("visible");
        // Animate skill bars if inside this element
        entry.target.querySelectorAll(".skill-bar-fill").forEach((bar) => {
          bar.style.width = `${bar.dataset.w}%`;
        });
      }, 80);
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

reveals.forEach((el) => obs.observe(el));

// Stagger reveals in sequence for visible items on load
setTimeout(() => {
  document.querySelectorAll(".reveal:not(.visible)").forEach((el, i) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      setTimeout(() => {
        el.classList.add("visible");
        el.querySelectorAll(".skill-bar-fill").forEach((bar) => {
          bar.style.width = `${bar.dataset.w}%`;
        });
      }, i * 120);
    }
  });
}, 200);

// Smooth active nav
const sections = ["hero", "games", "skills", "about", "contact"];
const navLinks = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", () => {
  const y = window.scrollY + 200;
  sections.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (y >= el.offsetTop && y < el.offsetTop + el.offsetHeight) {
      navLinks.forEach((a) => {
        a.style.color = a.getAttribute("href") === `#${id}` ? "var(--accent)" : "var(--muted)";
      });
    }
  });
});
