// --- Dark/Light Mode Logic ---
const toggleBtn = document.getElementById("themeToggle");
const body = document.body;

toggleBtn.addEventListener("click", () => {
  if (body.getAttribute("data-theme") === "dark") {
    body.removeAttribute("data-theme");
    toggleBtn.innerText = "Dark Mode";
  } else {
    body.setAttribute("data-theme", "dark");
    toggleBtn.innerText = "Light Mode";
  }
});

// --- Intersection Observer for Fade-In Animation ---
const observerOptions = {
  threshold: 0.2,
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("reveal");
    }
  });
}, observerOptions);

document.querySelectorAll(".card").forEach((card) => {
  observer.observe(card);
});
