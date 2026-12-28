
const destinationData = {
    oslo: {
        image: "assets/images/Norway/oslo-destination.jpg",
        name: { en: "Oslo", no: "Oslo" },
        subtitle: { en: "The Capital of Norway", no: "Norges hovedstad" },
        region: { en: "Eastern Norway", no: "Østlandet" },
        type: { en: "Culture & Modern Life", no: "Kultur og moderne liv" },
        season: { en: "May – September", no: "Mai – september" },
        description: {
            en: "Oslo combines contemporary architecture, fascinating museums and green spaces with a beautiful waterfront. It is a city where modern Scandinavian life meets nature.",
            no: "Oslo kombinerer moderne arkitektur, spennende museer og grønne områder med en vakker havnefront. Her møter moderne skandinavisk liv naturen."
        },
        attractions: [
            { name: { en: "Oslo Opera House", no: "Operahuset i Oslo" }, description: { en: "An iconic building overlooking the Oslofjord.", no: "En ikonisk bygning med utsikt over Oslofjorden." } },
            { name: { en: "Vigeland Park", no: "Vigelandsparken" }, description: { en: "A remarkable sculpture park in the heart of the city.", no: "En imponerende skulpturpark midt i byen." } },
            { name: { en: "Akershus Fortress", no: "Akershus festning" }, description: { en: "A historic fortress overlooking the harbour.", no: "En historisk festning med utsikt over havnen." } },
            { name: { en: "MUNCH Museum", no: "MUNCH-museet" }, description: { en: "A museum dedicated to the artist Edvard Munch.", no: "Et museum viet kunstneren Edvard Munch." } },
            { name: { en: "Royal Palace", no: "Det kongelige slott" }, description: { en: "The official residence of the Norwegian monarch.", no: "Den norske monarkens offisielle residens." } },
            { name: { en: "Aker Brygge", no: "Aker Brygge" }, description: { en: "A lively waterfront district with restaurants and shops.", no: "Et livlig havneområde med restauranter og butikker." } }
        ]
    },

    bergen: {
        image: "assets/images/Norway/bergen-destination.jpg",
        name: { en: "Bergen", no: "Bergen" },
        subtitle: { en: "The Gateway to the Fjords", no: "Porten til fjordene" },
        region: { en: "Western Norway", no: "Vestlandet" },
        type: { en: "History & Nature", no: "Historie og natur" },
        season: { en: "May – September", no: "Mai – september" },
        description: {
            en: "Surrounded by mountains and fjords, Bergen is famous for its colourful waterfront, historic streets and maritime heritage. It is one of Norway's most distinctive destinations.",
            no: "Bergen er omgitt av fjell og fjorder og er kjent for sin fargerike havnefront, historiske gater og maritime arv."
        },
        attractions: [
            { name: { en: "Bryggen", no: "Bryggen" }, description: { en: "Historic wooden buildings along the harbour.", no: "Historiske trebygninger langs havnen." } },
            { name: { en: "Mount Fløyen", no: "Fløyen" }, description: { en: "A mountain viewpoint overlooking Bergen.", no: "Et utsiktspunkt over Bergen." } },
            { name: { en: "Mount Ulriken", no: "Ulriken" }, description: { en: "The highest of Bergen's seven mountains.", no: "Det høyeste av Bergens syv fjell." } },
            { name: { en: "Bergen Fish Market", no: "Fisketorget i Bergen" }, description: { en: "A traditional market near the waterfront.", no: "Et tradisjonelt marked ved havnefronten." } },
            { name: { en: "Bergenhus Fortress", no: "Bergenhus festning" }, description: { en: "One of Norway's oldest fortifications.", no: "En av Norges eldste festninger." } },
            { name: { en: "KODE Museums", no: "KODE-museene" }, description: { en: "A collection of art and cultural museums.", no: "En samling kunst- og kulturmuseer." } }
        ]
    },

    tromso: {
        image: "assets/images/Norway/tromso-destination.jpg",
        name: { en: "Tromsø", no: "Tromsø" },
        subtitle: { en: "The Arctic Capital", no: "Nordens arktiske hovedstad" },
        region: { en: "Northern Norway", no: "Nord-Norge" },
        type: { en: "Arctic Nature & Adventure", no: "Arktisk natur og eventyr" },
        season: { en: "December – March", no: "Desember – mars" },
        description: {
            en: "Tromsø offers a unique Arctic atmosphere, with dramatic landscapes, northern lights and a lively cultural scene. It is a popular starting point for exploring northern Norway.",
            no: "Tromsø byr på en unik arktisk atmosfære med dramatiske landskap, nordlys og et levende kulturliv."
        },
        attractions: [
            { name: { en: "Arctic Cathedral", no: "Ishavskatedralen" }, description: { en: "A striking church with distinctive architecture.", no: "En imponerende kirke med særpreget arkitektur." } },
            { name: { en: "Fjellheisen", no: "Fjellheisen" }, description: { en: "A cable car with panoramic views of the city.", no: "En taubane med panoramautsikt over byen." } },
            { name: { en: "Polaria", no: "Polaria" }, description: { en: "An Arctic experience centre and aquarium.", no: "Et arktisk opplevelsessenter og akvarium." } },
            { name: { en: "Polar Museum", no: "Polarmuseet" }, description: { en: "Discover the history of Arctic exploration.", no: "Oppdag historien om arktiske ekspedisjoner." } },
            { name: { en: "Prestvannet", no: "Prestvannet" }, description: { en: "A peaceful lake surrounded by nature.", no: "En rolig innsjø omgitt av natur." } },
            { name: { en: "Tromsø Bridge", no: "Tromsøbrua" }, description: { en: "A landmark connecting the island to the mainland.", no: "Et landemerke som forbinder øya med fastlandet." } }
        ]
    },

    stavanger: {
        image: "assets/images/Norway/stavanger-destination.jpg",
        name: { en: "Stavanger", no: "Stavanger" },
        subtitle: { en: "Where City Meets the Sea", no: "Der byen møter havet" },
        region: { en: "Rogaland", no: "Rogaland" },
        type: { en: "Coastal Life & Culture", no: "Kystliv og kultur" },
        season: { en: "May – September", no: "Mai – september" },
        description: {
            en: "Stavanger combines a charming historic centre with a modern coastal atmosphere. The city is also a gateway to some of Norway's most spectacular natural landscapes.",
            no: "Stavanger kombinerer et sjarmerende historisk sentrum med en moderne kystatmosfære."
        },
        attractions: [
            { name: { en: "Old Stavanger", no: "Gamle Stavanger" }, description: { en: "A picturesque area with traditional white wooden houses.", no: "Et pittoresk område med tradisjonelle hvite trehus." } },
            { name: { en: "Norwegian Petroleum Museum", no: "Norsk Oljemuseum" }, description: { en: "Explore Norway's petroleum history.", no: "Utforsk Norges oljehistorie." } },
            { name: { en: "Stavanger Cathedral", no: "Stavanger domkirke" }, description: { en: "A medieval cathedral in the city centre.", no: "En middelaldersk domkirke i sentrum." } },
            { name: { en: "Sverd i fjell", no: "Sverd i fjell" }, description: { en: "A monument commemorating a historic battle.", no: "Et monument til minne om et historisk slag." } },
            { name: { en: "Øvre Holmegate", no: "Øvre Holmegate" }, description: { en: "A colourful street filled with cafés and shops.", no: "En fargerik gate med kafeer og butikker." } },
            { name: { en: "Flor og Fjære", no: "Flor og Fjære" }, description: { en: "A garden destination on an island near Stavanger.", no: "Et hageanlegg på en øy nær Stavanger." } }
        ]
    },

    trondheim: {
        image: "assets/images/Norway/trondheim-destination.jpg",
        name: { en: "Trondheim", no: "Trondheim" },
        subtitle: { en: "A City of History and Innovation", no: "En by med historie og innovasjon" },
        region: { en: "Trøndelag", no: "Trøndelag" },
        type: { en: "History & Student Life", no: "Historie og studentliv" },
        season: { en: "May – September", no: "Mai – september" },
        description: {
            en: "Trondheim is a historic city with a lively student atmosphere, colourful riverside buildings and important cultural landmarks. It blends tradition with innovation.",
            no: "Trondheim er en historisk by med et levende studentmiljø, fargerike bryggehus og viktige kulturminner."
        },
        attractions: [
            { name: { en: "Nidaros Cathedral", no: "Nidarosdomen" }, description: { en: "Norway's national sanctuary and a major Gothic landmark.", no: "Norges nasjonalhelligdom og et viktig gotisk landemerke." } },
            { name: { en: "Old Town Bridge", no: "Gamle Bybro" }, description: { en: "A historic bridge over the Nidelva river.", no: "En historisk bro over elven Nidelva." } },
            { name: { en: "Bakklandet", no: "Bakklandet" }, description: { en: "A charming neighbourhood with wooden houses.", no: "Et sjarmerende område med trehus." } },
            { name: { en: "Kristiansten Fortress", no: "Kristiansten festning" }, description: { en: "A fortress with views across the city.", no: "En festning med utsikt over byen." } },
            { name: { en: "Rockheim", no: "Rockheim" }, description: { en: "Norway's national museum of popular music.", no: "Norges nasjonale museum for populærmusikk." } },
            { name: { en: "Sverresborg", no: "Sverresborg" }, description: { en: "An open-air museum exploring Norwegian history.", no: "Et friluftsmuseum om norsk historie." } }
        ]
    },

    alesund: {
        image: "assets/images/Norway/alesund-destination.jpg",
        name: { en: "Ålesund", no: "Ålesund" },
        subtitle: { en: "The Art Nouveau City", no: "Jugendstilbyen" },
        region: { en: "Møre og Romsdal", no: "Møre og Romsdal" },
        type: { en: "Architecture & Fjords", no: "Arkitektur og fjorder" },
        season: { en: "May – September", no: "Mai – september" },
        description: {
            en: "Ålesund is known for its elegant Art Nouveau architecture and spectacular coastal setting. Its islands, viewpoints and nearby fjords create an unforgettable landscape.",
            no: "Ålesund er kjent for sin elegante jugendstilarkitektur og spektakulære beliggenhet ved kysten."
        },
        attractions: [
            { name: { en: "Aksla Viewpoint", no: "Aksla utsiktspunkt" }, description: { en: "A panoramic viewpoint above the town.", no: "Et panoramautsiktspunkt over byen." } },
            { name: { en: "Art Nouveau Centre", no: "Jugendstilsenteret" }, description: { en: "Discover the town's architectural heritage.", no: "Oppdag byens arkitektoniske arv." } },
            { name: { en: "Atlanterhavsparken", no: "Atlanterhavsparken" }, description: { en: "An aquarium showcasing Atlantic marine life.", no: "Et akvarium som viser livet i Atlanterhavet." } },
            { name: { en: "Ålesund Church", no: "Ålesund kirke" }, description: { en: "A historic church in the town centre.", no: "En historisk kirke i sentrum." } },
            { name: { en: "Sunnmøre Museum", no: "Sunnmøre Museum" }, description: { en: "An open-air museum of coastal history.", no: "Et friluftsmuseum om kysthistorie." } },
            { name: { en: "Molja Lighthouse", no: "Molja fyr" }, description: { en: "A small lighthouse at the harbour entrance.", no: "Et lite fyr ved innseilingen til havnen." } }
        ]
    },

    kristiansand: {
        image: "assets/images/Norway/kristiansand-destination.jpg",
        name: { en: "Kristiansand", no: "Kristiansand" },
        subtitle: { en: "The Norwegian Summer City", no: "Norges sommerby" },
        region: { en: "Agder", no: "Agder" },
        type: { en: "Coastal Life & Relaxation", no: "Kystliv og avslapning" },
        season: { en: "June – August", no: "Juni – august" },
        description: {
            en: "Kristiansand is a popular summer destination known for its beaches, relaxed atmosphere and charming waterfront. It offers a different side of Norwegian city life.",
            no: "Kristiansand er et populært sommerreisemål kjent for strendene, den avslappede atmosfæren og den sjarmerende havnefronten."
        },
        attractions: [
            { name: { en: "Bystranda", no: "Bystranda" }, description: { en: "A popular beach close to the city centre.", no: "En populær strand nær sentrum." } },
            { name: { en: "Posebyen", no: "Posebyen" }, description: { en: "A historic neighbourhood with white wooden houses.", no: "Et historisk område med hvite trehus." } },
            { name: { en: "Kristiansand Cathedral", no: "Kristiansand domkirke" }, description: { en: "A prominent cathedral in the main square.", no: "En markant domkirke på torget." } },
            { name: { en: "Fiskebrygga", no: "Fiskebrygga" }, description: { en: "A lively harbour area with restaurants.", no: "Et livlig havneområde med restauranter." } },
            { name: { en: "Ravnedalen", no: "Ravnedalen" }, description: { en: "A scenic park surrounded by rocky hills.", no: "En vakker park omgitt av klipper." } },
            { name: { en: "Odderøya", no: "Odderøya" }, description: { en: "An island with coastal paths and viewpoints.", no: "En øy med kyststier og utsiktspunkter." } }
        ]
    },

    bodo: {
        image: "assets/images/Norway/bodo-destination.jpg",
        name: { en: "Bodø", no: "Bodø" },
        subtitle: { en: "The Gateway to the Arctic", no: "Porten til Arktis" },
        region: { en: "Nordland", no: "Nordland" },
        type: { en: "Arctic Nature & Culture", no: "Arktisk natur og kultur" },
        season: { en: "June – August", no: "Juni – august" },
        description: {
            en: "Bodø is a coastal city surrounded by dramatic Arctic landscapes. It is known for its natural attractions, modern cultural spaces and access to the Salten region.",
            no: "Bodø er en kystby omgitt av dramatiske arktiske landskap, kjent for naturattraksjoner og moderne kultur."
        },
        attractions: [
            { name: { en: "Saltstraumen", no: "Saltstraumen" }, description: { en: "One of the world's strongest tidal currents.", no: "En av verdens sterkeste tidevannsstrømmer." } },
            { name: { en: "Norwegian Aviation Museum", no: "Norsk Luftfartsmuseum" }, description: { en: "Explore the history of Norwegian aviation.", no: "Utforsk norsk luftfartshistorie." } },
            { name: { en: "Bodø Cathedral", no: "Bodø domkirke" }, description: { en: "A modern cathedral in the city centre.", no: "En moderne domkirke i sentrum." } },
            { name: { en: "Keiservarden", no: "Keiservarden" }, description: { en: "A popular viewpoint above Bodø.", no: "Et populært utsiktspunkt over byen." } },
            { name: { en: "Stormen Library", no: "Stormen bibliotek" }, description: { en: "A striking cultural building by the harbour.", no: "En markant kulturbygning ved havnen." } },
            { name: { en: "Moloen", no: "Moloen" }, description: { en: "A waterfront promenade with views of the sea.", no: "En havnepromenade med utsikt over havet." } }
        ]
    },

    lillehammer: {
        image: "assets/images/Norway/lillehammer-destination.jpg",
        name: { en: "Lillehammer", no: "Lillehammer" },
        subtitle: { en: "A Mountain Town with Olympic Spirit", no: "En fjellby med olympisk ånd" },
        region: { en: "Innlandet", no: "Innlandet" },
        type: { en: "Mountain Life & History", no: "Fjelliv og historie" },
        season: { en: "December – March", no: "Desember – mars" },
        description: {
            en: "Lillehammer is a charming town surrounded by mountains and lakes. Famous for its Olympic history, it offers culture, outdoor activities and a traditional Norwegian atmosphere.",
            no: "Lillehammer er en sjarmerende by omgitt av fjell og innsjøer, kjent for sin olympiske historie og tradisjonelle norske atmosfære."
        },
        attractions: [
            { name: { en: "Maihaugen", no: "Maihaugen" }, description: { en: "An open-air museum about Norwegian life and history.", no: "Et friluftsmuseum om norsk liv og historie." } },
            { name: { en: "Lysgårdsbakkene", no: "Lysgårdsbakkene" }, description: { en: "The famous Olympic ski jumping arena.", no: "Den berømte olympiske hoppbakken." } },
            { name: { en: "Lillehammer Art Museum", no: "Lillehammer Kunstmuseum" }, description: { en: "A museum featuring Norwegian and international art.", no: "Et museum med norsk og internasjonal kunst." } },
            { name: { en: "Storgata", no: "Storgata" }, description: { en: "The town's main street with traditional buildings.", no: "Byens hovedgate med tradisjonelle bygninger." } },
            { name: { en: "Norwegian Olympic Museum", no: "Norges Olympiske Museum" }, description: { en: "Discover the history of the Olympic Games in Norway.", no: "Oppdag historien om de olympiske lekene i Norge." } },
            { name: { en: "Lake Mjøsa", no: "Mjøsa" }, description: { en: "Norway's largest lake, near the town.", no: "Norges største innsjø, nær byen." } }
        ]
    },

    molde: {
        image: "assets/images/Norway/molde-destination.jpg",
        name: { en: "Molde", no: "Molde" },
        subtitle: { en: "The City of Roses", no: "Rosenes by" },
        region: { en: "Møre og Romsdal", no: "Møre og Romsdal" },
        type: { en: "Fjords & Scenic Views", no: "Fjorder og vakker utsikt" },
        season: { en: "June – August", no: "Juni – august" },
        description: {
            en: "Molde is a coastal town known for its beautiful panorama of mountain peaks and its relaxed atmosphere. It is a great base for discovering the fjords of western Norway.",
            no: "Molde er kjent for sitt vakre panorama av fjelltopper og sin avslappede atmosfære."
        },
        attractions: [
            { name: { en: "Varden Viewpoint", no: "Varden" }, description: { en: "A panoramic viewpoint overlooking Molde and its mountains.", no: "Et utsiktspunkt over Molde og fjellene." } },
            { name: { en: "Romsdal Museum", no: "Romsdalsmuseet" }, description: { en: "A museum presenting regional history and culture.", no: "Et museum om regional historie og kultur." } },
            { name: { en: "Molde Cathedral", no: "Molde domkirke" }, description: { en: "A distinctive church in the town centre.", no: "En særpreget kirke i sentrum." } },
            { name: { en: "Molde International Jazz Festival", no: "Moldejazz" }, description: { en: "One of Europe's oldest jazz festivals.", no: "En av Europas eldste jazzfestivaler." } },
            { name: { en: "Aker Stadium", no: "Aker Stadion" }, description: { en: "A modern football stadium by the fjord.", no: "Et moderne fotballstadion ved fjorden." } },
            { name: { en: "Molde Harbour", no: "Molde havn" }, description: { en: "A pleasant waterfront area with mountain views.", no: "Et hyggelig havneområde med fjellutsikt." } }
        ]
    },

    fredrikstad: {
        image: "assets/images/Norway/fredrikstad-destination.jpg",
        name: { en: "Fredrikstad", no: "Fredrikstad" },
        subtitle: { en: "A Historic Fortress Town", no: "En historisk festningsby" },
        region: { en: "Østfold", no: "Østfold" },
        type: { en: "History & Architecture", no: "Historie og arkitektur" },
        season: { en: "May – September", no: "Mai – september" },
        description: {
            en: "Fredrikstad is famous for its well-preserved fortified old town, riverside setting and charming streets. It offers a journey through Norway's history.",
            no: "Fredrikstad er kjent for sin godt bevarte festningsby, beliggenhet ved elven og sjarmerende gater."
        },
        attractions: [
            { name: { en: "Gamlebyen", no: "Gamlebyen" }, description: { en: "One of the best-preserved fortified towns in Scandinavia.", no: "En av de best bevarte festningsbyene i Skandinavia." } },
            { name: { en: "Kongsten Fortress", no: "Kongsten fort" }, description: { en: "A historic fortress near the old town.", no: "En historisk festning nær gamlebyen." } },
            { name: { en: "Isegran", no: "Isegran" }, description: { en: "An island with maritime history and historic buildings.", no: "En øy med maritim historie og historiske bygninger." } },
            { name: { en: "Fredrikstad Cathedral", no: "Fredrikstad domkirke" }, description: { en: "A neo-Gothic cathedral in the city centre.", no: "En nygotisk domkirke i sentrum." } },
            { name: { en: "The City Ferry", no: "Byferga" }, description: { en: "A ferry connecting different parts of the city.", no: "En ferge som forbinder ulike deler av byen." } },
            { name: { en: "Hankø", no: "Hankø" }, description: { en: "An island known for its coastal scenery.", no: "En øy kjent for sitt vakre kystlandskap." } }
        ]
    },

    drammen: {
        image: "assets/images/Norway/drammen-destination.jpg",
        name: { en: "Drammen", no: "Drammen" },
        subtitle: { en: "A City by the River", no: "En by ved elven" },
        region: { en: "Buskerud", no: "Buskerud" },
        type: { en: "Urban Life & Nature", no: "Byliv og natur" },
        season: { en: "May – September", no: "Mai – september" },
        description: {
            en: "Drammen has transformed into a modern riverside city with cultural spaces, green areas and scenic viewpoints. Its river is at the heart of urban life.",
            no: "Drammen har utviklet seg til en moderne elveby med kulturtilbud, grønne områder og flotte utsiktspunkter."
        },
        attractions: [
            { name: { en: "Spiralen", no: "Spiralen" }, description: { en: "A unique road tunnel leading to a viewpoint.", no: "En unik veitunnel som fører til et utsiktspunkt." } },
            { name: { en: "Ypsilon Bridge", no: "Ypsilonbrua" }, description: { en: "A modern pedestrian bridge across the river.", no: "En moderne gangbro over elven." } },
            { name: { en: "Drammen Museum", no: "Drammens Museum" }, description: { en: "A museum exploring local art and history.", no: "Et museum om lokal kunst og historie." } },
            { name: { en: "Bragernes Square", no: "Bragernes torg" }, description: { en: "A central square surrounded by cafés and shops.", no: "Et sentralt torg omgitt av kafeer og butikker." } },
            { name: { en: "Bragernes Church", no: "Bragernes kirke" }, description: { en: "A landmark church overlooking the square.", no: "En landemerkekirke med utsikt over torget." } },
            { name: { en: "Drammen River", no: "Drammenselva" }, description: { en: "A scenic river running through the city.", no: "En vakker elv som renner gjennom byen." } }
        ]
    }
};

