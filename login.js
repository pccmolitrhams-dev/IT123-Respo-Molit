
const maxAttempts = 3;
let failedAttempts = 0;

function login() {
    if (failedAttempts >= maxAttempts) {
        return;
    }

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    const errorMessage = document.getElementById("loginError");
    errorMessage.textContent = "";
    errorMessage.hidden = true;

    if (username === "admin" && password === "123456") {
        alert("Login Successful!");
    } else {
        failedAttempts++;
        const attemptsLeft = maxAttempts - failedAttempts;
        document.getElementById("attemptsRemaining").textContent = `Attempts left: ${attemptsLeft}`;
        errorMessage.textContent = "Invalid credential";
        errorMessage.hidden = false;

        if (attemptsLeft === 0) {
            document.getElementById("btnLogin").disabled = true;
            alert("Invalid login attempt is zero");
        }
    }

}

