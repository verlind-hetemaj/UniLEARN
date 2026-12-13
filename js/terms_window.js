
const openTerms = document.getElementById("openTerms");
const termsModal = document.getElementById("termsModal");
const closeTerms = document.getElementById("closeTerms");

// Open Terms window
openTerms.addEventListener("click", function(event) {
    event.preventDefault();

    termsModal.classList.add("active");
    document.body.style.overflow = "hidden";
});

// Close Terms window
closeTerms.addEventListener("click", function() {
    termsModal.classList.remove("active");
    document.body.style.overflow = "";
});

// Close when clicking outside the window
termsModal.addEventListener("click", function(event) {
    if (event.target === termsModal) {
        termsModal.classList.remove("active");
        document.body.style.overflow = "";
    }
});

// Close with Escape key
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && termsModal.classList.contains("active")) {
        termsModal.classList.remove("active");
        document.body.style.overflow = "";
    }
});
    