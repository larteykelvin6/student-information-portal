// Default user setup (only first time)
if (!localStorage.getItem("user")) {
    localStorage.setItem("user", JSON.stringify({
        username: "admin",
        password: "1234"
    }));
}

function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let user = JSON.parse(localStorage.getItem("user"));

    if (username === user.username && password === user.password) {
        localStorage.setItem("loggedIn", "true");
        document.getElementById("message").innerText = "Login Successful";
    } else {
        document.getElementById("message").innerText = "Invalid Credentials";
    }
}

function logout() {
    localStorage.removeItem("loggedIn");
    document.getElementById("message").innerText = "Logged Out";
}

function showChange() {
    let newPass = prompt("Enter New Password");
    if (newPass) {
        let user = JSON.parse(localStorage.getItem("user"));
        user.password = newPass;
        localStorage.setItem("user", JSON.stringify(user));
        document.getElementById("message").innerText = "Password Changed";
    }
}

function showForgot() {
    let username = prompt("Enter Username");
    let user = JSON.parse(localStorage.getItem("user"));

    if (username === user.username) {
        let newPass = prompt("Enter New Password");
        user.password = newPass;
        localStorage.setItem("user", JSON.stringify(user));
        document.getElementById("message").innerText = "Password Reset Successful";
    } else {
        document.getElementById("message").innerText = "User Not Found";
    }
}
