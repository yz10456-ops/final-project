let introButton = document.getElementById("intro-button");
let introNote = document.getElementById("intro-note");
let pageBody = document.querySelector("body");

function updateIntroNote() {
  introNote.textContent = "My focus is Asian Women's Studies, especially gender, culture, history, and media representation.";
  pageBody.classList.toggle("dark-mode");
}

if (introButton && introNote) {
  introButton.addEventListener("click", updateIntroNote);
}