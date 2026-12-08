
document.addEventListener("DOMContentLoaded", () => {

    const track = document.getElementById("citiesTrack");
    const previousButton = document.querySelector("[data-carousel-prev]");
    const nextButton = document.querySelector("[data-carousel-next]");
    const languageButtons = document.querySelectorAll(".language-btn");

    // ------------------------------
    // CAMBIO LINGUA INGLESE / NORVEGESE
    // ------------------------------

    function changeLanguage(language) {

        if (language !== "en" && language !== "no") return;

        document.querySelectorAll("[data-en][data-no]").forEach(element => {

            const translatedText = element.dataset[language];

            // Mantiene eventuali elementi interni, come le frecce
            const textNode = Array.from(element.childNodes).find(
                node => node.nodeType === Node.TEXT_NODE
            );

            if (textNode) {
                textNode.textContent = translatedText;
            } else {
                element.insertBefore(
                    document.createTextNode(translatedText),
                    element.firstChild
                );
            }

        });

        languageButtons.forEach(button => {

            const active = button.dataset.lang === language;

            button.classList.toggle("active", active);

            button.setAttribute(
                "aria-pressed",
                active ? "true" : "false"
            );

        });

        document.documentElement.lang = language;

        if (previousButton) {
            previousButton.setAttribute(
                "aria-label",
                language === "no"
                    ? "Forrige byer"
                    : "Previous cities"
            );
        }

        if (nextButton) {
            nextButton.setAttribute(
                "aria-label",
                language === "no"
                    ? "Neste byer"
                    : "Next cities"
            );
        }

    }

    // ------------------------------
    // ATTIVAZIONE PULSANTI LINGUA
    // ------------------------------

    languageButtons.forEach(button => {

        button.addEventListener("click", () => {
            changeLanguage(button.dataset.lang);
        });

    });

    // ------------------------------
    // LINGUA INIZIALE
    // ------------------------------

    const activeLanguageButton = document.querySelector(
        ".language-btn.active"
    );

    const initialLanguage =
        activeLanguageButton?.dataset.lang || "en";

    changeLanguage(initialLanguage);


    // ------------------------------
    // CAROSELLO CITTÀ
    // ------------------------------

    if (!track) return;

    const cards = Array.from(track.querySelectorAll(".city-card"));

    if (!cards.length) return;

    const SCROLL_STEP = 2;

    let activeIndex = 0;
    let scrollTimer = null;


    // CALCOLO POSIZIONE CITTÀ

    function getCardPosition(index) {

        const card = cards[index];

        if (!card) return 0;

        const cardLeft = card.getBoundingClientRect().left;
        const trackLeft = track.getBoundingClientRect().left;

        return track.scrollLeft + cardLeft - trackLeft;
    }


    // SCORRIMENTO VERSO UNA CITTÀ

    function scrollToCard(index) {

        const safeIndex = Math.max(
            0,
            Math.min(index, cards.length - 1)
        );

        const maxScroll = Math.max(
            0,
            track.scrollWidth - track.clientWidth
        );

        const targetPosition = Math.max(
            0,
            Math.min(getCardPosition(safeIndex), maxScroll)
        );

        track.scrollTo({
            left: targetPosition,
            behavior: "smooth"
        });

        activeIndex = safeIndex;
        updateArrows();
    }


    // AGGIORNAMENTO CITTÀ ATTIVA

    function updateActiveIndex() {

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

        const maxScroll = track.scrollWidth - track.clientWidth;

        if (maxScroll - track.scrollLeft < 5) {
            activeIndex = cards.length - 1;
        }

        updateArrows();
    }


    // AGGIORNAMENTO FRECCE

    function updateArrows() {

        const maxScroll = Math.max(
            0,
            track.scrollWidth - track.clientWidth
        );

        const atStart = track.scrollLeft <= 3;
        const atEnd = track.scrollLeft >= maxScroll - 3;

        if (previousButton) {
            previousButton.disabled = atStart;
            previousButton.style.opacity = atStart ? "0.35" : "1";
            previousButton.style.cursor = atStart ? "default" : "pointer";
        }

        if (nextButton) {
            nextButton.disabled = atEnd;
            nextButton.style.opacity = atEnd ? "0.35" : "1";
            nextButton.style.cursor = atEnd ? "default" : "pointer";
        }
    }


    // FRECCIA PRECEDENTE

    if (previousButton) {

        previousButton.addEventListener("click", () => {

            if (previousButton.disabled) return;

            scrollToCard(
                Math.max(0, activeIndex - SCROLL_STEP)
            );

        });

    }


    // FRECCIA SUCCESSIVA

    if (nextButton) {

        nextButton.addEventListener("click", () => {

            if (nextButton.disabled) return;

            scrollToCard(
                Math.min(
                    cards.length - 1,
                    activeIndex + SCROLL_STEP
                )
            );

        });

    }


    // AGGIORNAMENTO DURANTE LO SCORRIMENTO

    track.addEventListener("scroll", () => {

        window.clearTimeout(scrollTimer);

        scrollTimer = window.setTimeout(() => {
            updateActiveIndex();
        }, 80);

    });


    // RIDIMENSIONAMENTO

    window.addEventListener("resize", () => {

        updateActiveIndex();
        updateArrows();

    });


    // STATO INIZIALE DEL CAROSELLO

    updateActiveIndex();
    updateArrows();

});
