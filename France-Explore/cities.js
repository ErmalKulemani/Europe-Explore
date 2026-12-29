
/* =========================================
   FRANCE EXPLORE
   CITIES INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       SCROLL REVEAL
    ===================================== */

    const revealElements = document.querySelectorAll(
        ".intro-top, .intro-content, .city-card, .closing-section"
    );

    revealElements.forEach((element, index) => {

        element.style.opacity = "0";
        element.style.transform = "translateY(35px)";

        element.style.transition =
            `opacity 0.9s ease ${index % 2 * 0.12}s,
             transform 0.9s cubic-bezier(.2,.7,.2,1) ${index % 2 * 0.12}s`;

    });

    const revealObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    /* =====================================
       HERO PARALLAX
    ===================================== */

    const hero = document.querySelector(".hero");
    const heroBackground = document.querySelector(".hero-background");

    let ticking = false;

    function updateHero() {

        if (!hero || !heroBackground) return;

        const scrollPosition = window.scrollY;

        if (scrollPosition < hero.offsetHeight) {

            heroBackground.style.transform =
                `scale(1.02) translateY(${scrollPosition * 0.18}px)`;

        }

        ticking = false;

    }

    window.addEventListener("scroll", () => {

        if (!ticking) {

            window.requestAnimationFrame(updateHero);
            ticking = true;

        }

    }, { passive: true });


    /* =====================================
       CITY CARD MOUSE MOVEMENT
    ===================================== */

    const cityCards = document.querySelectorAll(".city-card");

    cityCards.forEach(card => {

        card.addEventListener("mouseenter", () => {
            card.classList.add("is-hovered");
        });

        card.addEventListener("mouseleave", () => {
            card.classList.remove("is-hovered");
        });

    });


    /* =====================================
       SMOOTH ANCHOR NAVIGATION
    ===================================== */

    const discoverButton = document.querySelector(
        ".discover-button"
    );

    if (discoverButton) {

        discoverButton.addEventListener("click", event => {

            event.preventDefault();

            const destination = document.querySelector("#destinations");

            if (destination) {

                destination.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    }


    /* =====================================
       IMAGE LOADING
    ===================================== */

    const cityImages = document.querySelectorAll(".city-card img");

    cityImages.forEach(image => {

        image.loading = "lazy";
        image.decoding = "async";

    });


    /* =====================================
       CURRENT YEAR
    ===================================== */

    const footerYear = document.querySelector(".footer");

    if (footerYear) {

        const yearLabel = footerYear.querySelector(
            ".footer-year"
        );

        if (yearLabel) {
            yearLabel.textContent = new Date().getFullYear();
        }

    }

});
