
// ========================================
// B. GOURI - FACULTY PORTFOLIO WEBSITE
// JavaScript Functionality
// ========================================

// 1. Display current year in footer
document.addEventListener("DOMContentLoaded", function () {

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // 2. Smooth scrolling for navigation links
    const navigationLinks = document.querySelectorAll(
        '.nav-links a[href^="#"]'
    );

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    // 3. Resume download functionality
    const resumeButtons = document.querySelectorAll(
        'a[href="Gouri_Resume.pdf"]'
    );

    resumeButtons.forEach(function (button) {
        button.setAttribute("download", "B_Gouri_Resume.pdf");
    });

    // 4. Profile image error handling
    const profileImage = document.querySelector(".portrait");

    if (profileImage) {
        profileImage.addEventListener("error", function () {
            console.error("Profile image could not be loaded.");
            this.alt = "B. Gouri - Profile Image";
        });
    }

    // 5. Active navigation highlighting
    const sections = document.querySelectorAll("main section[id]");

    window.addEventListener("scroll", function () {

        let currentSection = "";

        sections.forEach(function (section) {
            const sectionTop = section.offsetTop - 120;

            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }
        });

        navigationLinks.forEach(function (link) {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }
        });
    });

});
