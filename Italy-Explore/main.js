
/* =========================================
   ITALY EXPLORE
   CITIES PAGE SYSTEM
========================================= */


/* =========================================
   LANGUAGE MANAGEMENT
========================================= */

const supportedLanguages = ["en", "it"];

function getSavedLanguage() {
    try {
        const savedLanguage = localStorage.getItem("italyLanguage");

        return supportedLanguages.includes(savedLanguage)
            ? savedLanguage
            : "en";

    } catch (error) {
        return "en";
    }
}

let currentLanguage = getSavedLanguage();


/* =========================================
   TRANSLATE PAGE CONTENT
========================================= */

function translateCitiesPage(language) {

    if (!supportedLanguages.includes(language)) {
        return;
    }

    currentLanguage = language;

    document.documentElement.lang = language;

    document.querySelectorAll("[data-en][data-it]").forEach(element => {

        const translation = element.getAttribute(`data-${language}`);

        if (translation === null) {
            return;
        }

        // Preserve the arrow inside Discover links
        if (element.classList.contains("discover-button")) {

            const textNode = Array.from(element.childNodes).find(
                node => node.nodeType === Node.TEXT_NODE
            );

            if (textNode) {
                textNode.textContent = translation + " ";
            }

            return;
        }

        element.textContent = translation;
    });

    document.querySelectorAll(".language-btn").forEach(button => {

        const active = button.dataset.lang === language;

        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", active ? "true" : "false");

    });

    try {
        localStorage.setItem("italyLanguage", language);
    } catch (error) {
        console.warn("Language preference could not be saved.");
    }
}


/* =========================================
   LANGUAGE BUTTONS
========================================= */

document.addEventListener("click", event => {

    const button = event.target.closest(".language-btn[data-lang]");

    if (!button) {
        return;
    }

    translateCitiesPage(button.dataset.lang);

});


/* =========================================
   INITIALIZE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    translateCitiesPage(currentLanguage);

});
