
/* =========================================
   NORWAY EXPLORE - DESTINATION DATA
========================================= */

const destinationData = {

    oslo: {
        image: "",
        name: { en: "Oslo", no: "Oslo" },
        subtitle: { en: "The Heart of Norway", no: "Norges hjerte" },
        region: { en: "Eastern Norway", no: "Østlandet" },
        type: { en: "Culture & Modern Life", no: "Kultur og moderne liv" },
        season: { en: "Summer", no: "Sommer" },
        description: {
            en: "Oslo is Norway's capital, a modern city surrounded by forests and the Oslofjord. It combines contemporary architecture, fascinating museums and a relaxed Scandinavian atmosphere.",
            no: "Oslo er Norges hovedstad, en moderne by omgitt av skoger og Oslofjorden. Byen kombinerer moderne arkitektur, spennende museer og en avslappet skandinavisk atmosfære."
        },
        attractions: [
            {
                name: { en: "Oslo Opera House", no: "Operahuset i Oslo" },
                description: { en: "An iconic waterfront building known for its striking architecture and accessible rooftop.", no: "En ikonisk bygning ved vannet, kjent for sin karakteristiske arkitektur og tilgjengelige takterrasse." }
            },
            {
                name: { en: "Vigeland Park", no: "Vigelandsparken" },
                description: { en: "A unique sculpture park featuring works by Gustav Vigeland.", no: "En unik skulpturpark med verk av Gustav Vigeland." }
            },
            {
                name: { en: "Akershus Fortress", no: "Akershus festning" },
                description: { en: "A medieval fortress overlooking the harbour and the Oslofjord.", no: "En middelalderfestning med utsikt over havnen og Oslofjorden." }
            },
            {
                name: { en: "MUNCH Museum", no: "MUNCH-museet" },
                description: { en: "A museum dedicated to the life and works of artist Edvard Munch.", no: "Et museum viet livet og verkene til kunstneren Edvard Munch." }
            },
            {
                name: { en: "Holmenkollen", no: "Holmenkollen" },
                description: { en: "A famous ski jump and viewpoint overlooking the city.", no: "En berømt hoppbakke og et utsiktspunkt over byen." }
            },
            {
                name: { en: "Aker Brygge", no: "Aker Brygge" },
                description: { en: "A lively waterfront district with restaurants, shops and views of the fjord.", no: "Et livlig område ved vannet med restauranter, butikker og utsikt over fjorden." }
            }
        ]
    },

    bergen: {
        image: "",
        name: { en: "Bergen", no: "Bergen" },
        subtitle: { en: "The Gateway to the Fjords", no: "Porten til fjordene" },
        region: { en: "Western Norway", no: "Vestlandet" },
        type: { en: "Fjords & History", no: "Fjorder og historie" },
        season: { en: "Summer", no: "Sommer" },
        description: {
            en: "Bergen is a historic coastal city surrounded by mountains and fjords. Famous for its colourful wooden houses, maritime heritage and beautiful natural scenery, it is one of Norway's most distinctive destinations.",
            no: "Bergen er en historisk kystby omgitt av fjell og fjorder. Byen er kjent for sine fargerike trehus, maritime historie og vakre natur."
        },
        attractions: [
            {
                name: { en: "Bryggen", no: "Bryggen" },
                description: { en: "A historic waterfront district with colourful wooden buildings and a UNESCO World Heritage designation.", no: "Et historisk havneområde med fargerike trebygninger og status som verdensarv." }
            },
            {
                name: { en: "Mount Fløyen", no: "Fløyen" },
                description: { en: "A popular mountain viewpoint offering panoramic views over Bergen.", no: "Et populært utsiktspunkt med panoramautsikt over Bergen." }
            },
            {
                name: { en: "Fish Market", no: "Fisketorget" },
                description: { en: "A traditional market known for seafood and local specialities.", no: "Et tradisjonelt marked kjent for sjømat og lokale spesialiteter." }
            },
            {
                name: { en: "Mount Ulriken", no: "Ulriken" },
                description: { en: "The highest of Bergen's seven mountains, with spectacular views.", no: "Det høyeste av Bergens syv fjell, med fantastisk utsikt." }
            },
            {
                name: { en: "Bergenhus Fortress", no: "Bergenhus festning" },
                description: { en: "One of Norway's oldest and best-preserved fortresses.", no: "En av Norges eldste og best bevarte festninger." }
            },
            {
                name: { en: "KODE Art Museums", no: "KODE kunstmuseer" },
                description: { en: "A collection of museums featuring Norwegian and international art.", no: "En samling museer med norsk og internasjonal kunst." }
            }
        ]
    },

    tromso: {
        image: "",
        name: { en: "Tromsø", no: "Tromsø" },
        subtitle: { en: "The Gateway to the Arctic", no: "Porten til Arktis" },
        region: { en: "Northern Norway", no: "Nord-Norge" },
        type: { en: "Arctic Nature & Culture", no: "Arktisk natur og kultur" },
        season: { en: "Winter / Summer", no: "Vinter / Sommer" },
        description: {
            en: "Tromsø is a vibrant city above the Arctic Circle, surrounded by mountains, islands and Arctic landscapes. It is internationally known for its northern lights, midnight sun and rich cultural life.",
            no: "Tromsø er en livlig by nord for polarsirkelen, omgitt av fjell, øyer og arktisk natur. Byen er kjent for nordlyset, midnattssolen og et rikt kulturliv."
        },
        attractions: [
            {
                name: { en: "Arctic Cathedral", no: "Ishavskatedralen" },
                description: { en: "A striking modern church recognised for its distinctive triangular architecture.", no: "En moderne kirke kjent for sin karakteristiske trekantede arkitektur." }
            },
            {
                name: { en: "Fjellheisen Cable Car", no: "Fjellheisen" },
                description: { en: "A cable car offering spectacular views over Tromsø and the surrounding islands.", no: "En taubane med fantastisk utsikt over Tromsø og øyene rundt." }
            },
            {
                name: { en: "Polaria", no: "Polaria" },
                description: { en: "An Arctic experience centre dedicated to polar environments and wildlife.", no: "Et arktisk opplevelsessenter viet polare miljøer og dyreliv." }
            },
            {
                name: { en: "Polarmuseet", no: "Polarmuseet" },
                description: { en: "A museum exploring Arctic expeditions and the history of polar exploration.", no: "Et museum om arktiske ekspedisjoner og polarhistorie." }
            },
            {
                name: { en: "Prestvannet", no: "Prestvannet" },
                description: { en: "A peaceful lake surrounded by walking paths and nature.", no: "En fredelig innsjø omgitt av turstier og natur." }
            },
            {
                name: { en: "Tromsø Bridge", no: "Tromsøbrua" },
                description: { en: "An important city landmark connecting Tromsøya with the mainland.", no: "Et viktig landemerke som forbinder Tromsøya med fastlandet." }
            }
        ]
    },

    stavanger: {
        image: "",
        name: { en: "Stavanger", no: "Stavanger" },
        subtitle: { en: "The City of Contrasts", no: "Kontras­tenes by" },
        region: { en: "Rogaland", no: "Rogaland" },
        type: { en: "Coastal Life & Nature", no: "Kystliv og natur" },
        season: { en: "Summer", no: "Sommer" },
        description: {
            en: "Stavanger is a coastal city known for its historic old town, colourful streets and connection to Norway's energy industry. It is also a gateway to some of the country's most impressive natural landscapes.",
            no: "Stavanger er en kystby kjent for sin historiske gamleby, fargerike gater og tilknytning til Norges energinæring. Byen er også et utgangspunkt for noen av landets mest imponerende naturområder."
        },
        attractions: [
            {
                name: { en: "Gamle Stavanger", no: "Gamle Stavanger" },
                description: { en: "A charming historic district with well-preserved white wooden houses.", no: "Et sjarmerende historisk område med godt bevarte hvite trehus." }
            },
            {
                name: { en: "Øvre Holmegate", no: "Øvre Holmegate" },
                description: { en: "A colourful street filled with cafés, shops and lively atmosphere.", no: "En fargerik gate full av kafeer, butikker og livlig atmosfære." }
            },
            {
                name: { en: "Norwegian Petroleum Museum", no: "Norsk Oljemuseum" },
                description: { en: "A museum exploring Norway's oil and gas industry.", no: "Et museum som utforsker Norges olje- og gassindustri." }
            },
            {
                name: { en: "Stavanger Cathedral", no: "Stavanger domkirke" },
                description: { en: "A medieval cathedral and one of the city's most important landmarks.", no: "En middelalderkatedral og et av byens viktigste landemerker." }
            },
            {
                name: { en: "Sverd i fjell", no: "Sverd i fjell" },
                description: { en: "A monument commemorating the historic Battle of Hafrsfjord.", no: "Et monument til minne om det historiske slaget i Hafrsfjord." }
            },
            {
                name: { en: "Lysefjord", no: "Lysefjorden" },
                description: { en: "A spectacular fjord known for its dramatic cliffs and mountain scenery.", no: "En spektakulær fjord kjent for sine dramatiske klipper og fjellandskap." }
            }
        ]
    },

    trondheim: {
        image: "",
        name: { en: "Trondheim", no: "Trondheim" },
        subtitle: { en: "The Historic Heart of Norway", no: "Norges historiske hjerte" },
        region: { en: "Trøndelag", no: "Trøndelag" },
        type: { en: "History & Student Life", no: "Historie og studentliv" },
        season: { en: "Summer", no: "Sommer" },
        description: {
            en: "Trondheim is a historic city known for its impressive cathedral, colourful waterfront warehouses and lively university atmosphere. It combines medieval heritage with modern Norwegian culture.",
            no: "Trondheim er en historisk by kjent for sin imponerende katedral, fargerike brygger og livlige studentmiljø. Byen kombinerer middelalderhistorie med moderne norsk kultur."
        },
        attractions: [
            {
                name: { en: "Nidaros Cathedral", no: "Nidarosdomen" },
                description: { en: "Norway's national sanctuary and one of the country's most important Gothic buildings.", no: "Norges nasjonalhelligdom og en av landets viktigste gotiske bygninger." }
            },
            {
                name: { en: "Bakklandet", no: "Bakklandet" },
                description: { en: "A picturesque neighbourhood with colourful wooden houses and cafés.", no: "Et pittoresk område med fargerike trehus og kafeer." }
            },
            {
                name: { en: "Old Town Bridge", no: "Gamle Bybro" },
                description: { en: "A historic bridge offering beautiful views of the river and old warehouses.", no: "En historisk bro med vakker utsikt over elven og de gamle bryggene." }
            },
            {
                name: { en: "Kristiansten Fortress", no: "Kristiansten festning" },
                description: { en: "A historic fortress overlooking the city.", no: "En historisk festning med utsikt over byen." }
            },
            {
                name: { en: "Rockheim", no: "Rockheim" },
                description: { en: "Norway's national museum of popular music.", no: "Norges nasjonale museum for populærmusikk." }
            },
            {
                name: { en: "Munkholmen", no: "Munkholmen" },
                description: { en: "A small island with a fascinating history in the Trondheim Fjord.", no: "En liten øy med en spennende historie i Trondheimsfjorden." }
            }
        ]
    },

    alesund: {
        image: "",
        name: { en: "Ålesund", no: "Ålesund" },
        subtitle: { en: "The Art Nouveau City", no: "Jugendstilbyen" },
        region: { en: "Møre og Romsdal", no: "Møre og Romsdal" },
        type: { en: "Architecture & Fjords", no: "Arkitektur og fjorder" },
        season: { en: "Summer", no: "Sommer" },
        description: {
            en: "Ålesund is a coastal city famous for its Art Nouveau architecture and spectacular location across several islands. Mountains and fjords create an unforgettable backdrop.",
            no: "Ålesund er en kystby kjent for sin jugendstilarkitektur og spektakulære beliggenhet på flere øyer. Fjell og fjorder skaper en uforglemmelig ramme rundt byen."
        },
        attractions: [
            {
                name: { en: "Aksla Viewpoint", no: "Aksla utsiktspunkt" },
                description: { en: "A famous viewpoint with panoramic views over the city and surrounding islands.", no: "Et berømt utsiktspunkt med panoramautsikt over byen og øyene rundt." }
            },
            {
                name: { en: "Art Nouveau Centre", no: "Jugendstilsenteret" },
                description: { en: "A museum dedicated to the city's distinctive architectural heritage.", no: "Et museum viet byens særegne arkitektoniske arv." }
            },
            {
                name: { en: "Ålesund Harbour", no: "Ålesund havn" },
                description: { en: "A picturesque harbour surrounded by colourful buildings and coastal scenery.", no: "En pittoresk havn omgitt av fargerike bygninger og kystlandskap." }
            },
            {
                name: { en: "Atlantic Sea Park", no: "Atlanterhavsparken" },
                description: { en: "A marine science centre and aquarium showcasing Nordic sea life.", no: "Et vitensenter og akvarium som viser livet i nordiske havområder." }
            },
            {
                name: { en: "Sunnmøre Museum", no: "Sunnmøre Museum" },
                description: { en: "An open-air museum presenting regional history and traditional buildings.", no: "Et friluftsmuseum som viser regional historie og tradisjonelle bygninger." }
            },
            {
                name: { en: "Brosundet", no: "Brosundet" },
                description: { en: "A beautiful canal-like harbour area in the centre of Ålesund.", no: "Et vakkert kanallignende havneområde midt i Ålesund." }
            }
        ]
    },

    kristiansand: {
        image: "",
        name: { en: "Kristiansand", no: "Kristiansand" },
        subtitle: { en: "The Southern Coastal City", no: "Sørlandets kystby" },
        region: { en: "Agder", no: "Agder" },
        type: { en: "Beaches & Coastal Life", no: "Strender og kystliv" },
        season: { en: "Summer", no: "Sommer" },
        description: {
            en: "Kristiansand is a popular coastal city in southern Norway, known for its beaches, charming old town and lively summer atmosphere. Its harbour and nearby islands make it an attractive seaside destination.",
            no: "Kristiansand er en populær kystby på Sørlandet, kjent for strendene, den sjarmerende gamlebyen og den livlige sommerstemningen. Havnen og øyene i nærheten gjør byen til et attraktivt reisemål."
        },
        attractions: [
            {
                name: { en: "Posebyen", no: "Posebyen" },
                description: { en: "A historic neighbourhood with traditional white wooden houses.", no: "Et historisk område med tradisjonelle hvite trehus." }
            },
            {
                name: { en: "Bystranda", no: "Bystranda" },
                description: { en: "A popular city beach close to the centre and harbour.", no: "En populær bystrand nær sentrum og havnen." }
            },
            {
                name: { en: "Fiskebrygga", no: "Fiskebrygga" },
                description: { en: "A lively waterfront area with restaurants and colourful buildings.", no: "Et livlig havneområde med restauranter og fargerike bygninger." }
            },
            {
                name: { en: "Kristiansand Cathedral", no: "Kristiansand domkirke" },
                description: { en: "A prominent cathedral located in the heart of the city.", no: "En markant domkirke midt i sentrum." }
            },
            {
                name: { en: "Ravnedalen", no: "Ravnedalen" },
                description: { en: "A peaceful park surrounded by impressive cliffs and greenery.", no: "En fredelig park omgitt av imponerende klipper og grøntområder." }
            },
            {
                name: { en: "Odderøya", no: "Odderøya" },
                description: { en: "An island offering walking trails, coastal views and cultural spaces.", no: "En øy med turstier, kystutsikt og kulturarenaer." }
            }
        ]
    },

    bodo: {
        image: "",
        name: { en: "Bodø", no: "Bodø" },
        subtitle: { en: "The Arctic Coastal City", no: "Den arktiske kystbyen" },
        region: { en: "Nordland", no: "Nordland" },
        type: { en: "Nature & Arctic Experiences", no: "Natur og arktiske opplevelser" },
        season: { en: "Summer / Winter", no: "Sommer / Vinter" },
        description: {
            en: "Bodø is a northern coastal city surrounded by dramatic mountains, islands and open sea. It is an excellent starting point for discovering the natural wonders of the Arctic region.",
            no: "Bodø er en nordlig kystby omgitt av dramatiske fjell, øyer og åpent hav. Byen er et flott utgangspunkt for å oppdage naturens underverker i Arktis."
        },
        attractions: [
            {
                name: { en: "Saltstraumen", no: "Saltstraumen" },
                description: { en: "One of the world's strongest tidal currents, known for its powerful natural movement.", no: "En av verdens sterkeste tidevannsstrømmer, kjent for sine kraftige vannbevegelser." }
            },
            {
                name: { en: "Norwegian Aviation Museum", no: "Norsk Luftfartsmuseum" },
                description: { en: "A museum exploring the history of aviation in Norway.", no: "Et museum som utforsker luftfartens historie i Norge." }
            },
            {
                name: { en: "Bodø Cathedral", no: "Bodø domkirke" },
                description: { en: "A modern cathedral and an important landmark in the city centre.", no: "En moderne domkirke og et viktig landemerke i sentrum." }
            },
            {
                name: { en: "Keiservarden", no: "Keiservarden" },
                description: { en: "A mountain viewpoint offering wide views of Bodø and the surrounding coast.", no: "Et fjellutsiktspunkt med vid utsikt over Bodø og kysten rundt." }
            },
            {
                name: { en: "Mjelle Beach", no: "Mjelle" },
                description: { en: "A scenic beach known for its striking colours and mountain surroundings.", no: "En naturskjønn strand kjent for sine spesielle farger og fjellene rundt." }
            },
            {
                name: { en: "Stormen Library", no: "Stormen bibliotek" },
                description: { en: "A modern cultural building with distinctive architecture by the harbour.", no: "En moderne kulturbygning med særpreget arkitektur ved havnen." }
            }
        ]
    },

    lillehammer: {
        image: "",
        name: { en: "Lillehammer", no: "Lillehammer" },
        subtitle: { en: "The Olympic Mountain Town", no: "OL-byen ved fjellene" },
        region: { en: "Innlandet", no: "Innlandet" },
        type: { en: "Winter Sports & Culture", no: "Vintersport og kultur" },
        season: { en: "Winter / Summer", no: "Vinter / Sommer" },
        description: {
            en: "Lillehammer is a charming town surrounded by mountains and lakes, internationally known for hosting the 1994 Winter Olympics. It combines outdoor activities, cultural attractions and traditional Norwegian architecture.",
            no: "Lillehammer er en sjarmerende by omgitt av fjell og innsjøer, internasjonalt kjent for vinter-OL i 1994. Byen kombinerer friluftsaktiviteter, kulturattraksjoner og tradisjonell norsk arkitektur."
        },
        attractions: [
            {
                name: { en: "Maihaugen", no: "Maihaugen" },
                description: { en: "An open-air museum presenting Norwegian history and traditional buildings.", no: "Et friluftsmuseum som viser norsk historie og tradisjonelle bygninger." }
            },
            {
                name: { en: "Lysgårdsbakkene", no: "Lysgårdsbakkene" },
                description: { en: "The famous Olympic ski jumping arena overlooking Lillehammer.", no: "Den berømte olympiske hoppbakken med utsikt over Lillehammer." }
            },
            {
                name: { en: "Storgata", no: "Storgata" },
                description: { en: "The town's main street, known for its wooden buildings and small shops.", no: "Byens hovedgate, kjent for trehus og små butikker." }
            },
            {
                name: { en: "Lillehammer Art Museum", no: "Lillehammer Kunstmuseum" },
                description: { en: "An art museum featuring Norwegian and international works.", no: "Et kunstmuseum med norske og internasjonale verk." }
            },
            {
                name: { en: "Norwegian Olympic Museum", no: "Norges Olympiske Museum" },
                description: { en: "A museum exploring the history of the Olympic Games in Norway.", no: "Et museum som utforsker historien til de olympiske lekene i Norge." }
            },
            {
                name: { en: "Lake Mjøsa", no: "Mjøsa" },
                description: { en: "Norway's largest lake, offering beautiful scenery and outdoor experiences.", no: "Norges største innsjø, med vakker natur og friluftsopplevelser." }
            }
        ]
    },

    molde: {
        image: "",
        name: { en: "Molde", no: "Molde" },
        subtitle: { en: "The City of Roses", no: "Rosenes by" },
        region: { en: "Møre og Romsdal", no: "Møre og Romsdal" },
        type: { en: "Mountains & Coastal Views", no: "Fjell og kystutsikt" },
        season: { en: "Summer", no: "Sommer" },
        description: {
            en: "Molde is a scenic coastal town known for its panoramic mountain views, green spaces and annual jazz festival. Its setting beside the fjord makes it a beautiful destination for nature lovers.",
            no: "Molde er en naturskjønn kystby kjent for panoramautsikt over fjellene, grønne områder og den årlige jazzfestivalen. Beliggenheten ved fjorden gjør byen til et vakkert reisemål for naturelskere."
        },
        attractions: [
            {
                name: { en: "Varden Viewpoint", no: "Varden" },
                description: { en: "A famous viewpoint with views of the Molde panorama and surrounding mountains.", no: "Et berømt utsiktspunkt med utsikt over Moldepanoramaet og fjellene rundt." }
            },
            {
                name: { en: "Romsdal Museum", no: "Romsdalsmuseet" },
                description: { en: "An open-air museum presenting the cultural history of the region.", no: "Et friluftsmuseum som viser regionens kulturhistorie." }
            },
            {
                name: { en: "Molde Cathedral", no: "Molde domkirke" },
                description: { en: "A distinctive church known for its modern architecture and tall tower.", no: "En særpreget kirke kjent for moderne arkitektur og høyt tårn." }
            },
            {
                name: { en: "Molde Harbour", no: "Molde havn" },
                description: { en: "A waterfront area with views across the fjord and surrounding mountains.", no: "Et havneområde med utsikt over fjorden og fjellene rundt." }
            },
            {
                name: { en: "Atlantic Road", no: "Atlanterhavsveien" },
                description: { en: "A spectacular coastal road connecting islands across the open sea.", no: "En spektakulær kystvei som forbinder øyer over åpent hav." }
            },
            {
                name: { en: "Molde International Jazz Festival", no: "Moldejazz" },
                description: { en: "One of Europe's longest-running jazz festivals, held every summer.", no: "En av Europas lengstlevende jazzfestivaler, arrangert hver sommer." }
            }
        ]
    },

    fredrikstad: {
        image: "",
        name: { en: "Fredrikstad", no: "Fredrikstad" },
        subtitle: { en: "The Historic Fortress City", no: "Festningsbyen" },
        region: { en: "Østfold", no: "Østfold" },
        type: { en: "History & Riverside Life", no: "Historie og elveliv" },
        season: { en: "Spring / Summer", no: "Vår / Sommer" },
        description: {
            en: "Fredrikstad is a historic city known for its beautifully preserved fortified old town and its location along the Glomma River. Its cobbled streets, historic buildings and waterfront create a distinctive atmosphere.",
            no: "Fredrikstad er en historisk by kjent for sin godt bevarte festningsbydel og beliggenhet langs Glomma. Brosteinsgater, historiske bygninger og havneområder skaper en særegen atmosfære."
        },
        attractions: [
            {
                name: { en: "Gamlebyen", no: "Gamlebyen" },
                description: { en: "One of Northern Europe's best-preserved fortified towns.", no: "En av Nord-Europas best bevarte festningsbyer." }
            },
            {
                name: { en: "Kongsten Fortress", no: "Kongsten fort" },
                description: { en: "A historic fortress built to defend the old town.", no: "En historisk festning bygget for å forsvare Gamlebyen." }
            },
            {
                name: { en: "Isegran", no: "Isegran" },
                description: { en: "A historic island with maritime heritage and old buildings.", no: "En historisk øy med maritim kulturarv og gamle bygninger." }
            },
            {
                name: { en: "Fredrikstad Cathedral", no: "Fredrikstad domkirke" },
                description: { en: "A prominent neo-Gothic church in the city centre.", no: "En markant nygotisk kirke i sentrum." }
            },
            {
                name: { en: "The Glomma River", no: "Glomma" },
                description: { en: "Norway's longest river, an important part of the city's identity.", no: "Norges lengste elv og en viktig del av byens identitet." }
            },
            {
                name: { en: "Hankø Island", no: "Hankø" },
                description: { en: "A peaceful island known for its coastal scenery and outdoor activities.", no: "En fredelig øy kjent for kystlandskap og friluftsaktiviteter." }
            }
        ]
    },

    drammen: {
        image: "",
        name: { en: "Drammen", no: "Drammen" },
        subtitle: { en: "A City by the River", no: "Byen ved elva" },
        region: { en: "Buskerud", no: "Buskerud" },
        type: { en: "Urban Life & Nature", no: "Byliv og natur" },
        season: { en: "Spring / Summer", no: "Vår / Sommer" },
        description: {
            en: "Drammen is a modern city built along the Drammenselva River, combining an attractive waterfront, cultural spaces and nearby hills. Its renewed city centre offers a pleasant mix of urban life and nature.",
            no: "Drammen er en moderne by langs Drammenselva, med en attraktiv elvepromenade, kulturtilbud og nærliggende åser. Det fornyede sentrum kombinerer byliv og natur på en fin måte."
        },
        attractions: [
            {
                name: { en: "Ypsilon Bridge", no: "Ypsilon" },
                description: { en: "A distinctive pedestrian bridge and one of Drammen's modern landmarks.", no: "En karakteristisk gangbro og et av Drammens moderne landemerker." }
            },
            {
                name: { en: "Spiralen", no: "Spiralen" },
                description: { en: "A unique spiral tunnel leading to a viewpoint above the city.", no: "En unik spiraltunnel som fører til et utsiktspunkt over byen." }
            },
            {
                name: { en: "Drammen Museum", no: "Drammens Museum" },
                description: { en: "A museum presenting art, cultural history and local heritage.", no: "Et museum som viser kunst, kulturhistorie og lokal arv." }
            },
            {
                name: { en: "Bragernes Square", no: "Bragernes torg" },
                description: { en: "A central city square surrounded by shops, cafés and historic buildings.", no: "Et sentralt bytorg omgitt av butikker, kafeer og historiske bygninger." }
            },
            {
                name: { en: "Drammen River Promenade", no: "Elvepromenaden" },
                description: { en: "A pleasant riverside route for walking and enjoying the city.", no: "En hyggelig turvei langs elven hvor man kan oppleve byen." }
            },
            {
                name: { en: "Bragernesåsen", no: "Bragernesåsen" },
                description: { en: "A green hillside with walking trails and views over Drammen.", no: "En grønn åsside med turstier og utsikt over Drammen." }
            }
        ]
    }

};


