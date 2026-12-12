document.getElementById("regForm").addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const age = Number(document.getElementById("age").value);
  const gender = document.querySelector("input[name='gender']:checked");
  const course = document.getElementById("course").value;
  const agreed = document.getElementById("agree").checked;
  const message = document.getElementById("message");

  let error = "";

  if (fullName.length < 3) {
    error = "Please enter your full name (at least 3 letters).";
  } else if (!email.includes("@") || !email.includes(".")) {
    error = "Please enter a valid email address.";
  } else if (phone.length !== 10 || isNaN(Number(phone))) {
    error = "Phone number must be exactly 10 digits.";
  } else if (age < 15 || age > 60) {
    error = "Age must be between 15 and 60.";
  } else if (gender === null) {
    error = "Please choose a gender option.";
  } else if (course === "") {
    error = "Please choose a workshop.";
  } else if (agreed === false) {
    error = "Please tick 'I agree to the rules'.";
  }

  if (error !== "") {
    message.className = "error";
    message.innerText = error;
  } else {
    message.className = "success";
    message.innerText = "Thank you, " + fullName + "! You are registered for " + course + ".";
    this.reset();
  }
});