const destinationInterface = {
    en: {
        back: "BACK TO CITIES",
        overview: "Discover the city",
        overviewText: "A closer look at this destination",
        region: "REGION",
        type: "EXPERIENCE",
        season: "BEST TIME TO VISIT",
        attractions: "Places to discover",
        attractionsText: "Explore the highlights of this destination",
        label: "NORWAY"
    },
    no: {
        back: "TILBAKE TIL BYENE",
        overview: "Oppdag byen",
        overviewText: "Bli bedre kjent med reisemålet",
        region: "REGION",
        type: "OPPLEVELSE",
        season: "BESTE REISETID",
        attractions: "Steder å oppdage",
        attractionsText: "Utforsk høydepunktene på reisemålet",
        label: "NORGE"
    }
};

function getNorwayLanguage() {
    const savedLanguage = localStorage.getItem("norwayLanguage");
    return savedLanguage === "no" ? "no" : "en";
}

function setNorwayLanguage(language) {
    if (language !== "en" && language !== "no") return;

    localStorage.setItem("norwayLanguage", language);
    renderDestination();
}

function getText(value, language) {
    return value?.[language] || value?.en || "";
}

function renderDestination() {
    const params = new URLSearchParams(window.location.search);
    const requestedPlace = (params.get("place") || "oslo").toLowerCase();
    const city = destinationData[requestedPlace] || destinationData.oslo;

    const language = getNorwayLanguage();
    const ui = destinationInterface[language];

    const name = document.getElementById("destinationName");
    const subtitle = document.getElementById("destinationSubtitle");
    const description = document.getElementById("destinationDescription");
    const region = document.getElementById("destinationRegion");
    const type = document.getElementById("destinationType");
    const season = document.getElementById("destinationSeason");
    const attractionsContainer = document.getElementById("attractionsContainer");
    const hero = document.querySelector(".destination-hero");

    if (!name || !attractionsContainer) {
        console.error("Destination page: required HTML elements were not found.");
        return;
    }

    document.documentElement.lang = language;
    document.title = `${getText(city.name, language)} | Norway Explore`;

    name.textContent = getText(city.name, language);

    if (subtitle) {
        subtitle.textContent = getText(city.subtitle, language);
    }

    if (description) {
        description.textContent = getText(city.description, language);
    }

    if (region) {
        region.textContent = getText(city.region, language);
    }

    if (type) {
        type.textContent = getText(city.type, language);
    }

    if (season) {
        season.textContent = getText(city.season, language);
    }

    // CITY HERO IMAGE
    if (hero) {
        if (city.image) {
            hero.style.backgroundImage =
                `linear-gradient(rgba(5, 15, 27, 0.30), rgba(5, 15, 27, 0.65)), url("${city.image}")`;
        } else {
            hero.style.backgroundImage = "none";
        }
    }

    // BACK BUTTON
    const backButton = document.querySelector(".destination-back-button");

    if (backButton) {
        backButton.textContent = `← ${ui.back}`;
        backButton.href = "cities.html";
    }

    // DESTINATION LABEL
    const label = document.querySelector(".destination-label");

    if (label) {
        label.textContent = `${ui.label} · TRAVEL GUIDE`;
    }

    // SECTION HEADINGS
    const sectionHeadings = document.querySelectorAll(".destination-section-heading");

    if (sectionHeadings[0]) {
        const heading = sectionHeadings[0].querySelector("h2");
        const paragraph = sectionHeadings[0].querySelector("p");

        if (heading) heading.textContent = ui.overview;
        if (paragraph) paragraph.textContent = ui.overviewText;
    }

    if (sectionHeadings[1]) {
        const heading = sectionHeadings[1].querySelector("h2");
        const paragraph = sectionHeadings[1].querySelector("p");

        if (heading) heading.textContent = ui.attractions;
        if (paragraph) paragraph.textContent = ui.attractionsText;
    }

    // FACT LABELS
    const factLabels = document.querySelectorAll(".destination-fact span");

    if (factLabels.length >= 3) {
        factLabels[0].textContent = ui.region;
        factLabels[1].textContent = ui.type;
        factLabels[2].textContent = ui.season;
    }

    // ATTRACTIONS
    attractionsContainer.innerHTML = city.attractions.map((attraction, index) => `
        <article class="attraction-card">
            <span class="attraction-number">
                ${String(index + 1).padStart(2, "0")}
            </span>

            <div class="attraction-content">
                <h3>${getText(attraction.name, language)}</h3>
                <p>${getText(attraction.description, language)}</p>
            </div>
        </article>
    `).join("");

    // LANGUAGE SWITCHER
    const languageSwitcher = document.getElementById("languageSwitcher");

    if (languageSwitcher) {
        languageSwitcher.value = language;

        languageSwitcher.onchange = (event) => {
            setNorwayLanguage(event.target.value);
        };
    }

    // NAVIGATION
    const navLinks = document.querySelectorAll(".site-nav a");

    navLinks.forEach((link, index) => {
        if (index === 0) {
            link.textContent = language === "no" ? "Hjem" : "Home";
        } else if (index === 1) {
            link.textContent = language === "no" ? "Destinasjoner" : "Destinations";
        } else if (index === 2) {
            link.textContent = language === "no" ? "Oppdag" : "Discover";
        }
    });
}

document.addEventListener("DOMContentLoaded", renderDestination);
