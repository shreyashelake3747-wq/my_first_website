// Keep the selected language on all pages
let currentLanguage = localStorage.getItem("patilLanguage") || "en";

function changeLanguage() {
    currentLanguage = currentLanguage === "en" ? "mr" : "en";

    localStorage.setItem("patilLanguage", currentLanguage);

    applyLanguage();
}

function applyLanguage() {
    document.querySelectorAll("[data-en]").forEach(function(element) {
        if (currentLanguage === "mr") {
            element.textContent = element.getAttribute("data-mr");
        } else {
            element.textContent = element.getAttribute("data-en");
        }
    });

    document.querySelectorAll(".lang-btn").forEach(function(button) {
        button.textContent = currentLanguage === "en" ? "मराठी" : "English";
    });

    document.documentElement.lang = currentLanguage;
}

// Language buttons
document.querySelectorAll(".lang-btn").forEach(function(button) {
    button.addEventListener("click", changeLanguage);
});

// Mobile navigation
const menuButton = document.querySelector(".menu-btn");
const navigation = document.querySelector("nav");

if (menuButton && navigation) {
    menuButton.addEventListener("click", function() {
        navigation.classList.toggle("show");
    });
}

// Apply saved language when any page opens
applyLanguage();