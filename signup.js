function signup() {
    let username = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let message = document.getElementById("message");

    message.innerHTML = "";

    if (!username || !email || !password) {
        message.className = "error";
        message.innerHTML = "Please fill all fields!";
        return;
    }

    
    let users = JSON.parse(localStorage.getItem("users")) || [];

    
    let emailExists = users.some(user => user.email === email);
    if (emailExists) {
        message.className = "error";
        message.innerHTML = "Email already registered!";
        return;
    }

    
    let newUser = {
        id: Date.now(),
        username: username,
        email: email,
        password: password
    };

    
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    message.className = "success";
    message.innerHTML = "Signup successful!";

    
    document.getElementById("username").value = "";
    document.getElementById("email").value = "";
    document.getElementById("password").value = "";

    alert("successfully singup");

    window.location.href = "login.html"
}
