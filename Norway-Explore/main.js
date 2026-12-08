
document.addEventListener("DOMContentLoaded", () => {

    // ========================================
    // CITY CAROUSEL
    // ========================================

    const citiesTrack = document.getElementById("citiesTrack");
    const prevButton = document.querySelector("[data-carousel-prev]");
    const nextButton = document.querySelector("[data-carousel-next]");

    if (citiesTrack) {

        function getScrollAmount() {
            const firstCard = citiesTrack.querySelector(".city-card");

            if (!firstCard) return 300;

            const cardWidth = firstCard.getBoundingClientRect().width;
            const styles = window.getComputedStyle(citiesTrack);
            const gap = parseFloat(styles.columnGap || styles.gap) || 0;

            return cardWidth + gap;
        }

        if (prevButton) {
            prevButton.addEventListener("click", () => {
                citiesTrack.scrollBy({
                    left: -getScrollAmount(),
                    behavior: "smooth"
                });
            });
        }

        if (nextButton) {
            nextButton.addEventListener("click", () => {
                citiesTrack.scrollBy({
                    left: getScrollAmount(),
                    behavior: "smooth"
                });
            });
        }
    }


    // ========================================
    // LANGUAGE SELECTOR - ENGLISH / NORWEGIAN
    // ========================================

    const languageButtons = document.querySelectorAll(".language-btn");
    const translatableElements = document.querySelectorAll("[data-en][data-no]");

    function changeLanguage(language) {

        document.documentElement.lang = language;

        translatableElements.forEach(element => {
            const translation = element.getAttribute(`data-${language}`);

            if (translation !== null) {
                element.textContent = translation;
            }
        });

        languageButtons.forEach(button => {
            const isActive = button.dataset.lang === language;

            button.classList.toggle("active", isActive);
            button.setAttribute("aria-pressed", isActive);
        });

        localStorage.setItem("norwayLanguage", language);
    }

    languageButtons.forEach(button => {
        button.addEventListener("click", () => {
            const language = button.dataset.lang;

            if (language === "en" || language === "no") {
                changeLanguage(language);
            }
        });
    });

    const savedLanguage = localStorage.getItem("norwayLanguage");
    const initialLanguage = savedLanguage === "no" ? "no" : "en";

    changeLanguage(initialLanguage);

});
