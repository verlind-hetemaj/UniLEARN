
const password = document.getElementById("password");
const button = document.querySelector("#showPw button");
const showPw = document.querySelector("#showPw img");

    showPw.addEventListener("click" , function(){

        if(password.type === "password"){
            password.type = "text";
            showPw.src = "../images/img/hide.png";
            button.setAttribute("aria-pressed","true");
        }

        else{
            password.type = "password";
            showPw.src = "../images/img/eye.png";
            button.setAttribute("aria-pressed","false");            
        }
    });
