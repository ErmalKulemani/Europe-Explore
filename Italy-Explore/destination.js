
/* =========================================
   ITALY EXPLORE
   DESTINATION SYSTEM
========================================= */

const bilingual = (en, it) => ({ en, it });

const destinationData = {

    rome: {
        image: "../assets/images/italy/Rome.jpg",

        name: bilingual("Rome", "Roma"),

        subtitle: bilingual(
            "Discover the Eternal City and its extraordinary history.",
            "Scopri la Città Eterna e la sua straordinaria storia."
        ),

        region: bilingual("Central Italy", "Italia Centrale"),
        type: bilingual("Capital City", "Capitale"),
        season: bilingual("Spring – Autumn", "Primavera – Autunno"),

        description: bilingual(
            "Rome is the capital of Italy and one of the most historically important cities in the world. Known as the Eternal City, it preserves extraordinary monuments from the Roman Empire, Renaissance and Baroque periods. Its streets combine ancient architecture, impressive squares, fountains, churches and modern urban life. Visitors can discover world-famous landmarks, museums, traditional neighbourhoods and Italian cuisine.",
            "Roma è la capitale d'Italia e una delle città storicamente più importanti al mondo. Conosciuta come la Città Eterna, conserva straordinari monumenti dell'Impero Romano e delle epoche rinascimentale e barocca. Le sue strade uniscono architettura antica, piazze suggestive, fontane, chiese e vita urbana moderna. I visitatori possono scoprire monumenti famosi in tutto il mondo, musei, quartieri tradizionali e la cucina italiana."
        ),

        attractions: [

            {
                name: bilingual("Colosseum", "Colosseo"),
                description: bilingual(
                    "One of the most iconic monuments of ancient Rome. This enormous amphitheatre was built during the Roman Empire and hosted public spectacles. Today, it is one of Italy's most visited historical landmarks.",
                    "Uno dei monumenti più iconici dell'antica Roma. Questo enorme anfiteatro fu costruito durante l'Impero Romano e ospitava spettacoli pubblici. Oggi è uno dei luoghi storici più visitati d'Italia."
                )
            },

            {
                name: bilingual("Trevi Fountain", "Fontana di Trevi"),
                description: bilingual(
                    "One of the most famous fountains in the world, known for its impressive Baroque architecture and detailed sculptures. It is one of the most recognisable symbols of Rome.",
                    "Una delle fontane più famose al mondo, conosciuta per la sua imponente architettura barocca e le sue sculture dettagliate. È uno dei simboli più riconoscibili di Roma."
                )
            },

            {
                name: bilingual("Pantheon", "Pantheon"),
                description: bilingual(
                    "An extraordinary ancient Roman building famous for its enormous dome and central opening. Originally constructed as a temple, it is one of the best-preserved monuments of ancient Rome.",
                    "Uno straordinario edificio dell'antica Roma, famoso per la sua enorme cupola e l'apertura centrale. Originariamente costruito come tempio, è uno dei monumenti romani meglio conservati."
                )
            },

            {
                name: bilingual("Vatican City", "Città del Vaticano"),
                description: bilingual(
                    "An independent city-state surrounded by Rome. It is home to St. Peter's Basilica, the Vatican Museums and the Sistine Chapel, making it one of the world's most important cultural and religious destinations.",
                    "Una città-stato indipendente circondata da Roma. Ospita la Basilica di San Pietro, i Musei Vaticani e la Cappella Sistina, diventando una delle destinazioni culturali e religiose più importanti al mondo."
                )
            },

            {
                name: bilingual("Piazza Navona", "Piazza Navona"),
                description: bilingual(
                    "One of Rome's most beautiful historic squares, famous for its Baroque fountains, elegant architecture and lively atmosphere. It is surrounded by cafés, restaurants and historic buildings.",
                    "Una delle piazze storiche più belle di Roma, famosa per le sue fontane barocche, l'architettura elegante e l'atmosfera vivace. È circondata da caffè, ristoranti ed edifici storici."
                )
            },

            {
                name: bilingual("Roman Forum", "Foro Romano"),
                description: bilingual(
                    "The archaeological heart of ancient Rome. It was once the centre of political, religious and commercial life, and today its ruins reveal the history of Roman civilisation.",
                    "Il cuore archeologico dell'antica Roma. Un tempo era il centro della vita politica, religiosa e commerciale, mentre oggi le sue rovine raccontano la storia della civiltà romana."
                )
            }

        ]
    }

};


/* =========================================
   LANGUAGE AND INTERFACE TRANSLATIONS
========================================= */

let destinationLanguage =
    localStorage.getItem("italyLanguage") || "en";

if (!["en", "it"].includes(destinationLanguage)) {
    destinationLanguage = "en";
}

