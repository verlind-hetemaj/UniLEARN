const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const username = document.getElementById("username");
const email = document.getElementById("email");
let password ="";
password =getPasswordInput();

function getPasswordInput() {
    if(password === ""){
        return document.getElementById("passwordS");
    }
else{
    password = passwordS;
}
}
const confirmPassword = document.getElementById("confirmPassword");
const signUpForm = document.getElementById("signup-form");


signUpForm.addEventListener("submit", function(event) {
    event.preventDefault();
    validateForm();
});


function validateForm() {
let kaGabime = false;   

if(!/^[A-Za-z]{3,}$/.test(firstName.value)){
    document.getElementById("firstNameError").innerHTML = "First name must contains at least 3 letters";
    document.getElementById("firstNameError").style.display = "block";
    document.getElementById("firstNameError").style.color = "red";
    kaGabime = true;
}
else{
    document.getElementById("firstNameError").style.display = "none";
}

if(!/^[A-Za-z]{3,}$/.test(lastName.value)){
    document.getElementById("lastNameError").innerHTML = "Last name must contains at least 3 letters";
    document.getElementById("lastNameError").style.display = "block";
    document.getElementById("lastNameError").style.color = "red";
    kaGabime = true;
}
else{
    document.getElementById("lastNameError").style.display = "none";
}

if(!/^[A-Za-z0-9]{3,}$/.test(username.value)){
    document.getElementById("usernameError").innerHTML = "Username must contains at least 3 letters or numbers";
    document.getElementById("usernameError").style.display = "block";
    document.getElementById("usernameError").style.color = "red";
    kaGabime = true;
}
else{
    document.getElementById("usernameError").style.display = "none";
}

if(!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z0-9]{8,}$/.test(password.value)){
    document.getElementById("passwordError").innerHTML = "Password must contains at least 8 characters";
    document.getElementById("passwordError").style.display = "block";
    document.getElementById("passwordError").style.color = "red";
    kaGabime = true;
}
else{
    document.getElementById("passwordError").style.display = "none";
}

if(password.value !== confirmPassword.value){
    document.getElementById("confirmPasswordError").innerHTML = "Passwords do not match";
    document.getElementById("confirmPasswordError").style.display = "block";
    document.getElementById("confirmPasswordError").style.color = "red";
    kaGabime = true;
}
else{
    document.getElementById("confirmPasswordError").style.display = "none";
}

if(!kaGabime){
    signUpForm.submit();
}


}