
/* =========================================
   FRANCE EXPLORE
   CITIES INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* =====================================
       LANGUAGE SYSTEM — EN / FR
    ===================================== */

    const languageButtons = document.querySelectorAll(".language-btn");
    const translatableElements = document.querySelectorAll("[data-en][data-fr]");

    function changeLanguage(language) {

        if (!["en", "fr"].includes(language)) return;

        document.documentElement.lang = language;

        translatableElements.forEach(element => {

            element.textContent = element.dataset[language];

        });

        languageButtons.forEach(button => {

            const isActive = button.dataset.lang === language;

            button.classList.toggle("active", isActive);
            button.setAttribute("aria-pressed", String(isActive));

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
    const track = document.querySelector(".cities-track");

    const previousButton = document.querySelector("[data-carousel-prev]");
    const nextButton = document.querySelector("[data-carousel-next]");

    const progressContainer = document.querySelector(".carousel-progress");
    const progressFill = document.querySelector(".carousel-progress-fill");

    if (viewport && track) {

        function getScrollStep() {

            return viewport.clientWidth * 0.85;

        }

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
                    behavior: reducedMotion ? "instant" : "smooth"
                });

            });

        }


        if (nextButton) {

            nextButton.addEventListener("click", () => {

                viewport.scrollBy({
                    left: getScrollStep(),
                    behavior: reducedMotion ? "instant" : "smooth"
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
       SCROLL REVEAL
    ===================================== */

    const revealElements = document.querySelectorAll(
        ".intro-top, .intro-content, .cities-heading, .closing-section"
    );

    if (!reducedMotion && "IntersectionObserver" in window) {

        revealElements.forEach(element => {

            element.style.opacity = "0";
            element.style.transform = "translateY(22px)";

            element.style.transition =
                "opacity .8s ease, transform .8s cubic-bezier(.2,.7,.2,1)";

        });

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.style.opacity = "1";
                        entry.target.style.transform = "translateY(0)";

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -25px 0px"
            }
        );

        revealElements.forEach(element => {

            revealObserver.observe(element);

        });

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

            heroBackground.style.transform = reducedMotion
                ? "scale(1.02)"
                : `scale(1.02) translateY(${scrollPosition * 0.12}px)`;

        }

        ticking = false;

    }

    if (!reducedMotion) {

        window.addEventListener("scroll", () => {

            if (!ticking) {

                window.requestAnimationFrame(updateHero);
                ticking = true;

            }

        }, { passive: true });

    }


    /* =====================================
       CITY CARD INTERACTIONS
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
       DISCOVER BUTTON
    ===================================== */

    const discoverButton = document.querySelector(".discover-button");

    if (discoverButton) {

        discoverButton.addEventListener("click", event => {

            const destination = document.querySelector("#destinations");

            if (destination) {

                event.preventDefault();

                destination.scrollIntoView({

                    behavior: reducedMotion ? "auto" : "smooth",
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

    const footer = document.querySelector(".footer");

    if (footer) {

        const footerText = footer.querySelector("span:last-child");

        if (footerText) {

            footerText.textContent =
                `© ${new Date().getFullYear()} FRANCE EXPLORE`;

        }

    }


    /* =====================================
       INITIALIZATION
    ===================================== */

    updateHero();

    console.log("France Explore — Cities initialized successfully.");

});
