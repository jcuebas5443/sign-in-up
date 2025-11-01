// SIGN UP
function signUp() {
    let name = document.getElementById("signUpName").value.trim();
    let email = document.getElementById("signUpEmail").value.trim();
    let password = document.getElementById("signUpPassword").value.trim();

    if (!name || !email || !password) {
        alert("Please fill in all fields!");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.some(user => user.email === email)) {
        alert("Email already registered!");
        return;
    }

    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Sign Up successful! You can now Sign In.");

    document.getElementById("signUpName").value = "";
    document.getElementById("signUpEmail").value = "";
    document.getElementById("signUpPassword").value = "";
}

// SIGN IN
function signIn() {
    let email = document.getElementById("signInEmail").value.trim();
    let password = document.getElementById("signInPassword").value.trim();

    if (!email || !password) {
        alert("Please fill in email and password!");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];
    let user = users.find(u => u.email === email && u.password === password);

    if (user) {
        window.location.href = "https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1"; 
    } else {
        alert("Invalid email or password.");
    }

    document.getElementById("signInEmail").value = "";
    document.getElementById("signInPassword").value = "";
}