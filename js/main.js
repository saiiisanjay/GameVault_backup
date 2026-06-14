main// =========================================
// GAMEVAULT MAIN.JS
// Premium Website Functionality
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    initializeNavigation();
    initializeScrollToTop();
    initializeAnimations();
    initializeNewsletter();
    initializeContactForm();

});

// =========================================
// NAVIGATION HIGHLIGHT
// =========================================

function initializeNavigation() {

    const currentPage =
        window.location.pathname.split("/").pop();

    const links =
        document.querySelectorAll(".nav-links a");

    links.forEach(link => {

        const href = link.getAttribute("href");

        if (href === currentPage) {
            link.classList.add("active-link");
        }

    });

}

// =========================================
// SCROLL TO TOP BUTTON
// =========================================

function initializeScrollToTop() {

    const button = document.createElement("button");

    button.innerHTML = "↑";
    button.id = "scrollTopBtn";

    document.body.appendChild(button);

    button.style.cssText = `
        position: fixed;
        bottom: 25px;
        right: 25px;
        width: 50px;
        height: 50px;
        border: none;
        border-radius: 50%;
        background: #06B6D4;
        color: white;
        font-size: 20px;
        cursor: pointer;
        display: none;
        z-index: 1000;
        transition: 0.3s;
        box-shadow: 0 0 15px rgba(6,182,212,0.5);
    `;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {
            button.style.display = "block";
        } else {
            button.style.display = "none";
        }

    });

    button.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

// =========================================
// CARD FADE-IN ANIMATION
// =========================================

function initializeAnimations() {

    const cards = document.querySelectorAll(
        ".product-card, .category-card, .feature-box"
    );

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";
                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        },

        {
            threshold: 0.1
        }

    );

    cards.forEach(card => {

        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";
        card.style.transition =
            "all 0.6s ease";

        observer.observe(card);

    });

}

// =========================================
// NEWSLETTER
// =========================================

function initializeNewsletter() {

    const subscribeButton =
        document.querySelector(".newsletter button");

    const emailInput =
        document.querySelector(".newsletter input");

    if (!subscribeButton || !emailInput) return;

    subscribeButton.addEventListener("click", () => {

        const email = emailInput.value.trim();

        if (!validateEmail(email)) {

            alert("Please enter a valid email address.");
            return;

        }

        alert(
            "🎉 Successfully subscribed to GameVault updates!"
        );

        emailInput.value = "";

    });

}

// =========================================
// CONTACT FORM
// =========================================

function initializeContactForm() {

    const form =
        document.querySelector(".contact-form form");

    if (!form) return;

    form.addEventListener("submit", event => {

        event.preventDefault();

        const name =
            document.getElementById("name")?.value.trim();

        const email =
            document.getElementById("email")?.value.trim();

        const message =
            document.getElementById("message")?.value.trim();

        if (!name || !email || !message) {

            alert("Please fill all required fields.");
            return;

        }

        if (!validateEmail(email)) {

            alert("Invalid email format.");
            return;

        }

        alert(
            "✅ Your message has been sent successfully!"
        );

        form.reset();

    });

}

// =========================================
// EMAIL VALIDATION
// =========================================

function validateEmail(email) {

    const pattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(email);

}

// =========================================
// PAGE LOADER EFFECT
// =========================================

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    requestAnimationFrame(() => {

        document.body.style.transition =
            "opacity 0.8s ease";

        document.body.style.opacity = "1";

    });

});

// =========================================
// CONSOLE BRANDING
// =========================================

console.log(
`
==================================
🎮 GAMEVAULT
Premium Gaming Marketplace
==================================
`
);