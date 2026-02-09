// Loader
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").style.display = "none";
  }, 1200);
});

// Login
function login() {
  const user = document.querySelector("#loginScreen input[type=text]").value;
  const pass = document.querySelector("#loginScreen input[type=password]").value;

  if (user === "" || pass === "") {
    alert("Please enter username and password");
    return;
  }

  const screen = document.getElementById("loginScreen");
  screen.style.opacity = "0";
  setTimeout(() => screen.style.display = "none", 300);
}

// Chichi Modal
function openChichi() {
  document.getElementById("chichiModal").style.display = "flex";
  setTimeout(() => alert("🤖 Hi! I am Chichi, your AI assistant."), 500);
}

function closeChichi() {
  document.getElementById("chichiModal").style.display = "none";
}

// Scroll animation
const cards = document.querySelectorAll(".card");
cards.forEach(card => {
  card.style.opacity = 0;
  card.style.transform = "translateY(50px)";
  card.style.transition = "0.6s ease";
});

function reveal() {
  cards.forEach(card => {
    if (card.getBoundingClientRect().top < window.innerHeight - 100) {
      card.style.opacity = 1;
      card.style.transform = "translateY(0)";
    }
  });
}

window.addEventListener("scroll", reveal);
reveal();

// ESC to close modal
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeChichi();
});
