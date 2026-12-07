
/* =========================================
   ITALY EXPLORE
   DESTINATION CARDS SYSTEM
========================================= */

const destinations = [
    {
        name: "Rome",
        slug: "rome",
        region: { en: "Central Italy", it: "Italia centrale" },
        subtitle: {
            en: "Discover the Eternal City and its extraordinary history.",
            it: "Scopri la Città Eterna e la sua straordinaria storia."
        },
        category: { en: "CAPITAL CITY", it: "CAPITALE" },
        image: "../assets/images/italy/Romepanorama.jpg"
    },
    {
        name: "Venice",
        slug: "venice",
        region: { en: "Northern Italy", it: "Italia settentrionale" },
        subtitle: {
            en: "Explore canals, historic palaces and timeless beauty.",
            it: "Esplora i canali, i palazzi storici e una bellezza senza tempo."
        },
        category: { en: "CITY OF CANALS", it: "CITTÀ DEI CANALI" },
        image: "../assets/images/italy/Venicepanorama.jpg"
    },
    {
        name: "Florence",
        slug: "florence",
        region: { en: "Central Italy", it: "Italia centrale" },
        subtitle: {
            en: "Discover the birthplace of the Renaissance.",
            it: "Scopri la città simbolo del Rinascimento."
        },
        category: { en: "ART & CULTURE", it: "ARTE E CULTURA" },
        image: "../assets/images/italy/Florencepanorama.jpg"
    },
    {
        name: "Milan",
        slug: "milan",
        region: { en: "Northern Italy", it: "Italia settentrionale" },
        subtitle: {
            en: "Experience Italian fashion, design and modern life.",
            it: "Vivi la moda italiana, il design e la vita moderna."
        },
        category: { en: "FASHION CAPITAL", it: "CAPITALE DELLA MODA" },
        image: "../assets/images/italy/Milanpanorama.jpg"
    },
    {
        name: "Naples",
        slug: "naples",
        region: { en: "Southern Italy", it: "Italia meridionale" },
        subtitle: {
            en: "Explore authentic streets, history and Mediterranean culture.",
            it: "Esplora le strade autentiche, la storia e la cultura mediterranea."
        },
        category: { en: "HISTORY & CULTURE", it: "STORIA E CULTURA" },
        image: "../assets/images/italy/Naplespanorama.jpg"
    },
    {
        name: "Pisa",
        slug: "pisa",
        region: { en: "Tuscany", it: "Toscana" },
        subtitle: {
            en: "Visit the world-famous Leaning Tower and historic centre.",
            it: "Visita la celebre Torre Pendente e il centro storico."
        },
        category: { en: "ICONIC LANDMARK", it: "MONUMENTO ICONICO" },
        image: "../assets/images/italy/Pisapanorama.jpg"
    },
    {
        name: "Verona",
        slug: "verona",
        region: { en: "Northern Italy", it: "Italia settentrionale" },
        subtitle: {
            en: "Discover romantic streets and impressive Roman heritage.",
            it: "Scopri le vie romantiche e l'importante eredità romana."
        },
        category: { en: "HISTORIC CITY", it: "CITTÀ STORICA" },
        image: "../assets/images/italy/Veronapanorama.jpg"
    },
    {
        name: "Bologna",
        slug: "bologna",
        region: { en: "Emilia-Romagna", it: "Emilia-Romagna" },
        subtitle: {
            en: "Explore medieval towers, porticoes and rich food culture.",
            it: "Esplora le torri medievali, i portici e la ricca cultura gastronomica."
        },
        category: { en: "ART & GASTRONOMY", it: "ARTE E GASTRONOMIA" },
        image: "../assets/images/italy/Bolognapanorama.jpg"
    },
    {
        name: "Turin",
        slug: "turin",
        region: { en: "Piedmont", it: "Piemonte" },
        subtitle: {
            en: "Discover elegant squares, museums and Alpine views.",
            it: "Scopri piazze eleganti, musei e panorami alpini."
        },
        category: { en: "ELEGANT CITY", it: "CITTÀ ELEGANTE" },
        image: "../assets/images/italy/Turinpanorama.jpg"
    },
    {
        name: "Genoa",
        slug: "genoa",
        region: { en: "Liguria", it: "Liguria" },
        subtitle: {
            en: "Explore the historic port and beautiful coastal scenery.",
            it: "Esplora il porto storico e gli splendidi paesaggi costieri."
        },
        category: { en: "COASTAL CITY", it: "CITTÀ DI MARE" },
        image: "../assets/images/italy/Genoapanorama.jpg"
    },
    {
        name: "Palermo",
        slug: "palermo",
        region: { en: "Sicily", it: "Sicilia" },
        subtitle: {
            en: "Experience the colours, flavours and history of Sicily.",
            it: "Vivi i colori, i sapori e la storia della Sicilia."
        },
        category: { en: "SICILIAN CULTURE", it: "CULTURA SICILIANA" },
        image: "../assets/images/italy/Palermopanorama.jpg"
    },
    {
        name: "Cagliari",
        slug: "cagliari",
        region: { en: "Sardinia", it: "Sardegna" },
        subtitle: {
            en: "Discover seaside views and the historic heart of Sardinia.",
            it: "Scopri i panorami sul mare e il cuore storico della Sardegna."
        },
        category: { en: "ISLAND ESCAPE", it: "FUGA SULL'ISOLA" },
        image: "../assets/images/italy/Cagliaripanorama.jpg"
    }
];


