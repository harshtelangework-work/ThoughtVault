console.log("JS Connected ✅");

// SIGN UP
function signup() {
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    if (username === "" || password === "") {
        alert("Please fill all fields!");
        return;
    }

    localStorage.setItem("username", username);
    localStorage.setItem("password", password);

    alert("Signup successful!");
}


// LOGIN
function login() {
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    let savedUsername = localStorage.getItem("username");
    let savedPassword = localStorage.getItem("password");

    if (username === savedUsername && password === savedPassword) {
        alert("Login successful!");

        // CHANGE THIS PATH IF NEEDED
        window.location.href = "../home-folder/homepage.html";

    } else {
        alert("Invalid username or password!");
    }
}


// FORGOT PASSWORD
function forgotPassword() {
    let username = document.getElementById("username").value.trim();

    let savedUsername = localStorage.getItem("username");
    let savedPassword = localStorage.getItem("password");

    if (username === "") {
        alert("Enter username first!");
        return;
    }

    if (!savedUsername) {
        alert("No account found! Please sign up first.");
        return;
    }

    if (username === savedUsername) {
        alert("Your password is: " + savedPassword);
    } else {
        alert("Username not found!");
    }
}