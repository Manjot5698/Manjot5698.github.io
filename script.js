const root = document.documentElement;
const themeToggle = document.querySelector("#themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");
const preferredTheme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

function setTheme(theme) {
  root.dataset.bsTheme = theme;
  localStorage.setItem("portfolio-theme", theme);
  themeToggle.innerHTML = `<i class="bi bi-${theme === "dark" ? "sun" : "moon-stars"}"></i>`;
}

setTheme(savedTheme || preferredTheme);

themeToggle.addEventListener("click", () => {
  setTheme(root.dataset.bsTheme === "dark" ? "light" : "dark");
});

document.querySelector("#year").textContent = new Date().getFullYear();

document.querySelectorAll(".navbar-collapse .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    bootstrap.Collapse.getOrCreateInstance(document.querySelector("#navbarNav")).hide();
  });
});

document.querySelector("#contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.querySelector("#formStatus");

  if (!form.checkValidity()) {
    form.reportValidity();
    status.textContent = "Please fix the highlighted fields.";
    return;
  }

  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

  status.textContent = "Opening your email app...";
  window.location.href = `mailto:mr.manjotsingh5698@gmail.com?subject=${subject}&body=${body}`;
  form.reset();
});
