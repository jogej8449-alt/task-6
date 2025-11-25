function validateForm(){
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let msg = document.getElementById("message").value.trim();
    let status = document.getElementById("status");

    if(name === ""){
        status.innerHTML = "Please enter your name";
        status.style.color = "red";
        return;
    }

    if(email === ""){
        status.innerHTML = "Please enter your email";
        status.style.color = "red";
        return;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){
        status.innerHTML = "Invalid email format";
        status.style.color = "red";
        return;
    }

    if(msg === ""){
        status.innerHTML = "Please enter a message";
        status.style.color = "red";
        return;
    }

    status.innerHTML = "Message sent successfully!";
    status.style.color = "green";
}
