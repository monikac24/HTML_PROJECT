function focusField(field) {
  field.style.border = "2px solid #0077b6";
}

function blurField(field) {
  field.style.border = "1px solid #ccc";
}

function validateEmail() {
  const email = document.getElementById("email").value;
  const error = document.getElementById("emailError");

  if (!email.includes("@")) {
    error.textContent = "Please enter a valid email";
  } else {
    error.textContent = "";
  }
}

function validateForm() {
  const name = document.getElementById("name").value;
  const nameError = document.getElementById("nameError");

  if (name === "") {
    nameError.textContent = "Name is required";
    return false;
  }
  return true;
}
