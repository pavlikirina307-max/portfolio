// ===== Мобільне меню =====
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");
  navToggle.classList.toggle("open");
});

// Закривати меню після кліку по посиланню
document.querySelectorAll(".nav__link").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    navToggle.classList.remove("open");
  });
});

// ===== Ефект хедера при прокрутці =====
const header = document.querySelector(".header");
const toTop = document.getElementById("to-top");

window.addEventListener("scroll", () => {
  const scrolled = window.scrollY > 40;
  header.classList.toggle("scrolled", scrolled);
  toTop.classList.toggle("show", window.scrollY > 400);
  setActiveLink();
});

// Кнопка "вгору"
toTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== Активне посилання в меню =====
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav__link");

function setActiveLink() {
  const y = window.scrollY + 120;
  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");
    const link = document.querySelector(`.nav__link[href="#${id}"]`);
    if (!link) return;
    if (y >= top && y < top + height) {
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
    }
  });
}

// ===== Анімація появи елементів (Intersection Observer) =====
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        // Запустити прогрес-бари навичок
        if (entry.target.querySelector(".skill__bar")) {
          entry.target
            .querySelectorAll(".skill__bar")
            .forEach((bar) => bar.classList.add("animate"));
        }
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ===== Обробка форми =====
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !email || !message) {
    status.textContent = "Будь ласка, заповніть усі поля.";
    status.className = "form__status err";
    return;
  }
  if (!emailValid) {
    status.textContent = "Введіть коректний email.";
    status.className = "form__status err";
    return;
  }

  // Тут можна підключити відправку на сервер / пошту
  status.textContent = `Дякую, ${name}! Ваше повідомлення надіслано.`;
  status.className = "form__status ok";
  form.reset();

  setTimeout(() => {
    status.textContent = "";
    status.className = "form__status";
  }, 5000);
});

// ===== Рік у футері =====
document.getElementById("year").textContent = new Date().getFullYear();
