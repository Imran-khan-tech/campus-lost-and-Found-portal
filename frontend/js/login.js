
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (email.trim() === "" || password.trim() === "") {

        alert("Please enter email and password.");

        return;
    }

    if (password.length < 8) {

        alert("Password must contain at least 8 characters.");

        return;
    }

    alert("Login form validation successful!");

    loginForm.reset();

});
