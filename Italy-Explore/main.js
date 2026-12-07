```javascript
/* =========================================
   ITALY EXPLORE
   CITIES PAGE SYSTEM
========================================= */


/* =========================================
   LANGUAGE MANAGEMENT
========================================= */

const supportedLanguages = ["en", "it"];

let currentLanguage = localStorage.getItem("italyLanguage") || "en";

if (!supportedLanguages.includes(currentLanguage)) {
    currentLanguage = "en";
}


/* =========================================
   TRANSLATE PAGE CONTENT
========================================= */

function translateCitiesPage(language) {

    if (!supportedLanguages.includes(language)) {
        return;
    }

    currentLanguage = language;

    // Update document language
    document.documentElement.lang = currentLanguage;

    // Translate all elements with data-en and data-it
    const translatableElements = document.querySelectorAll("[data-en][data-it]");

    translatableElements.forEach(element => {

        const translation = element.dataset[currentLanguage];

        if (translation === undefined) {
            return;
        }

        // Preserve the arrow inside Discover buttons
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

    // Update active language button
    document.querySelectorAll(".language-btn").forEach(button => {

        const isActive = button.dataset.lang === currentLanguage;

        button.classList.toggle("active", isActive);

        button.setAttribute("aria-pressed", String(isActive));
    });

    // Save selected language
    localStorage.setItem("italyLanguage", currentLanguage);
}


/* =========================================
   LANGUAGE SWITCHER
========================================= */

function initializeLanguageSwitcher() {

    const languageButtons = document.querySelectorAll(".language-btn");

    languageButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedLanguage = button.dataset.lang;

            translateCitiesPage(selectedLanguage);

        });

    });

}


/* =========================================
   INITIALIZE CITIES PAGE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    initializeLanguageSwitcher();

    // Apply saved language when opening the page
    translateCitiesPage(currentLanguage);

});
```