/* =========================================
   TRANSLATIONS
========================================= */

const pageTranslations = {
    en: {
        home: "HOME",
        explore: "EXPLORE",
        eyebrow: "DISCOVER ITALY",
        title: "EXPLORE",
        titleAccent: "ITALY",
        description: "Discover extraordinary cities, beautiful coastlines and unforgettable places across Italy.",
        sectionNumber: "01 / DESTINATIONS",
        featuredTitle: "Discover the cities",
        count: "DESTINATIONS",
        carouselHint: "SCROLL TO DISCOVER MORE",
        discoverNumber: "02 / YOUR JOURNEY",
        discoverTitle: "Every destination has a story.",
        discoverDescription: "From historic cities to beautiful coastal escapes, discover the places that make Italy unforgettable.",
        backHome: "BACK TO EUROPE EXPLORE",
        footerTagline: "DISCOVER ITALY",
        openDestination: "DISCOVER"
    },

    it: {
        home: "HOME",
        explore: "ESPLORA",
        eyebrow: "SCOPRI L'ITALIA",
        title: "ESPLORA",
        titleAccent: "L'ITALIA",
        description: "Scopri città straordinarie, splendide coste e luoghi indimenticabili in tutta Italia.",
        sectionNumber: "01 / DESTINAZIONI",
        featuredTitle: "Scopri le città",
        count: "DESTINAZIONI",
        carouselHint: "SCORRI PER SCOPRIRE",
        discoverNumber: "02 / IL TUO VIAGGIO",
        discoverTitle: "Ogni destinazione ha una storia.",
        discoverDescription: "Dalle città storiche alle splendide località costiere, scopri i luoghi che rendono l'Italia indimenticabile.",
        backHome: "TORNA A EUROPE EXPLORE",
        footerTagline: "SCOPRI L'ITALIA",
        openDestination: "SCOPRI"
    }
};


/* =========================================
   LANGUAGE
========================================= */

let currentLanguage =
    localStorage.getItem("italyLanguage") || "en";

if (!pageTranslations[currentLanguage]) {
    currentLanguage = "en";
}


/* =========================================
   CREATE DESTINATION CARDS
========================================= */

