
document.addEventListener("DOMContentLoaded", () => {

    const track = document.getElementById("citiesTrack");
    const previousButton = document.querySelector("[data-carousel-prev]");
    const nextButton = document.querySelector("[data-carousel-next]");
    const dotsContainer = document.querySelector(".carousel-dots");

    if (!track || !dotsContainer) return;

    const cards = Array.from(track.querySelectorAll(".city-card"));
    const dots = Array.from(dotsContainer.querySelectorAll("span"));

    if (!cards.length || !dots.length) return;

    let activeIndex = 0;
    let scrollTimer;

    // DOTS: rende i punti interattivi

    dotsContainer.removeAttribute("aria-hidden");
    dotsContainer.setAttribute("role", "group");
    dotsContainer.setAttribute("aria-label", "Choose a city");

    dots.forEach((dot, index) => {
        dot.style.cursor = "pointer";
        dot.style.transition = "background-color 0.25s, transform 0.25s";
        dot.style.display = "block";
        dot.style.flexShrink = "0";
        dot.setAttribute("role", "button");
        dot.setAttribute("tabindex", "0");
        dot.setAttribute("aria-label", `Go to ${cards[index]?.querySelector("h3")?.textContent || `city ${index + 1}`}`);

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

    // AGGIORNA IL PUNTO ATTIVO

    function updateDots() {
        let closestIndex = 0;
        let smallestDistance = Infinity;

        cards.forEach((card, index) => {
            const distance = Math.abs(card.offsetLeft - track.offsetLeft - track.scrollLeft);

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
            dot.setAttribute("aria-pressed", active ? "true" : "false");
        });
    }

    // SCORRIMENTO VERSO UNA CITTÀ

    function scrollToCard(index) {
        const card = cards[index];

        if (!card) return;

        track.scrollTo({
            left: card.offsetLeft - track.offsetLeft,
            behavior: "smooth"
        });

        activeIndex = index;
    }

    // FRECCE LATERALI

    function getVisibleCards() {
        const firstCard = cards[0];

        if (!firstCard) return 1;

        const cardWidth = firstCard.getBoundingClientRect().width;
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;

        return Math.max(
            1,
            Math.floor((track.clientWidth + gap) / (cardWidth + gap))
        );
    }

    if (previousButton) {
        previousButton.addEventListener("click", () => {
            const step = getVisibleCards();
            scrollToCard(Math.max(0, activeIndex - step));
        });
    }

    if (nextButton) {
        nextButton.addEventListener("click", () => {
            const step = getVisibleCards();
            scrollToCard(Math.min(cards.length - 1, activeIndex + step));
        });
    }

    // AGGIORNAMENTO AUTOMATICO DURANTE LO SCORRIMENTO

    track.addEventListener("scroll", () => {
        window.clearTimeout(scrollTimer);

        scrollTimer = window.setTimeout(() => {
            updateDots();
        }, 70);
    });

    window.addEventListener("resize", updateDots);

    // LINGUA INGLESE / NORVEGESE

    const languageButtons = document.querySelectorAll(".language-btn");

    function changeLanguage(language) {
        document.querySelectorAll("[data-en][data-no]").forEach(element => {
            element.textContent = element.dataset[language];
        });

        languageButtons.forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.lang === language
            );
        });

        document.documentElement.lang = language;
    }

    languageButtons.forEach(button => {
        button.addEventListener("click", () => {
            changeLanguage(button.dataset.lang);
        });
    });

    // STATO INIZIALE

    updateDots();

});