/* =========================================
   PAGE INTERFACE / TRANSLATIONS
========================================= */

const destinationInterface = {
    en: {
        heroLabel: "NORWAY · TRAVEL GUIDE",
        overview: "THE DESTINATION",
        about: "Discover the city",
        attractions: "PLACES & EXPERIENCES",
        explore: "Explore the best places in this destination",
        back: "BACK TO DESTINATIONS",
        region: "REGION",
        type: "EXPERIENCE",
        season: "BEST TIME TO VISIT"
    },

    no: {
        heroLabel: "NORGE · REISEGUIDE",
        overview: "DESTINASJONEN",
        about: "Oppdag byen",
        attractions: "STEDER OG OPPLEVELSER",
        explore: "Oppdag de beste stedene i denne destinasjonen",
        back: "TILBAKE TIL DESTINASJONENE",
        region: "REGION",
        type: "OPPLEVELSE",
        season: "BESTE TID Å BESØKE"
    }
};


/* =========================================
   LANGUAGE
========================================= */

function getNorwayLanguage() {
    const savedLanguage = localStorage.getItem("norwayLanguage");

    return savedLanguage === "no" ? "no" : "en";
}

function setNorwayLanguage(language) {
    localStorage.setItem("norwayLanguage", language);
    renderDestination();
}