const destinationInterface = {

    en: {
        discover: "EXPLORE ITALY",
        overview: "DISCOVER THE DESTINATION",
        overviewTitle: "Overview",
        attractions: "PLACES TO EXPLORE",
        attractionsTitle: "Main Attractions",
        back: "← BACK TO THE CITY",
        region: "REGION",
        type: "TYPE",
        season: "BEST TIME TO VISIT",
        noDestination: "Destination not found."
    },

    it: {
        discover: "ESPLORA L'ITALIA",
        overview: "SCOPRI LA DESTINAZIONE",
        overviewTitle: "Panoramica",
        attractions: "LUOGHI DA ESPLORARE",
        attractionsTitle: "Attrazioni Principali",
        back: "← TORNA ALLA CITTÀ",
        region: "REGIONE",
        type: "TIPOLOGIA",
        season: "PERIODO MIGLIORE PER VISITARLA",
        noDestination: "Destinazione non trovata."
    }

};


/* =========================================
   SAFE ELEMENT UPDATE
========================================= */

function setText(selector, value) {

    const element = document.querySelector(selector);

    if (element) {
        element.textContent = value;
    }

}


/* =========================================
   GET DESTINATION FROM URL
========================================= */

function getDestinationKey() {

    const params = new URLSearchParams(window.location.search);

    return (params.get("place") || "rome")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]/g, "");

}


/* =========================================
   DISPLAY DESTINATION
========================================= */

function renderDestination() {

    const key = getDestinationKey();
    const destination = destinationData[key];
    const ui = destinationInterface[destinationLanguage];

    document.documentElement.lang = destinationLanguage;

    if (!destination) {

        const nameElement = document.getElementById("destinationName");

        if (nameElement) {
            nameElement.textContent = ui.noDestination;
        }

        document.title = "Destination not found | Italy Explore";
        return;

    }


    /* HERO IMAGE */

    const hero = document.querySelector(".destination-hero");

    if (hero && destination.image) {

        hero.style.backgroundImage = `
            linear-gradient(90deg, rgba(4, 8, 16, 0.95), rgba(4, 8, 16, 0.35)),
            linear-gradient(0deg, #070b13 0%, transparent 45%),
            url("${destination.image}")
        `;

    }


    /* MAIN INFORMATION */

    const fields = {

        destinationName: destination.name[destinationLanguage],
        destinationSubtitle: destination.subtitle[destinationLanguage],
        destinationDescription: destination.description[destinationLanguage],
        destinationRegion: destination.region[destinationLanguage],
        destinationType: destination.type[destinationLanguage],
        destinationSeason: destination.season[destinationLanguage]

    };

    Object.entries(fields).forEach(([id, value]) => {

        const element = document.getElementById(id);

        if (element) {
            element.textContent = value;
        }

    });


    /* SECTION TITLES */

    setText(".destination-label", ui.discover);

    setText(
        ".destination-overview .destination-section-heading span",
        ui.overview
    );

    setText(".destination-overview h2", ui.overviewTitle);

    setText(
        ".destination-attractions .destination-section-heading span",
        ui.attractions
    );

    setText(".destination-attractions h2", ui.attractionsTitle);


    /* BACK BUTTON */

    const backButton = document.querySelector(
        ".destination-back-button"
    );

    if (backButton) {

        backButton.textContent = ui.back;
        backButton.href = "map.html";

    }


    /* FACT LABELS */

    const factLabels = document.querySelectorAll(
        ".destination-fact span"
    );

    if (factLabels[0]) factLabels[0].textContent = ui.region;
    if (factLabels[1]) factLabels[1].textContent = ui.type;
    if (factLabels[2]) factLabels[2].textContent = ui.season;


    /* ATTRACTIONS */

    const attractionsContainer = document.getElementById(
        "attractionsContainer"
    );

    if (attractionsContainer) {

        attractionsContainer.innerHTML = "";

        destination.attractions.forEach(attraction => {

            const card = document.createElement("article");
            card.className = "attraction-card";

            const content = document.createElement("div");
            content.className = "attraction-card-content";

            const heading = document.createElement("h3");

            heading.textContent =
                attraction.name[destinationLanguage];

            const paragraph = document.createElement("p");

            paragraph.textContent =
                attraction.description[destinationLanguage];

            content.appendChild(heading);
            content.appendChild(paragraph);

            card.appendChild(content);

            attractionsContainer.appendChild(card);

        });

    }


    /* PAGE TITLE */

    document.title =
        destination.name[destinationLanguage] + " | Italy Explore";

}


/* =========================================
   LANGUAGE SWITCHER
========================================= */

function initializeDestinationLanguage() {

    const switcher = document.getElementById("languageSwitcher");

    if (!switcher) return;

    switcher.value = destinationLanguage;

    switcher.addEventListener("change", function () {

        if (!["en", "it"].includes(this.value)) return;

        destinationLanguage = this.value;

        localStorage.setItem(
            "italyLanguage",
            destinationLanguage
        );

        renderDestination();

    });

}


/* =========================================
   INITIALIZATION
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    initializeDestinationLanguage();
    renderDestination();

});
