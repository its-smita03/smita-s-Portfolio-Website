
// ===================================
// 1. TYPING ANIMATION
// ===================================

const typingElement = document.getElementById("typing");

const roles = [
    "BCA Student",
    "Aspiring Software Developer",
    "Technology Enthusiast",
    "Data Analytics Learner"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingElement) return;

    const currentRole = roles[roleIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent = currentRole.substring(0, charIndex);

    let speed = deleting ? 45 : 90;

    if (!deleting && charIndex === currentRole.length) {
        deleting = true;
        speed = 1600;
    }

    if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// ===================================
// 2. DARK / LIGHT MODE
// ===================================

const themeButton = document.getElementById("theme");

const savedTheme = localStorage.getItem("smita-theme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
}

function updateThemeButton() {

    if (!themeButton) return;

    themeButton.textContent =
        document.body.classList.contains("light-theme")
        ? "🌙"
        : "☀️";
}

updateThemeButton();

if (themeButton) {

    themeButton.addEventListener("click", function () {

        document.body.classList.toggle("light-theme");

        const isLight =
            document.body.classList.contains("light-theme");

        localStorage.setItem(
            "smita-theme",
            isLight ? "light" : "dark"
        );

        updateThemeButton();

    });

}


// ===================================
// 3. SCROLL REVEAL ANIMATION
// ===================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(function (element) {
        observer.observe(element);
    });

} else {

    revealElements.forEach(function (element) {
        element.classList.add("active");
    });

}


// ===================================
// 4. SMOOTH NAVIGATION
// ===================================

const navigationLinks = document.querySelectorAll(
    '.links a[href^="#"]'
);

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = link.getAttribute("href");

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


// ===================================
// 5. CURRENT YEAR IN FOOTER
// ===================================

const footerText = document.querySelector("footer p");

if (footerText) {

    footerText.textContent =
        `© ${new Date().getFullYear()} Smita Powar. All Rights Reserved.`;

}


// ===================================
// 6. CONSOLE MESSAGE
// ===================================

console.log(
    "%cWelcome to Smita Powar's Personal Website!",
    "color: #8b5cf6; font-size: 16px; font-weight: bold;"
);

console.log(
    "Thank you for visiting my website."
);
