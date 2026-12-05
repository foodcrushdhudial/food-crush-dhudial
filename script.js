
document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("active");
            menuToggle.textContent =
                navLinks.classList.contains("active") ? "✕" : "☰";
        });

        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navLinks.classList.remove("active");
                menuToggle.textContent = "☰";
            });
        });
    }

    // MENU CATEGORY BUTTONS
    const menuGrid = document.querySelector(".menu-grid");
    const categoryDetails = document.getElementById("categoryDetails");
    const backButton = document.getElementById("menuBack");
    const menuButtons = document.querySelectorAll(".menu-open-btn");
    const pricePanels = document.querySelectorAll(".price-panel");

    menuButtons.forEach(function (button) {
        button.addEventListener("click", function () {

            const category = button.dataset.category;
            const selectedPanel = document.getElementById(category);

            if (!selectedPanel || !categoryDetails || !menuGrid) {
                return;
            }

            pricePanels.forEach(function (panel) {
                panel.hidden = true;
            });

            selectedPanel.hidden = false;
            menuGrid.hidden = true;
            categoryDetails.hidden = false;
        });
    });

    // BACK TO CATEGORIES
    if (backButton) {
        backButton.addEventListener("click", function () {
            categoryDetails.hidden = true;
            menuGrid.hidden = false;
        });
    }

    // SCROLL REVEAL ANIMATION
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealElements.forEach(function (element) {
            observer.observe(element);
        });
    } else {
        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });
    }

    // IMAGE LOADING CHECK
    document.querySelectorAll("img").forEach(function (image) {
        image.addEventListener("error", function () {
            console.warn("Image could not load:", image.src);
            image.classList.add("image-error");
        });
    });

    // CURRENT YEAR
    const copyright = document.querySelector(".copyright");

    if (copyright) {
        copyright.textContent =
            "© " + new Date().getFullYear() +
            " Food Crush. All rights reserved.";
    }

    console.log("Food Crush website is ready!");
});
