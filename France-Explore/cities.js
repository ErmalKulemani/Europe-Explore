
/* =========================================
   FRANCE EXPLORE
   CITIES — INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* =====================================
       LANGUAGE — EN / FR
    ===================================== */

    const languageButtons = document.querySelectorAll(".language-btn");
    const translatableElements = document.querySelectorAll(
        "[data-en][data-fr]"
    );

    function changeLanguage(language) {

        if (!["en", "fr"].includes(language)) return;

        document.documentElement.lang = language;

        translatableElements.forEach(element => {
            element.textContent = element.dataset[language];
        });

        languageButtons.forEach(button => {

            const active = button.dataset.lang === language;

            button.classList.toggle("active", active);
            button.setAttribute("aria-pressed", String(active));

        });

    }

    languageButtons.forEach(button => {

        button.addEventListener("click", () => {
            changeLanguage(button.dataset.lang);
        });

    });

    changeLanguage("en");


    /* =====================================
       CITY CAROUSEL
    ===================================== */

    const viewport = document.querySelector(".cities-viewport");
    const previousButton = document.querySelector("[data-carousel-prev]");
    const nextButton = document.querySelector("[data-carousel-next]");

    const progressContainer = document.querySelector(".carousel-progress");
    const progressFill = document.querySelector(".carousel-progress-fill");

    if (viewport) {

        const getScrollStep = () => viewport.clientWidth * 0.85;

        function updateCarousel() {

            const maxScroll = Math.max(
                0,
                viewport.scrollWidth - viewport.clientWidth
            );

            const currentScroll = viewport.scrollLeft;

            if (previousButton) {
                previousButton.disabled = currentScroll <= 2;
            }

            if (nextButton) {
                nextButton.disabled = currentScroll >= maxScroll - 2;
            }

            if (progressContainer && progressFill) {

                const containerWidth = progressContainer.clientWidth;

                if (maxScroll <= 0) {

                    progressFill.style.width = "100%";
                    progressFill.style.transform = "translateX(0)";

                } else {

                    const visibleRatio =
                        viewport.clientWidth / viewport.scrollWidth;

                    const thumbWidth = containerWidth * visibleRatio;
                    const maxTravel = containerWidth - thumbWidth;
                    const progress = currentScroll / maxScroll;

                    progressFill.style.width =
                        `${visibleRatio * 100}%`;

                    progressFill.style.transform =
                        `translateX(${maxTravel * progress}px)`;

                }

            }

        }

        if (previousButton) {

            previousButton.addEventListener("click", () => {

                viewport.scrollBy({
                    left: -getScrollStep(),
                    behavior: reducedMotion ? "auto" : "smooth"
                });

            });

        }

        if (nextButton) {

            nextButton.addEventListener("click", () => {

                viewport.scrollBy({
                    left: getScrollStep(),
                    behavior: reducedMotion ? "auto" : "smooth"
                });

            });

        }

        viewport.addEventListener("scroll", updateCarousel, {
            passive: true
        });

        window.addEventListener("resize", updateCarousel);

        window.addEventListener("load", updateCarousel);

        updateCarousel();

    }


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

            const movement = reducedMotion
                ? "scale(1.02)"
                : `scale(1.02) translateY(${scrollPosition * 0.10}px)`;

            heroBackground.style.transform = movement;

        }

        ticking = false;

    }

    if (!reducedMotion && hero && heroBackground) {

        window.addEventListener("scroll", () => {

            if (!ticking) {

                window.requestAnimationFrame(updateHero);
                ticking = true;

            }

        }, { passive: true });

    }


    /* =====================================
       DISCOVER BUTTON
    ===================================== */

    const discoverButton = document.querySelector(".discover-button");

    if (discoverButton) {

        discoverButton.addEventListener("click", event => {

            const destination = document.querySelector("#destinations");

            if (!destination) return;

            event.preventDefault();

            destination.scrollIntoView({
                behavior: reducedMotion ? "auto" : "smooth",
                block: "start"
            });

        });

    }


    /* =====================================
       IMAGE OPTIMIZATION
    ===================================== */

    document.querySelectorAll(".city-card img").forEach(image => {

        image.loading = "lazy";
        image.decoding = "async";

    });


    /* =====================================
       FOOTER YEAR
    ===================================== */

    const footerText = document.querySelector(
        ".footer span:last-child"
    );

    if (footerText) {

        footerText.textContent =
            `© ${new Date().getFullYear()} FRANCE EXPLORE`;

    }


    /* =====================================
       INITIALIZATION
    ===================================== */

    updateHero();

    console.log("France Explore — Cities initialized.");

});
