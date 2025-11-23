function login() {
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let message = document.getElementById("message");

    message.innerHTML = "";

    if (!email || !password) {
        message.className = "error";
        message.innerHTML = "Please fill all fields!";
        return;
    }

    
    let users = JSON.parse(localStorage.getItem("users")) || [];

    
    let user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        message.className = "error";
        message.innerHTML = "Invalid email or password!";
        return;
    }

    
    localStorage.setItem("loggedInUser", JSON.stringify(user));

    message.className = "success";
    message.innerHTML = "Login successful!";

    
    setTimeout(() => {
        window.location.href = "home.html"; // create this page later
    }, 1000);
}
