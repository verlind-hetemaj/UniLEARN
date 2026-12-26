
const loginNav = document.getElementById("loginNav");
const signupNav = document.getElementById("signupNav");
const backHomeNav = document.getElementById("backHomeNav");

loginNav.addEventListener("click",loginDirection);

signupNav.addEventListener("click",signupDirection);

backHomeNav.addEventListener("click",backToHome);



function loginDirection(){
    window.location.href = "../html_pages/log_in.php";
}

function backToHome(){
    window.location.href = "../html_pages/home.php";
}

function signupDirection(){
    window.location.href = "../html_pages/sign_up.php";
}


