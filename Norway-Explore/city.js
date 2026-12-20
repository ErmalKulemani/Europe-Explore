
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // NORWAY EXPLORE - CITY DATABASE
    // ==========================================

    const cities = {

        oslo: {
            name: "Oslo",
            region: {
                en: "Eastern Norway",
                no: "Østlandet"
            },
            subtitle: {
                en: "The capital of Norway",
                no: "Norges hovedstad"
            },
            image: "../assets/images/Norway/Oslo.jpg",
            description: {
                en: "Oslo is the capital and largest city of Norway. Located between the Oslofjord and green forested hills, the city combines modern architecture, cultural attractions and easy access to nature.",
                no: "Oslo er Norges hovedstad og største by. Byen ligger mellom Oslofjorden og grønne åser, og kombinerer moderne arkitektur, kulturelle attraksjoner og nærhet til naturen."
            },
            attractions: {
                en: [
                    ["The Oslo Opera House", "A remarkable waterfront building known for its distinctive architecture and accessible roof."],
                    ["Akershus Fortress", "A historic medieval fortress overlooking the Oslofjord."],
                    ["Vigeland Park", "A famous sculpture park featuring works by Gustav Vigeland."],
                    ["MUNCH Museum", "A major museum dedicated to the Norwegian artist Edvard Munch."]
                ],
                no: [
                    ["Operahuset i Oslo", "En imponerende bygning ved vannet, kjent for sin karakteristiske arkitektur og tilgjengelige tak."],
                    ["Akershus festning", "En historisk middelalderfestning med utsikt over Oslofjorden."],
                    ["Vigelandsparken", "En kjent skulpturpark med verk av Gustav Vigeland."],
                    ["MUNCH-museet", "Et stort museum viet til den norske kunstneren Edvard Munch."]
                ]
            },
            culture: {
                en: "Oslo has a lively cultural scene, with museums, galleries, theatres and music venues. Outdoor activities are also an important part of everyday life, with forests, hiking trails and the fjord close to the city.",
                no: "Oslo har et levende kulturliv med museer, gallerier, teatre og konsertscener. Friluftsliv er også en viktig del av hverdagen, med skoger, turstier og fjorden nær byen."
            },
            food: {
                en: "The city's food scene combines traditional Norwegian dishes with international influences. Seafood, fresh fish and local specialities can be found in restaurants and markets throughout Oslo.",
                no: "Matscenen i byen kombinerer tradisjonelle norske retter med internasjonale smaker. Sjømat, fersk fisk og lokale spesialiteter finnes på restauranter og markeder i hele Oslo."
            }
        },

        bergen: {
            name: "Bergen",
            region: {
                en: "Western Norway",
                no: "Vestlandet"
            },
            subtitle: {
                en: "The gateway to the fjords",
                no: "Porten til fjordene"
            },
            image: "../assets/images/Norway/Bergen.jpg",
            description: {
                en: "Bergen is a historic coastal city surrounded by mountains and fjords. Its colourful waterfront, maritime heritage and beautiful natural setting make it one of Norway's most recognisable destinations.",
                no: "Bergen er en historisk kystby omgitt av fjell og fjorder. Den fargerike havnen, maritime historien og vakre naturen gjør byen til et av Norges mest kjente reisemål."
            },
            attractions: {
                en: [
                    ["Bryggen", "The historic waterfront district with colourful wooden buildings and a long trading history."],
                    ["Mount Fløyen", "A popular mountain viewpoint overlooking Bergen and its surroundings."],
                    ["Fish Market", "A traditional market where visitors can discover local seafood."],
                    ["Bergenhus Fortress", "One of the oldest and best-preserved fortifications in Norway."]
                ],
                no: [
                    ["Bryggen", "Det historiske havneområdet med fargerike trebygninger og en lang handelshistorie."],
                    ["Fløyen", "Et populært utsiktspunkt med utsikt over Bergen og området rundt."],
                    ["Fisketorget", "Et tradisjonelt marked hvor besøkende kan oppdage lokal sjømat."],
                    ["Bergenhus festning", "En av Norges eldste og best bevarte festninger."]
                ]
            },
            culture: {
                en: "Bergen has strong maritime traditions and a rich cultural identity. The city is known for its music scene, historic neighbourhoods and close connection to the surrounding mountains and sea.",
                no: "Bergen har sterke maritime tradisjoner og en rik kulturell identitet. Byen er kjent for musikklivet, historiske bydeler og den nære forbindelsen til fjellene og havet."
            },
            food: {
                en: "Seafood plays an important role in Bergen's food culture. Fish soup, fresh cod and other products from the North Sea are among the local specialities.",
                no: "Sjømat spiller en viktig rolle i Bergens matkultur. Fiskesuppe, fersk torsk og andre produkter fra Nordsjøen er blant de lokale spesialitetene."
            }
        },

        tromso: {
            name: "Tromsø",
            region: {
                en: "Northern Norway",
                no: "Nord-Norge"
            },
            subtitle: {
                en: "The Arctic City",
                no: "Den arktiske byen"
            },
            image: "../assets/images/Norway/Tromso.jpg",
            description: {
                en: "Tromsø is a lively city in northern Norway, located above the Arctic Circle. It is surrounded by dramatic mountains and fjords and is known for its Arctic atmosphere and northern lights.",
                no: "Tromsø er en livlig by i Nord-Norge, nord for polarsirkelen. Byen er omgitt av dramatiske fjell og fjorder og er kjent for sin arktiske atmosfære og nordlys."
            },
            attractions: {
                en: [
                    ["Arctic Cathedral", "An iconic modern church recognised for its striking triangular architecture."],
                    ["Fjellheisen Cable Car", "A cable car offering panoramic views over Tromsø and the surrounding landscape."],
                    ["Polaria", "An Arctic experience centre focused on the environment and wildlife of the polar regions."],
                    ["Polar Museum", "A museum presenting the history of Arctic exploration and life in the north."]
                ],
                no: [
                    ["Ishavskatedralen", "En ikonisk moderne kirke kjent for sin karakteristiske trekantede arkitektur."],
                    ["Fjellheisen", "En taubane med panoramautsikt over Tromsø og landskapet rundt."],
                    ["Polaria", "Et arktisk opplevelsessenter med fokus på miljøet og dyrelivet i polarområdene."],
                    ["Polarmuseet", "Et museum som presenterer historien om arktisk utforskning og livet i nord."]
                ]
            },
            culture: {
                en: "Tromsø has a strong northern identity and a lively cultural life. The city combines Arctic traditions, outdoor activities, festivals and a vibrant student community.",
                no: "Tromsø har en sterk nordnorsk identitet og et levende kulturliv. Byen kombinerer arktiske tradisjoner, friluftsliv, festivaler og et aktivt studentmiljø."
            },
            food: {
                en: "Local cuisine reflects the Arctic environment, with fish, seafood, reindeer and other northern ingredients playing an important role.",
                no: "Det lokale kjøkkenet gjenspeiler det arktiske miljøet, med fisk, sjømat, reinsdyr og andre nordlige råvarer som viktige ingredienser."
            }
        },

        stavanger: {
            name: "Stavanger",
            region: {
                en: "Western Norway",
                no: "Vestlandet"
            },
            subtitle: {
                en: "The Fjord City",
                no: "Fjordbyen"
            },
            image: "../assets/images/Norway/Stavanger.jpg",
            description: {
                en: "Stavanger is a coastal city in southwestern Norway. It combines a historic old town, a lively harbour and a strong connection to the North Sea and the country's energy industry.",
                no: "Stavanger er en kystby i Sørvest-Norge. Byen kombinerer en historisk gamleby, en livlig havn og en sterk tilknytning til Nordsjøen og landets energinæring."
            },
            attractions: {
                en: [
                    ["Gamle Stavanger", "A charming historic neighbourhood with traditional white wooden houses."],
                    ["Norwegian Petroleum Museum", "A museum exploring Norway's petroleum industry and offshore history."],
                    ["Swords in Rock", "A monumental sculpture commemorating an important event in Norwegian history."],
                    ["Lysefjord", "A spectacular fjord known for its dramatic landscape and nearby hiking destinations."]
                ],
                no: [
                    ["Gamle Stavanger", "Et sjarmerende historisk område med tradisjonelle hvite trehus."],
                    ["Norsk Oljemuseum", "Et museum som utforsker Norges petroleumsindustri og offshorehistorie."],
                    ["Sverd i fjell", "Et monument som minnes en viktig hendelse i norsk historie."],
                    ["Lysefjorden", "En spektakulær fjord kjent for sitt dramatiske landskap og nærliggende turmål."]
                ]
            },
            culture: {
                en: "Stavanger has a distinctive coastal identity and a diverse cultural scene. Its history is closely connected to fishing, shipping and the development of the energy industry.",
                no: "Stavanger har en tydelig kystidentitet og et mangfoldig kulturliv. Historien er nært knyttet til fiske, sjøfart og utviklingen av energinæringen."
            },
            food: {
                en: "The region is known for seafood and local agricultural products. Traditional fish dishes and modern Nordic cuisine are important parts of Stavanger's food culture.",
                no: "Regionen er kjent for sjømat og lokale landbruksprodukter. Tradisjonelle fiskeretter og moderne nordisk mat er viktige deler av Stavangers matkultur."
            }
        },

        trondheim: {
            name: "Trondheim",
            region: {
                en: "Central Norway",
                no: "Midt-Norge"
            },
            subtitle: {
                en: "The Historic City",
                no: "Den historiske byen"
            },
            image: "../assets/images/Norway/Trondheim.jpg",
            description: {
                en: "Trondheim is a historic city in central Norway, known for its medieval heritage, riverside architecture and strong university environment. It combines centuries of history with modern innovation.",
                no: "Trondheim er en historisk by i Midt-Norge, kjent for sin middelalderhistorie, arkitektur langs elven og sterke universitetsmiljø. Byen kombinerer århundrer med historie og moderne innovasjon."
            },
            attractions: {
                en: [
                    ["Nidaros Cathedral", "A major Gothic cathedral and one of the most important historic buildings in Norway."],
                    ["Old Town Bridge", "A historic bridge offering beautiful views of the Nidelva River."],
                    ["Bakklandet", "A picturesque neighbourhood with colourful wooden houses, cafés and narrow streets."],
                    ["Kristiansten Fortress", "A historic fortress overlooking the city."]
                ],
                no: [
                    ["Nidarosdomen", "En stor gotisk katedral og en av Norges viktigste historiske bygninger."],
                    ["Gamle Bybro", "En historisk bro med vakker utsikt over Nidelva."],
                    ["Bakklandet", "Et idyllisk område med fargerike trehus, kafeer og smale gater."],
                    ["Kristiansten festning", "En historisk festning med utsikt over byen."]
                ]
            },
            culture: {
                en: "Trondheim has a strong academic and technological identity, shaped by its university and research institutions. Music, history and student life are also central to the city's atmosphere.",
                no: "Trondheim har en sterk akademisk og teknologisk identitet, formet av universitetet og forskningsinstitusjonene. Musikk, historie og studentliv er også sentrale deler av byens atmosfære."
            },
            food: {
                en: "The region offers traditional Norwegian food and modern culinary experiences. Local seafood, seasonal ingredients and regional specialities are part of the city's food culture.",
                no: "Regionen byr på tradisjonell norsk mat og moderne matopplevelser. Lokal sjømat, sesongbaserte råvarer og regionale spesialiteter er en del av byens matkultur."
            }
        },

        alesund: {
            name: "Ålesund",
            region: {
                en: "Western Norway",
                no: "Vestlandet"
            },
            subtitle: {
                en: "The Art Nouveau City",
                no: "Jugendstilbyen"
            },
            image: "../assets/images/Norway/Alesund.jpg",
            description: {
                en: "Ålesund is a coastal city famous for its Art Nouveau architecture and spectacular location among islands, mountains and fjords. Its distinctive streets and waterfront create a unique atmosphere.",
                no: "Ålesund er en kystby kjent for sin jugendstilarkitektur og spektakulære beliggenhet blant øyer, fjell og fjorder. De karakteristiske gatene og havneområdet skaper en unik atmosfære."
            },
            attractions: {
                en: [
                    ["Aksla Viewpoint", "A famous viewpoint offering panoramic views over the city, islands and surrounding mountains."],
                    ["Art Nouveau Centre", "A museum exploring the city's distinctive architectural heritage."],
                    ["Ålesund Harbour", "A lively waterfront area with boats, cafés and colourful buildings."],
                    ["Atlantic Sea Park", "A large aquarium introducing visitors to marine life from the Norwegian coast."]
                ],
                no: [
                    ["Aksla utsiktspunkt", "Et kjent utsiktspunkt med panoramautsikt over byen, øyene og fjellene rundt."],
                    ["Jugendstilsenteret", "Et museum som utforsker byens karakteristiske arkitektoniske arv."],
                    ["Ålesund havn", "Et livlig havneområde med båter, kafeer og fargerike bygninger."],
                    ["Atlanterhavsparken", "Et stort akvarium som presenterer livet i havet langs norskekysten."]
                ]
            },
            culture: {
                en: "Ålesund's identity is strongly connected to the sea, fishing and architecture. Its Art Nouveau buildings give the city a distinctive appearance, while maritime traditions remain important.",
                no: "Ålesunds identitet er sterkt knyttet til havet, fisket og arkitekturen. Jugendstilbygningene gir byen et særpreget utseende, mens maritime tradisjoner fortsatt er viktige."
            },
            food: {
                en: "Fishing has shaped local food traditions for generations. Fresh seafood, cod and other products from the surrounding waters are important parts of the regional cuisine.",
                no: "Fisket har formet lokale mattradisjoner gjennom generasjoner. Fersk sjømat, torsk og andre produkter fra havet rundt er viktige deler av det regionale kjøkkenet."
            }
        },

        kristiansand: {
            name: "Kristiansand",
            region: {
                en: "Southern Norway",
                no: "Sørlandet"
            },
            subtitle: {
                en: "The Southern Coast",
                no: "Sørlandskysten"
            },
            image: "../assets/images/Norway/Kristiansand.jpg",
            description: {
                en: "Kristiansand is a coastal city in southern Norway, known for its beaches, harbour and relaxed summer atmosphere. Its historic centre and nearby islands make it an important destination in the Sørlandet region.",
                no: "Kristiansand er en kystby i Sør-Norge, kjent for strendene, havnen og den avslappede sommerstemningen. Det historiske sentrumet og øyene i nærheten gjør byen til et viktig reisemål på Sørlandet."
            },
            attractions: {
                en: [
                    ["Bystranda", "A popular city beach close to the centre."],
                    ["Posebyen", "A historic neighbourhood with traditional white wooden houses."],
                    ["Kristiansand Zoo and Amusement Park", "A popular attraction combining animals, themed areas and activities."],
                    ["Fiskebrygga", "A lively waterfront area with restaurants and traditional fishing boats."]
                ],
                no: [
                    ["Bystranda", "En populær bystrand nær sentrum."],
                    ["Posebyen", "Et historisk område med tradisjonelle hvite trehus."],
                    ["Kristiansand Dyrepark", "En populær attraksjon med dyr, temaparker og aktiviteter."],
                    ["Fiskebrygga", "Et livlig havneområde med restauranter og tradisjonelle fiskebåter."]
                ]
            },
            culture: {
                en: "Kristiansand is known for its relaxed coastal lifestyle, summer festivals and maritime traditions. Outdoor activities and life by the sea are important parts of the local identity.",
                no: "Kristiansand er kjent for en avslappet kystlivsstil, sommerfestivaler og maritime tradisjoner. Friluftsliv og livet ved havet er viktige deler av den lokale identiteten."
            },
            food: {
                en: "Local food traditions are influenced by the coast, with seafood and fresh fish playing an important role. Summer dining and outdoor cafés are also part of the city's atmosphere.",
                no: "Lokale mattradisjoner er påvirket av kysten, med sjømat og fersk fisk som viktige ingredienser. Sommerrestauranter og utekafeer er også en del av byens atmosfære."
            }
        },

        bodo: {
            name: "Bodø",
            region: {
                en: "Northern Norway",
                no: "Nord-Norge"
            },
            subtitle: {
                en: "The Northern Gateway",
                no: "Porten til nord"
            },
            image: "../assets/images/Norway/Bodo.jpg",
            description: {
                en: "Bodø is a coastal city in northern Norway, located just north of the Arctic Circle. It is known for its dramatic coastal landscapes, strong winds, maritime heritage and access to the natural beauty of the region.",
                no: "Bodø er en kystby i Nord-Norge, like nord for polarsirkelen. Byen er kjent for dramatiske kystlandskap, sterke vinder, maritim historie og nærhet til regionens vakre natur."
            },
            attractions: {
                en: [
                    ["Norwegian Aviation Museum", "A major museum exploring the history of aviation in Norway."],
                    ["Saltstraumen", "A famous tidal current known for its powerful natural movement."],
                    ["Bodø Cathedral", "A distinctive modern cathedral in the city centre."],
                    ["Kjerringøy", "A historic trading post surrounded by impressive coastal scenery."]
                ],
                no: [
                    ["Norsk Luftfartsmuseum", "Et stort museum som utforsker luftfartens historie i Norge."],
                    ["Saltstraumen", "En kjent tidevannsstrøm med kraftige naturlige bevegelser."],
                    ["Bodø domkirke", "En karakteristisk moderne domkirke i sentrum."],
                    ["Kjerringøy", "Et historisk handelssted omgitt av imponerende kystlandskap."]
                ]
            },
            culture: {
                en: "Bodø has a strong coastal identity, with fishing and maritime traditions playing an important role. The city also has an active cultural scene and a close relationship with the surrounding nature.",
                no: "Bodø har en sterk kystidentitet, der fiske og maritime tradisjoner spiller en viktig rolle. Byen har også et aktivt kulturliv og et nært forhold til naturen rundt."
            },
            food: {
                en: "Seafood is central to the local cuisine. Fish, shellfish and other products from the surrounding waters reflect the region's close connection to the sea.",
                no: "Sjømat står sentralt i det lokale kjøkkenet. Fisk, skalldyr og andre produkter fra havet gjenspeiler regionens nære tilknytning til sjøen."
            }
        },

        lillehammer: {
            name: "Lillehammer",
            region: {
                en: "Eastern Norway",
                no: "Østlandet"
            },
            subtitle: {
                en: "The Mountain Town",
                no: "Fjellbyen"
            },
            image: "../assets/images/Norway/Lillehammer.jpg",
            description: {
                en: "Lillehammer is a town in eastern Norway, beautifully located near Lake Mjøsa and surrounded by hills and mountains. It is internationally recognised for its winter sports heritage and Olympic history.",
                no: "Lillehammer er en by på Østlandet, vakkert beliggende ved Mjøsa og omgitt av åser og fjell. Byen er internasjonalt kjent for vintersport og sin olympiske historie."
            },
            attractions: {
                en: [
                    ["Maihaugen", "An open-air museum presenting Norwegian history, architecture and everyday life."],
                    ["Lillehammer Art Museum", "A museum featuring Norwegian and international art."],
                    ["Lysgårdsbakkene Ski Jumping Arena", "A famous sports venue from the 1994 Winter Olympics."],
                    ["Storgata", "The main shopping street, known for its traditional wooden buildings."]
                ],
                no: [
                    ["Maihaugen", "Et friluftsmuseum som presenterer norsk historie, arkitektur og hverdagsliv."],
                    ["Lillehammer Kunstmuseum", "Et museum med norsk og internasjonal kunst."],
                    ["Lysgårdsbakkene", "Et kjent idrettsanlegg fra vinter-OL i 1994."],
                    ["Storgata", "Den viktigste handlegaten, kjent for sine tradisjonelle trebygninger."]
                ]
            },
            culture: {
                en: "Lillehammer has a strong connection to winter sports, outdoor activities and Norwegian heritage. Museums, cultural events and sporting traditions contribute to the town's identity.",
                no: "Lillehammer har en sterk tilknytning til vintersport, friluftsliv og norsk kulturarv. Museer, kulturarrangementer og idrettstradisjoner bidrar til byens identitet."
            },
            food: {
                en: "The region is known for traditional Norwegian food, with local dairy products, meat, fish and ingredients from the surrounding countryside.",
                no: "Regionen er kjent for tradisjonell norsk mat, med lokale meieriprodukter, kjøtt, fisk og råvarer fra landskapet rundt."
            }
        },

        molde: {
            name: "Molde",
            region: {
                en: "Western Norway",
                no: "Vestlandet"
            },
            subtitle: {
                en: "The City of Roses",
                no: "Rosenes by"
            },
            image: "../assets/images/Norway/Molde.jpg",
            description: {
                en: "Molde is a coastal town in western Norway, famous for its panoramic views of the surrounding mountain peaks. Its gardens, waterfront and cultural traditions give it a distinctive character.",
                no: "Molde er en kystby på Vestlandet, kjent for panoramautsikten over de omkringliggende fjelltoppene. Hager, havneområde og kulturelle tradisjoner gir byen et særpreget preg."
            },
            attractions: {
                en: [
                    ["Varden Viewpoint", "A famous viewpoint with a panoramic view of the Molde panorama."],
                    ["Romsdal Museum", "An open-air museum presenting regional history and traditional buildings."],
                    ["Molde Cathedral", "A distinctive church located in the town centre."],
                    ["Molde International Jazz Festival", "One of Europe's well-known jazz festivals."]
                ],
                no: [
                    ["Varden utsiktspunkt", "Et kjent utsiktspunkt med panoramautsikt over Moldepanoramaet."],
                    ["Romsdalsmuseet", "Et friluftsmuseum som presenterer regional historie og tradisjonelle bygninger."],
                    ["Molde domkirke", "En karakteristisk kirke i sentrum av byen."],
                    ["Molde International Jazz Festival", "En av Europas kjente jazzfestivaler."]
                ]
            },
            culture: {
                en: "Molde is known for its music traditions, especially jazz, and its strong connection to the surrounding natural landscape. The town's identity combines cultural events with outdoor life.",
                no: "Molde er kjent for musikktradisjoner, særlig jazz, og sin sterke tilknytning til naturen rundt. Byens identitet kombinerer kulturarrangementer med friluftsliv."
            },
            food: {
                en: "Local cuisine reflects the traditions of the western Norwegian coast, with seafood, fish and regional ingredients forming an important part of everyday food culture.",
                no: "Det lokale kjøkkenet gjenspeiler tradisjonene på Vestlandskysten, med sjømat, fisk og regionale råvarer som en viktig del av matkulturen."
            }
        },

        fredrikstad: {
            name: "Fredrikstad",
            region: {
                en: "Eastern Norway",
                no: "Østlandet"
            },
            subtitle: {
                en: "The Fortress City",
                no: "Festningsbyen"
            },
            image: "../assets/images/Norway/Fredrikstad.jpg",
            description: {
                en: "Fredrikstad is a historic city in southeastern Norway, known for its well-preserved fortified old town and location along the Glomma River. Its history and waterfront create a distinctive atmosphere.",
                no: "Fredrikstad er en historisk by i Sørøst-Norge, kjent for sin godt bevarte befestede gamleby og beliggenhet langs Glomma. Historien og havneområdet skaper en særpreget atmosfære."
            },
            attractions: {
                en: [
                    ["Gamlebyen", "One of the best-preserved fortified old towns in Northern Europe."],
                    ["Kongsten Fortress", "A historic fortress built to defend the town."],
                    ["Isegran", "A historic island with maritime heritage and traditional buildings."],
                    ["The Glomma River", "An important river shaping the city's landscape and history."]
                ],
                no: [
                    ["Gamlebyen", "En av de best bevarte befestede gamlebyene i Nord-Europa."],
                    ["Kongsten festning", "En historisk festning bygget for å forsvare byen."],
                    ["Isegran", "En historisk øy med maritim kulturarv og tradisjonelle bygninger."],
                    ["Glomma", "En viktig elv som har formet byens landskap og historie."]
                ]
            },
            culture: {
                en: "Fredrikstad's identity is closely connected to its fortified history, river and maritime traditions. The old town hosts cultural activities, local shops and events throughout the year.",
                no: "Fredrikstads identitet er nært knyttet til festningshistorien, elven og maritime tradisjoner. Gamlebyen har kulturaktiviteter, lokale butikker og arrangementer gjennom hele året."
            },
            food: {
                en: "The local food scene combines traditional Norwegian dishes with modern restaurants and cafés. Seafood and regional ingredients are part of the area's culinary identity.",
                no: "Det lokale matmiljøet kombinerer tradisjonelle norske retter med moderne restauranter og kafeer. Sjømat og regionale råvarer er en del av områdets matkultur."
            }
        },

        drammen: {
            name: "Drammen",
            region: {
                en: "Eastern Norway",
                no: "Østlandet"
            },
            subtitle: {
                en: "The Riverside City",
                no: "Elvebyen"
            },
            image: "../assets/images/Norway/Drammen.jpg",
            description: {
                en: "Drammen is a city in eastern Norway, situated along the Drammenselva River. Once strongly associated with trade and industry, it has developed into a modern city with cultural spaces, parks and a lively waterfront.",
                no: "Drammen er en by på Østlandet, beliggende langs Drammenselva. Byen var tidligere sterkt knyttet til handel og industri, men har utviklet seg til en moderne by med kulturarenaer, parker og et livlig elveområde."
            },
            attractions: {
                en: [
                    ["Spiralen", "A unique road tunnel leading to a viewpoint with panoramic views of Drammen."],
                    ["Ypsilon Bridge", "A distinctive pedestrian bridge crossing the Drammenselva River."],
                    ["Drammen Museum", "A museum presenting local history, art and cultural heritage."],
                    ["Bragernes Square", "A central public square surrounded by shops, cafés and historic buildings."]
                ],
                no: [
                    ["Spiralen", "En spesiell veitunnel som fører til et utsiktspunkt med panoramautsikt over Drammen."],
                    ["Ypsilon", "En karakteristisk gangbro over Drammenselva."],
                    ["Drammens Museum", "Et museum som presenterer lokal historie, kunst og kulturarv."],
                    ["Bragernes torg", "Et sentralt torg omgitt av butikker, kafeer og historiske bygninger."]
                ]
            },
            culture: {
                en: "Drammen has a varied cultural life shaped by its industrial and river history. The city offers cultural venues, public spaces and outdoor activities along the river and nearby hills.",
                no: "Drammen har et variert kulturliv formet av industrihistorien og elven. Byen tilbyr kulturarenaer, offentlige møteplasser og friluftsaktiviteter langs elven og i åsene rundt."
            },
            food: {
                en: "Drammen's food scene includes traditional Norwegian cooking as well as modern restaurants and international influences. Local cafés and restaurants contribute to the city's lively atmosphere.",
                no: "Matscenen i Drammen omfatter tradisjonell norsk mat, moderne restauranter og internasjonale innslag. Lokale kafeer og restauranter bidrar til byens livlige atmosfære."
            }
        }

    };


    // ==========================================
    // GET CITY FROM URL
    // ==========================================

    const parameters = new URLSearchParams(window.location.search);
    const cityKey = parameters.get("place")?.toLowerCase();

    const city = cities[cityKey];

    const cityName = document.getElementById("cityName");
    const cityRegion = document.getElementById("cityRegion");
    const citySubtitle = document.getElementById("citySubtitle");
    const cityDescription = document.getElementById("cityDescription");
    const cityHeroImage = document.getElementById("cityHeroImage");

    const cityAttractions = document.getElementById("cityAttractions");
    const cityCulture = document.getElementById("cityCulture");
    const cityFood = document.getElementById("cityFood");


    // ==========================================
    // INVALID CITY
    // ==========================================

    if (!city) {

        document.title = "City Not Found | Norway Explore";

        cityName.textContent = "CITY NOT FOUND";

        cityRegion.textContent = "NORWAY";

        citySubtitle.textContent = "This city could not be found.";

        cityDescription.textContent =
            "The requested destination is not available. Return to the cities collection to explore Norway.";

        cityHeroImage.style.display = "none";

        cityAttractions.innerHTML = "";
        cityCulture.innerHTML = "";
        cityFood.innerHTML = "";

        return;
    }


    // ==========================================
    // LOAD CITY INFORMATION
    // ==========================================

    function loadCity(language) {

        cityName.textContent = city.name.toUpperCase();

        cityRegion.textContent = city.region[language];

        citySubtitle.textContent = city.subtitle[language];

        cityDescription.textContent = city.description[language];

        cityHeroImage.src = city.image;

        cityHeroImage.alt = language === "no"
            ? `Panoramabilde av ${city.name}`
            : `Panoramic view of ${city.name}`;

        document.title = `${city.name} | Norway Explore`;


        // TOP ATTRACTIONS

        cityAttractions.innerHTML = city.attractions[language]
            .map(attraction => `
                <h3>${attraction[0]}</h3>
                <p>${attraction[1]}</p>
            `)
            .join("");


        // CULTURE

        cityCulture.innerHTML = `
            <p>${city.culture[language]}</p>
        `;


        // FOOD

        cityFood.innerHTML = `
            <p>${city.food[language]}</p>
        `;


        // LANGUAGE BUTTONS

        document.querySelectorAll(".language-btn").forEach(button => {

            const active = button.dataset.lang === language;

            button.classList.toggle("active", active);

            button.setAttribute(
                "aria-pressed",
                active ? "true" : "false"
            );

        });

        document.documentElement.lang = language;

    }


    // ==========================================
    // LANGUAGE SYSTEM
    // ==========================================

    let currentLanguage = "en";

    const languageButtons = document.querySelectorAll(".language-btn");

    languageButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedLanguage = button.dataset.lang;

            if (
                selectedLanguage !== "en" &&
                selectedLanguage !== "no"
            ) {
                return;
            }

            currentLanguage = selectedLanguage;

            loadCity(currentLanguage);

            // Translate the fixed HTML elements.

            document.querySelectorAll("[data-en][data-no]").forEach(element => {

                element.textContent =
                    element.dataset[currentLanguage];

            });

        });

    });


    // ==========================================
    // INITIAL PAGE LOAD
    // ==========================================

    loadCity(currentLanguage);

});
