

const password1 = document.getElementById("password");
const button1 = document.getElementById("showPwLog");


const passwordS = document.getElementById("passwordS");
const buttonS = document.getElementById("showPwSign");


const passwordC = document.getElementById("confirmPassword");
const buttonC = document.getElementById("showPwSignConfirm");

function togglePasswordVisibility(passwordInput, button) {
    const image = button.querySelector("img");
    const password = passwordInput;
    const buttonn = button;
    

     if(password.type === "password"){
            password.type = "text";
            image.src = "../images/img/hide.png";
            buttonn.setAttribute("aria-pressed","true");
        }

        else{
            password.type = "password";
            image.src = "../images/img/eye.png";
            buttonn.setAttribute("aria-pressed","false");            
        }
    }    

if(password1 && button1){
    button1.addEventListener("click", () =>  togglePasswordVisibility(password1, button1));
}


if(passwordS && buttonS){
    buttonS.addEventListener("click", () =>  togglePasswordVisibility(passwordS, buttonS));
}    

if(passwordC && buttonC){
    buttonC.addEventListener("click", () =>  togglePasswordVisibility(passwordC, buttonC));
}    