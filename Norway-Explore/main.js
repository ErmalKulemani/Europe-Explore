
document.addEventListener("DOMContentLoaded", () => {

    const track = document.getElementById("citiesTrack");
    const previousButton = document.querySelector("[data-carousel-prev]");
    const nextButton = document.querySelector("[data-carousel-next]");
    const dotsContainer = document.querySelector(".carousel-dots");

    if (!track) return;

    const cards = Array.from(track.querySelectorAll(".city-card"));
    const dots = dotsContainer
        ? Array.from(dotsContainer.querySelectorAll("span"))
        : [];

    if (!cards.length) return;

    let activeIndex = 0;
    let scrollTimer = null;

    // ------------------------------
    // PALLINI DEL CAROSELLO
    // ------------------------------

    if (dotsContainer) {
        dotsContainer.removeAttribute("aria-hidden");
        dotsContainer.setAttribute("role", "group");
        dotsContainer.setAttribute("aria-label", "Choose a city");
    }

    function updateDots() {
        const trackLeft = track.getBoundingClientRect().left;

        let closestIndex = 0;
        let smallestDistance = Infinity;

        cards.forEach((card, index) => {
            const cardLeft = card.getBoundingClientRect().left;
            const distance = Math.abs(cardLeft - trackLeft);

            if (distance < smallestDistance) {
                smallestDistance = distance;
                closestIndex = index;
            }
        });

        activeIndex = closestIndex;

        dots.forEach((dot, index) => {
            const active = index === activeIndex;

            dot.style.backgroundColor = active ? "#ed1c3b" : "#35516e";
            dot.style.transform = active ? "scale(1.2)" : "scale(1)";
            dot.style.transition = "background-color 0.25s, transform 0.25s";

            dot.setAttribute("aria-pressed", active ? "true" : "false");
        });
    }

    // ------------------------------
    // SCORRIMENTO VERSO UNA CITTÀ
    // ------------------------------

    function scrollToCard(index) {
        if (index < 0 || index >= cards.length) return;

        const card = cards[index];

        const cardLeft = card.getBoundingClientRect().left;
        const trackLeft = track.getBoundingClientRect().left;

        const targetPosition =
            track.scrollLeft + cardLeft - trackLeft;

        const maxScroll = track.scrollWidth - track.clientWidth;

        track.scrollTo({
            left: Math.max(0, Math.min(targetPosition, maxScroll)),
            behavior: "smooth"
        });
    }

    // ------------------------------
    // ATTIVAZIONE DEI PALLINI
    // ------------------------------

    dots.forEach((dot, index) => {

        dot.style.cursor = "pointer";
        dot.style.flexShrink = "0";

        dot.setAttribute("role", "button");
        dot.setAttribute("tabindex", "0");

        dot.addEventListener("click", () => {
            scrollToCard(index);
        });

        dot.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                scrollToCard(index);
            }
        });
    });

    // ------------------------------
    // NUMERO DI SCHEDE VISIBILI
    // ------------------------------

    function getVisibleCards() {
        const firstCard = cards[0];

        const cardWidth = firstCard.getBoundingClientRect().width;

        const styles = getComputedStyle(track);
        const gap = parseFloat(styles.columnGap) ||
                    parseFloat(styles.gap) || 0;

        return Math.max(
            1,
            Math.floor((track.clientWidth + gap) / (cardWidth + gap))
        );
    }

    // ------------------------------
    // FRECCIA PRECEDENTE
    // ------------------------------

    if (previousButton) {
        previousButton.addEventListener("click", () => {
            const step = getVisibleCards();
            const newIndex = Math.max(0, activeIndex - step);

            scrollToCard(newIndex);
        });
    }

    // ------------------------------
    // FRECCIA SUCCESSIVA
    // ------------------------------

    if (nextButton) {
        nextButton.addEventListener("click", () => {
            const step = getVisibleCards();
            const newIndex = Math.min(
                cards.length - 1,
                activeIndex + step
            );

            scrollToCard(newIndex);
        });
    }

    // ------------------------------
    // AGGIORNAMENTO DURANTE LO SCORRIMENTO
    // ------------------------------

    track.addEventListener("scroll", () => {
        window.clearTimeout(scrollTimer);

        scrollTimer = window.setTimeout(() => {
            updateDots();
        }, 80);
    });

    window.addEventListener("resize", updateDots);

    // ------------------------------
    // CAMBIO LINGUA INGLESE / NORVEGESE
    // ------------------------------

    const languageButtons = document.querySelectorAll(".language-btn");

    function changeLanguage(language) {

        if (language !== "en" && language !== "no") return;

        document.querySelectorAll("[data-en][data-no]").forEach(element => {
            element.textContent = element.dataset[language];
        });

        languageButtons.forEach(button => {
            const active = button.dataset.lang === language;

            button.classList.toggle("active", active);
            button.setAttribute("aria-pressed", active ? "true" : "false");
        });

        document.documentElement.lang = language;

        if (dotsContainer) {
            dotsContainer.setAttribute(
                "aria-label",
                language === "no" ? "Velg en by" : "Choose a city"
            );
        }

        dots.forEach((dot, index) => {
            const cityName =
                cards[index]?.querySelector("h3")?.textContent ||
                `City ${index + 1}`;

            dot.setAttribute(
                "aria-label",
                language === "no"
                    ? `Gå til ${cityName}`
                    : `Go to ${cityName}`
            );
        });

        if (previousButton) {
            previousButton.setAttribute(
                "aria-label",
                language === "no" ? "Forrige byer" : "Previous cities"
            );
        }

        if (nextButton) {
            nextButton.setAttribute(
                "aria-label",
                language === "no" ? "Neste byer" : "Next cities"
            );
        }
    }

    languageButtons.forEach(button => {
        button.addEventListener("click", () => {
            changeLanguage(button.dataset.lang);
        });
    });

    // ------------------------------
    // STATO INIZIALE
    // ------------------------------

    const activeLanguageButton = document.querySelector(
        ".language-btn.active"
    );

    const initialLanguage = activeLanguageButton?.dataset.lang || "en";

    changeLanguage(initialLanguage);
    updateDots();

});
