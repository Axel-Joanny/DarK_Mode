const toggleBtn = document.getElementById("BoutonD&L");
const body = document.body;

toggleBtn.textContent = "Mode Sombre";

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("light-mode");

  if (body.classList.contains("light-mode")) {
    toggleBtn.textContent = "Mode Clair";
  } else {
    toggleBtn.textContent = "Mode Sombre";
  }
});