/* =========================================
   RENDER DESTINATION
========================================= */

function renderDestination() {

    const params = new URLSearchParams(window.location.search);
    const cityKey = (params.get("place") || "oslo").toLowerCase();
    const city = destinationData[cityKey];

    if (!city) {
        console.error("Destination not found:", cityKey);
        return;
    }

    const language = getNorwayLanguage();
    const t = destinationInterface[language];

    document.documentElement.lang = language;
    document.title = `${city.name[language]} | Norway Explore`;

    const nameElement = document.getElementById("destinationName");
    const subtitleElement = document.getElementById("destinationSubtitle");
    const descriptionElement = document.getElementById("destinationDescription");
    const regionElement = document.getElementById("destinationRegion");
    const typeElement = document.getElementById("destinationType");
    const seasonElement = document.getElementById("destinationSeason");
    const attractionsElement = document.getElementById("attractionsContainer");

    if (nameElement) {
        nameElement.textContent = city.name[language];
    }

    if (subtitleElement) {
        subtitleElement.textContent = city.subtitle[language];
    }

    if (descriptionElement) {
        descriptionElement.textContent = city.description[language];
    }

    if (regionElement) {
        regionElement.textContent = city.region[language];
    }

    if (typeElement) {
        typeElement.textContent = city.type[language];
    }

    if (seasonElement) {
        seasonElement.textContent = city.season[language];
    }


    /* HERO IMAGE */

    const hero = document.querySelector(".destination-hero");

    if (hero) {
        if (city.image) {
            hero.style.backgroundImage = `
                linear-gradient(
                    90deg,
                    rgba(10, 25, 39, 0.65),
                    rgba(10, 25, 39, 0.15)
                ),
                url("${city.image}")
            `;
        } else {
            hero.style.backgroundImage = "none";
        }
    }


    /* HERO LABEL */

    const heroLabel = document.querySelector(
        ".destination-hero .destination-label"
    );

    if (heroLabel) {
        heroLabel.textContent = t.heroLabel;
    }


    /* OVERVIEW SECTION */

    const overviewLabel = document.querySelector(
        ".destination-overview .destination-section-heading > span"
    );

    const overviewTitle = document.querySelector(
        ".destination-overview .destination-section-heading h2"
    );

    if (overviewLabel) {
        overviewLabel.textContent = t.overview;
    }

    if (overviewTitle) {
        overviewTitle.textContent = t.about;
    }


    /* ATTRACTIONS SECTION */

    const attractionsLabel = document.querySelector(
        ".destination-attractions .destination-section-heading > span"
    );

    const attractionsTitle = document.querySelector(
        ".destination-attractions .destination-section-heading h2"
    );

    if (attractionsLabel) {
        attractionsLabel.textContent = t.attractions;
    }

    if (attractionsTitle) {
        attractionsTitle.textContent = t.explore;
    }


    /* BACK BUTTON */

    const backButton = document.querySelector(
        ".destination-back-button"
    );

    if (backButton) {
        backButton.textContent = `← ${t.back}`;
        backButton.href = "cities.html";
    }


    /* FACT LABELS */

    const factLabels = document.querySelectorAll(
        ".destination-fact span"
    );

    if (factLabels.length >= 3) {
        factLabels[0].textContent = t.region;
        factLabels[1].textContent = t.type;
        factLabels[2].textContent = t.season;
    }


    /* NAVIGATION TRANSLATIONS */

    document.querySelectorAll(".site-nav a").forEach(link => {

        const englishText = link.dataset.en;
        const norwegianText = link.dataset.no;

        if (language === "no" && norwegianText) {
            link.textContent = norwegianText;
        } else if (englishText) {
            link.textContent = englishText;
        }

    });


    /* ATTRACTION CARDS */

    if (attractionsElement) {

        attractionsElement.innerHTML = city.attractions.map((attraction, index) => `

            <article class="attraction-card">

                <div class="attraction-number">
                    ${String(index + 1).padStart(2, "0")}
                </div>

                <div class="attraction-content">

                    <h3>${attraction.name[language]}</h3>

                    <p>${attraction.description[language]}</p>

                </div>

            </article>

        `).join("");

    }


    /* LANGUAGE SELECTOR */

    const languageSwitcher = document.getElementById("languageSwitcher");

    if (languageSwitcher) {

        languageSwitcher.value = language;

        languageSwitcher.onchange = function () {
            setNorwayLanguage(this.value);
        };

    }

}


/* =========================================
   INITIALIZE
========================================= */

document.addEventListener("DOMContentLoaded", renderDestination);
