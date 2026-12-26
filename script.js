const EMAIL = "hamzaeweb@gmail.com";
const $ = (s) => document.querySelector(s);
const all = (s) => document.querySelectorAll(s);
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

$("#year").textContent = new Date().getFullYear();

// header and scroll progress bar
const nav = $(".nav"), bar = $(".progress");
function onScroll() {
  nav.classList.toggle("scrolled", scrollY > 20);
  bar.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`;
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// mobile menu
const burger = $(".burger");
const setMenu = (open) => { nav.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); };
burger.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
all(".nav nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

// reveal on scroll, one after another within a group
const io = new IntersectionObserver((entries) => {
  entries.filter((e) => e.isIntersecting).forEach((e, i) => {
    setTimeout(() => e.target.classList.add("in"), i * 110);
    io.unobserve(e.target);
  });
}, { threshold: 0.12 });
all(".rv").forEach((el) => io.observe(el));

// hero slideshow
const slides = all(".slide");
let current = 0;
if (!still) setInterval(() => {
  slides[current].classList.remove("on");
  current = (current + 1) % slides.length;
  slides[current].classList.add("on");
}, 3800);

// soft light that follows the pointer on service cards
all(".card").forEach((card) => card.addEventListener("pointermove", (e) => {
  const r = card.getBoundingClientRect();
  card.style.setProperty("--x", `${e.clientX - r.left}px`);
  card.style.setProperty("--y", `${e.clientY - r.top}px`);
}));

// contact form opens the visitor's email app
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(d.get("subject"))}&body=${encodeURIComponent(`${d.get("message")}\n\n${d.get("name")}\n${d.get("email")}`)}`;
  $("#formStatus").textContent = `Your email app should open. If it doesn't, write to ${EMAIL}.`;
});
