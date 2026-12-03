
"use strict";

/* =================================
   1. MOBILE NAVIGATION
================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute("aria-expanded", String(isOpen));

    });

    const navigationLinks = document.querySelectorAll(".nav-links a");

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


/* =================================
   2. DARK AND LIGHT MODE
================================= */

const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {

    const isDark = theme === "dark";

    document.body.classList.toggle("dark-mode", isDark);

    if (themeToggle) {

        themeToggle.textContent = isDark ? "☀️" : "🌙";

        themeToggle.setAttribute(
            "aria-label",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );

    }

}


// Load saved theme
let savedTheme = "light";

try {

    savedTheme = localStorage.getItem("portfolioTheme") || "light";

} catch (error) {

    console.warn("Could not load saved theme preference.");

}

applyTheme(savedTheme);


// Change theme when clicked
if (themeToggle) {

    themeToggle.addEventListener("click", function () {

        const isDark = document.body.classList.contains("dark-mode");

        const newTheme = isDark ? "light" : "dark";

        applyTheme(newTheme);

        try {

            localStorage.setItem("portfolioTheme", newTheme);

        } catch (error) {

            console.warn("Could not save theme preference.");

        }

    });

}


/* =================================
   3. AUTOMATIC COPYRIGHT YEAR
================================= */

const year = document.getElementById("year");

if (year) {

    year.textContent = new Date().getFullYear();

}


/* =================================
   4. PROFILE IMAGE CHECK
================================= */

const profileImage = document.querySelector(".hero-image img");

if (profileImage) {

    profileImage.addEventListener("error", function () {

        console.error(
            "Profile image not found. Check images/profile.jpg"
        );

    });

}


/* =================================
   5. PROJECT IMAGE CHECK
================================= */

const projectImage = document.querySelector(".project-image img");

if (projectImage) {

    projectImage.addEventListener("error", function () {

        console.error(
            "CCMS image not found. Check images/ccms-project.jpg"
        );

    });

}
