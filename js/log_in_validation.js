const PasswordLogin = document.getElementById("password");
const PasswordErrorLogin = document.getElementById("password_Error_login");
const LoginForm = document.getElementById("login-form");


LoginForm.addEventListener("submit", function(e) {
    e.preventDefault();
    validateLoginForm();
});


function validateLoginForm() {
    let hasErrorsLogin = false;

    if(!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z0-9]{8,}$/.test(PasswordLogin.value)){
        hasErrorsLogin = true;
        PasswordErrorLogin.style.color = "red";
        PasswordErrorLogin.style.display="block";
        PasswordErrorLogin.style.marginTop = "12px";
    }
    else{
        PasswordErrorLogin.style.display="block";
    }

    if(!hasErrorsLogin){
   LoginForm.submit();
}

}