const form = document.querySelector(".form");
const submitButton = document.getElementById("submitButton");
const firstName = document.getElementById("vorname");
const lastName = document.getElementById("nachname");
const errorMessage = document.getElementById("errorMessage");

const MIN_LENGTH = 2;

submitButton.disabled = true;

function validateForm() {
  const firstTrimmed = firstName.value.trim();
  const lastTrimmed = lastName.value.trim();

  if (firstTrimmed.length === 0 && lastTrimmed.length === 0) {
    errorMessage.textContent = "Bitte Vor- und Nachnamen eingeben.";
    submitButton.disabled = true;
  } else if (firstTrimmed.length === 0) {
    errorMessage.textContent = "Bitte Vornamen eingeben.";
    submitButton.disabled = true;
  } else if (lastTrimmed.length === 0) {
    errorMessage.textContent = "Bitte Nachnamen eingeben.";
    submitButton.disabled = true;
  } else if (firstTrimmed.length < MIN_LENGTH || lastTrimmed.length < MIN_LENGTH) {
    errorMessage.textContent = "Vor- und Nachname müssen mindestens 2 Zeichen lang sein.";
    submitButton.disabled = true;
  } else {
    errorMessage.textContent = "";
    submitButton.disabled = false;
  }
}

firstName.addEventListener("input", validateForm);
lastName.addEventListener("input", validateForm);

form.addEventListener("submit", function (event) {
  event.preventDefault();
  alert("Erfolgreich abgesendet!\nVorname: " + firstName.value.trim() + "\nNachname: " + lastName.value.trim());
});