function createDestinationCards() {
    const container = document.getElementById("destinationList");

    if (!container) return;

    container.innerHTML = "";

    destinations.forEach((destination, index) => {
        const card = document.createElement("a");

        card.className = "destination-card";
        card.href = `destination.html?place=${destination.slug}`;

        const image = document.createElement("img");
        image.className = "destination-image";
        image.src = destination.image;
        image.alt = `${destination.name}, Italy`;
        image.loading = index < 4 ? "eager" : "lazy";

        image.addEventListener("error", () => {
            image.style.display = "none";
        });

        const overlay = document.createElement("div");
        overlay.className = "destination-overlay";

        const label = document.createElement("span");
        label.className = "destination-date";
        label.textContent = destination.category[currentLanguage];

        const arrow = document.createElement("span");
        arrow.className = "destination-arrow";
        arrow.textContent = "↗";

        const content = document.createElement("div");
        content.className = "destination-content";

        const category = document.createElement("span");
        category.className = "destination-category";
        category.textContent = destination.region[currentLanguage];

        const name = document.createElement("h3");
        name.className = "destination-name";
        name.textContent = destination.name;

        const subtitle = document.createElement("p");
        subtitle.className = "destination-subtitle";
        subtitle.textContent = destination.subtitle[currentLanguage];

        const region = document.createElement("span");
        region.className = "destination-region";
        region.textContent =
            pageTranslations[currentLanguage].openDestination + " →";

        content.appendChild(category);
        content.appendChild(name);
        content.appendChild(subtitle);
        content.appendChild(region);

        card.appendChild(image);
        card.appendChild(overlay);
        card.appendChild(label);
        card.appendChild(arrow);
        card.appendChild(content);

        container.appendChild(card);
    });

    updateDestinationCount();
}


/* =========================================
   DESTINATION COUNT
========================================= */

function updateDestinationCount() {
    const count = document.getElementById("destinationCount");

    if (!count) return;

    count.textContent =
        `${String(destinations.length).padStart(2, "0")} ${pageTranslations[currentLanguage].count}`;
}


/* =========================================
   TRANSLATE PAGE
========================================= */

function translateDestinationsPage() {
    const text = pageTranslations[currentLanguage];

    document.documentElement.lang = currentLanguage;

    const translations = {
        ".destinations-nav a:first-child": text.home,
        ".destinations-nav a:last-child": text.explore,
        ".destinations-eyebrow": text.eyebrow,
        ".destinations-intro p": text.description,
        ".section-number": text.sectionNumber,
        ".destination-section-heading h2": text.featuredTitle,
        ".carousel-footer > span": text.carouselHint,
        ".destination-discover .section-number": text.discoverNumber,
        ".destination-discover h2": text.discoverTitle,
        ".destination-discover p": text.discoverDescription,
        ".back-home-link span:first-child": text.backHome,
        ".destinations-footer > span:last-child": text.footerTagline
    };

    Object.entries(translations).forEach(([selector, value]) => {
        const element = document.querySelector(selector);

        if (element) {
            element.textContent = value;
        }
    });

    const title = document.querySelector(".destinations-intro h1");

    if (title) {
        title.innerHTML = `${text.title} <span>${text.titleAccent}</span>`;
    }

    const sectionLabel = document.querySelector(
        ".destination-section-heading .section-number"
    );

    if (sectionLabel) {
        sectionLabel.textContent = text.sectionNumber;
    }

    const discoverLabel = document.querySelector(
        ".destination-discover .section-number"
    );

    if (discoverLabel) {
        discoverLabel.textContent = text.discoverNumber;
    }

    createDestinationCards();
}


/* =========================================
   LANGUAGE SWITCHER
========================================= */

function initializeLanguageSwitcher() {
    const switcher = document.getElementById("languageSwitcher");

    if (!switcher) return;

    switcher.value = currentLanguage;

    switcher.addEventListener("change", () => {
        currentLanguage = switcher.value;

        localStorage.setItem("italyLanguage", currentLanguage);

        translateDestinationsPage();
    });
}


/* =========================================
   CAROUSEL CONTROLS
========================================= */

function initializeCarousel() {
    const track = document.getElementById("destinationList");

    const previousButton = document.getElementById("previousDestinations");
    const nextButton = document.getElementById("nextDestinations");

    if (!track || !previousButton || !nextButton) return;

    previousButton.addEventListener("click", () => {
        track.parentElement.scrollBy({
            left: -550,
            behavior: "smooth"
        });
    });

    nextButton.addEventListener("click", () => {
        track.parentElement.scrollBy({
            left: 550,
            behavior: "smooth"
        });
    });
}


/* =========================================
   INITIALIZE PAGE
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    initializeLanguageSwitcher();
    translateDestinationsPage();
    initializeCarousel();
});
