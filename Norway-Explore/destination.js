
/* ==========================================
   NORWAY EXPLORE
   BEYOND THE ORDINARY
========================================== */

const destinationData = {

    oslo: {
        image: "../assets/images/Norway/oslo-destination.jpg",
        name: { en: "Oslo", no: "Oslo" },
        subtitle: {
            en: "The Capital of Norway",
            no: "Norges hovedstad"
        },
        region: { en: "Eastern Norway", no: "Østlandet" },
        type: { en: "Culture & Modern Life", no: "Kultur og moderne liv" },
        season: { en: "May – September", no: "Mai – september" },
        description: {
            en: "Oslo is a city where Scandinavian design meets nature. Surrounded by forests and the Oslofjord, the Norwegian capital combines contemporary architecture, fascinating museums and a relaxed urban atmosphere.",
            no: "Oslo er en by der skandinavisk design møter naturen. Omgitt av skoger og Oslofjorden kombinerer den norske hovedstaden moderne arkitektur, spennende museer og en avslappet atmosfære."
        },
        attractions: [
            {
                name: { en: "Oslo Opera House", no: "Operahuset i Oslo" },
                description: {
                    en: "An architectural landmark on the waterfront, known for its striking white marble roof. Visitors can walk across its sloping surface and enjoy views of the harbour.",
                    no: "Et arkitektonisk landemerke ved vannkanten, kjent for sitt karakteristiske hvite marmortak. Besøkende kan gå opp på taket og nyte utsikten over havnen."
                }
            },
            {
                name: { en: "Vigeland Sculpture Park", no: "Vigelandsparken" },
                description: {
                    en: "A remarkable open-air sculpture park featuring hundreds of works by Gustav Vigeland. Its sculptures explore different stages of human life in a beautiful green setting.",
                    no: "En imponerende skulpturpark med hundrevis av verk av Gustav Vigeland. Skulpturene utforsker ulike stadier av menneskelivet i vakre, grønne omgivelser."
                }
            },
            {
                name: { en: "Akershus Fortress", no: "Akershus festning" },
                description: {
                    en: "A historic medieval fortress overlooking Oslo's harbour and surrounding waterfront. Its old buildings and peaceful grounds offer a glimpse into Norway's history.",
                    no: "En historisk middelalderfestning med utsikt over Oslo havn og vannkanten. De gamle bygningene og rolige omgivelsene gir et innblikk i Norges historie."
                }
            },
            {
                name: { en: "MUNCH Museum", no: "MUNCH-museet" },
                description: {
                    en: "A modern museum dedicated to the life and artistic legacy of Edvard Munch. Its exhibitions display a wide collection of paintings, drawings and other works.",
                    no: "Et moderne museum viet livet og den kunstneriske arven etter Edvard Munch. Utstillingene viser et stort utvalg av malerier, tegninger og andre verk."
                }
            },
            {
                name: { en: "Karl Johans Gate", no: "Karl Johans gate" },
                description: {
                    en: "The city's main avenue, connecting the central station with the Royal Palace. Along the street, visitors find shops, cafés and several important landmarks.",
                    no: "Byens hovedgate, som forbinder sentralstasjonen med Det kongelige slott. Langs gaten finner man butikker, kafeer og flere viktige landemerker."
                }
            },
            {
                name: { en: "Holmenkollen", no: "Holmenkollen" },
                description: {
                    en: "A famous ski-jumping landmark offering impressive views across Oslo. The area also features a ski museum dedicated to Norway's long winter sports tradition.",
                    no: "Et berømt skihoppanlegg med imponerende utsikt over Oslo. Området har også et skimuseum viet Norges lange tradisjon innen vintersport."
                }
            }
        ]
    },

    bergen: {
        image: "../assets/images/Norway/bergen-destination.jpg",
        name: { en: "Bergen", no: "Bergen" },
        subtitle: {
            en: "The Gateway to the Fjords",
            no: "Porten til fjordene"
        },
        region: { en: "Western Norway", no: "Vestlandet" },
        type: { en: "History & Nature", no: "Historie og natur" },
        season: { en: "May – September", no: "Mai – september" },
        description: {
            en: "Bergen is a historic coastal city surrounded by mountains and fjords. Its colourful wooden buildings, maritime heritage and lively cultural scene make it one of Norway's most distinctive destinations.",
            no: "Bergen er en historisk kystby omgitt av fjell og fjorder. Fargerike trehus, maritim historie og et levende kulturliv gjør byen til et av Norges mest særpregede reisemål."
        },
        attractions: [
            {
                name: { en: "Bryggen", no: "Bryggen" },
                description: {
                    en: "A UNESCO World Heritage site with colourful historic wooden buildings along the harbour. Its narrow passages and traditional architecture reflect Bergen's important trading history.",
                    no: "Et UNESCO-verdensarvsted med fargerike historiske trebygninger langs havnen. De smale passasjene og den tradisjonelle arkitekturen gjenspeiler Bergens viktige handelshistorie."
                }
            },
            {
                name: { en: "Mount Fløyen", no: "Fløyen" },
                description: {
                    en: "A popular mountain viewpoint offering panoramic views over Bergen and its surroundings. Visitors can reach the top by funicular or explore the nearby walking trails.",
                    no: "Et populært utsiktspunkt med panoramautsikt over Bergen og områdene rundt. Besøkende kan ta Fløibanen til toppen eller utforske turstiene i området."
                }
            },
            {
                name: { en: "Fish Market", no: "Fisketorget" },
                description: {
                    en: "A traditional waterfront market known for seafood and local specialities. It is a lively place to discover regional flavours and Bergen's maritime traditions.",
                    no: "Et tradisjonelt marked ved vannkanten, kjent for sjømat og lokale spesialiteter. Her kan man oppleve regionale smaker og Bergens maritime tradisjoner."
                }
            },
            {
                name: { en: "Bergenhus Fortress", no: "Bergenhus festning" },
                description: {
                    en: "One of Norway's oldest fortifications, with historic buildings and medieval origins. The fortress has played an important role in the city's history for centuries.",
                    no: "En av Norges eldste festninger, med historiske bygninger og middelaldersk opprinnelse. Festningen har spilt en viktig rolle i byens historie gjennom århundrene."
                }
            },
            {
                name: { en: "Mount Ulriken", no: "Ulriken" },
                description: {
                    en: "The highest of Bergen's seven mountains, known for its spectacular views. A cable car provides access to the summit, where visitors can enjoy the surrounding mountain landscape.",
                    no: "Det høyeste av Bergens syv fjell, kjent for sin spektakulære utsikt. En taubane fører opp til toppen, hvor besøkende kan oppleve det omkringliggende fjellandskapet."
                }
            },
            {
                name: { en: "KODE Art Museums", no: "KODE kunstmuseer" },
                description: {
                    en: "A collection of museums featuring Norwegian art, design and international works. Its exhibitions include paintings, decorative arts and important pieces of cultural history.",
                    no: "En samling museer med norsk kunst, design og internasjonale verk. Utstillingene omfatter malerier, kunsthåndverk og viktige deler av kulturhistorien."
                }
            }
        ]
    },

    tromso: {
        image: "../assets/images/Norway/tromso-destination.jpg",
        name: { en: "Tromsø", no: "Tromsø" },
        subtitle: {
            en: "The Arctic Capital",
            no: "Nordens arktiske hovedstad"
        },
        region: { en: "Northern Norway", no: "Nord-Norge" },
        type: { en: "Arctic Nature & Culture", no: "Arktisk natur og kultur" },
        season: { en: "September – March", no: "September – mars" },
        description: {
            en: "Located far above the Arctic Circle, Tromsø is a fascinating city of northern lights, polar history and dramatic landscapes. It offers a unique combination of urban life and extraordinary Arctic nature.",
            no: "Tromsø ligger langt nord for polarsirkelen og er en fascinerende by med nordlys, polarhistorie og dramatisk natur. Her møtes byliv og enestående arktiske landskap."
        },
        attractions: [
            {
                name: { en: "Arctic Cathedral", no: "Ishavskatedralen" },
                description: {
                    en: "An iconic modern church recognised for its distinctive triangular architecture. Its large glass mosaic and striking design make it one of Tromsø's best-known landmarks.",
                    no: "En ikonisk moderne kirke kjent for sin karakteristiske trekantede arkitektur. Den store glassmosaikken og det særpregede designet gjør den til et av Tromsøs mest kjente landemerker."
                }
            },
            {
                name: { en: "Fjellheisen", no: "Fjellheisen" },
                description: {
                    en: "A cable car leading to a mountain viewpoint above the city and surrounding islands. From the top, visitors can enjoy wide views of Tromsø and the Arctic landscape.",
                    no: "En taubane som fører til et utsiktspunkt over byen og øyene rundt. Fra toppen kan besøkende nyte vid utsikt over Tromsø og det arktiske landskapet."
                }
            },
            {
                name: { en: "Polaria", no: "Polaria" },
                description: {
                    en: "An Arctic experience centre dedicated to polar environments and marine life. Its exhibitions introduce visitors to the wildlife and natural conditions of the far north.",
                    no: "Et arktisk opplevelsessenter viet polare miljøer og livet i havet. Utstillingene gir besøkende et innblikk i dyrelivet og naturforholdene i nord."
                }
            },
            {
                name: { en: "Polar Museum", no: "Polarmuseet" },
                description: {
                    en: "A museum exploring Arctic expeditions, hunting traditions and polar exploration. Its collections tell stories about the people who travelled and worked in the Arctic.",
                    no: "Et museum om arktiske ekspedisjoner, fangsttradisjoner og polarutforskning. Samlingene forteller historier om menneskene som reiste og arbeidet i Arktis."
                }
            },
            {
                name: { en: "Prestvannet", no: "Prestvannet" },
                description: {
                    en: "A peaceful lake and nature area popular for walking and observing local wildlife. The surrounding paths offer a quiet escape close to the city centre.",
                    no: "En rolig innsjø og naturområde som er populært for turer og fugleliv. Stiene rundt vannet gir en fredelig naturopplevelse nær sentrum."
                }
            },
            {
                name: { en: "Tromsø Bridge", no: "Tromsøbrua" },
                description: {
                    en: "A landmark bridge connecting the island centre with the mainland. It offers memorable views of the surrounding mountains, waterfront and city skyline.",
                    no: "En landemerkebro som forbinder sentrum på øya med fastlandet. Herfra får man flott utsikt over fjellene, vannkanten og byens silhuett."
                }
            }
        ]
    },

    stavanger: {
        image: "../assets/images/Norway/stavanger-destination.jpg",
        name: { en: "Stavanger", no: "Stavanger" },
        subtitle: {
            en: "Where Coast Meets Adventure",
            no: "Der kyst møter eventyr"
        },
        region: { en: "Southwestern Norway", no: "Sørvestlandet" },
        type: { en: "Coastal Life & Adventure", no: "Kystliv og eventyr" },
        season: { en: "May – September", no: "Mai – september" },
        description: {
            en: "Stavanger combines a historic harbour, colourful streets and a strong coastal identity. It is also a gateway to some of Norway's most impressive natural attractions and outdoor experiences.",
            no: "Stavanger kombinerer en historisk havn, fargerike gater og en sterk kystidentitet. Byen er også et utgangspunkt for noen av Norges mest imponerende naturopplevelser."
        },
        attractions: [
            {
                name: { en: "Gamle Stavanger", no: "Gamle Stavanger" },
                description: {
                    en: "A charming historic district with preserved white wooden houses and cobbled streets. Its quiet lanes offer a glimpse into the city's traditional coastal architecture.",
                    no: "Et sjarmerende historisk område med bevarte hvite trehus og brosteinsgater. De rolige gatene gir et innblikk i byens tradisjonelle kystarkitektur."
                }
            },
            {
                name: { en: "Sverd i fjell", no: "Sverd i fjell" },
                description: {
                    en: "Three monumental swords standing in the rock beside Hafrsfjord. The monument commemorates an important event in Norwegian history and has become a local symbol.",
                    no: "Tre monumentale sverd som står i fjellet ved Hafrsfjord. Monumentet markerer en viktig hendelse i norsk historie og har blitt et lokalt symbol."
                }
            },
            {
                name: { en: "Norwegian Petroleum Museum", no: "Norsk Oljemuseum" },
                description: {
                    en: "An interactive museum exploring Norway's petroleum industry and offshore history. Its exhibitions explain how the industry has influenced the country's development.",
                    no: "Et interaktivt museum om Norges oljeindustri og offshorehistorie. Utstillingene viser hvordan industrien har påvirket landets utvikling."
                }
            },
            {
                name: { en: "Øvre Holmegate", no: "Øvre Holmegate" },
                description: {
                    en: "A lively street famous for its colourful buildings, cafés and independent shops. Its distinctive atmosphere makes it one of the most recognisable streets in Stavanger.",
                    no: "En livlig gate kjent for fargerike bygninger, kafeer og selvstendige butikker. Den særegne atmosfæren gjør gaten til en av Stavangers mest gjenkjennelige."
                }
            },
            {
                name: { en: "Stavanger Cathedral", no: "Stavanger domkirke" },
                description: {
                    en: "A medieval cathedral and one of the oldest stone churches in Norway. Its architecture and central location make it an important part of the city's heritage.",
                    no: "En middelalderkatedral og en av Norges eldste steinkirker. Arkitekturen og den sentrale beliggenheten gjør den til en viktig del av byens kulturarv."
                }
            },
            {
                name: { en: "Lysefjord", no: "Lysefjorden" },
                description: {
                    en: "A spectacular fjord surrounded by steep mountains and dramatic natural scenery. It is known for its impressive viewpoints and memorable experiences on the water.",
                    no: "En spektakulær fjord omgitt av bratte fjell og dramatisk natur. Området er kjent for imponerende utsiktspunkter og flotte opplevelser på vannet."
                }
            }
        ]
    },

    trondheim: {
        image: "../assets/images/Norway/trondheim-destination.jpg",
        name: { en: "Trondheim", no: "Trondheim" },
        subtitle: {
            en: "The Historic Heart of Norway",
            no: "Norges historiske hjerte"
        },
        region: { en: "Central Norway", no: "Trøndelag" },
        type: { en: "History & Student Culture", no: "Historie og studentkultur" },
        season: { en: "May – September", no: "Mai – september" },
        description: {
            en: "Trondheim is a historic city with a youthful atmosphere, shaped by its university, riverfront and remarkable medieval heritage. It is one of Norway's most important cultural destinations.",
            no: "Trondheim er en historisk by med en ungdommelig atmosfære, preget av universitetet, elvebredden og en bemerkelsesverdig middelalderarv. Byen er et viktig kulturelt reisemål."
        },
        attractions: [
            {
                name: { en: "Nidaros Cathedral", no: "Nidarosdomen" },
                description: {
                    en: "A magnificent Gothic cathedral and one of Scandinavia's most important religious landmarks. Its detailed stonework and impressive interior reflect centuries of history.",
                    no: "En praktfull gotisk katedral og et av Skandinavias viktigste religiøse landemerker. Detaljert steinarbeid og et imponerende interiør gjenspeiler århundrer med historie."
                }
            },
            {
                name: { en: "Bakklandet", no: "Bakklandet" },
                description: {
                    en: "A picturesque neighbourhood filled with colourful wooden houses and cafés. Its historic streets and riverside setting create a distinctive atmosphere.",
                    no: "Et idyllisk område med fargerike trehus og kafeer. De historiske gatene og beliggenheten ved elven skaper en særegen atmosfære."
                }
            },
            {
                name: { en: "Old Town Bridge", no: "Gamle Bybro" },
                description: {
                    en: "A historic bridge offering beautiful views of the Nidelva river and old warehouses. It is one of the city's most recognisable spots for enjoying the waterfront.",
                    no: "En historisk bro med vakker utsikt over Nidelva og de gamle bryggene. Den er et av byens mest kjente steder for å oppleve elvebredden."
                }
            },
            {
                name: { en: "Kristiansten Fortress", no: "Kristiansten festning" },
                description: {
                    en: "A hilltop fortress overlooking the city, with impressive views and historic surroundings. Its grounds provide a peaceful place to explore Trondheim's past.",
                    no: "En festning på en høyde med imponerende utsikt over byen og historiske omgivelser. Området gir en rolig mulighet til å utforske Trondheims historie."
                }
            },
            {
                name: { en: "Rockheim", no: "Rockheim" },
                description: {
                    en: "Norway's national museum of popular music, exploring the country's musical history. Interactive exhibitions introduce visitors to different artists and musical eras.",
                    no: "Norges nasjonale museum for populærmusikk, med fokus på norsk musikkhistorie. Interaktive utstillinger presenterer ulike artister og musikalske perioder."
                }
            },
            {
                name: { en: "Munkholmen", no: "Munkholmen" },
                description: {
                    en: "A small island in the Trondheim Fjord with a fascinating history and coastal views. It has served several purposes throughout history and is now a popular excursion destination.",
                    no: "En liten øy i Trondheimsfjorden med spennende historie og utsikt over kysten. Øya har hatt flere funksjoner gjennom historien og er i dag et populært utfluktsmål."
                }
            }
        ]
    },

    alesund: {
        image: "../assets/images/Norway/alesund-destination.jpg",
        name: { en: "Ålesund", no: "Ålesund" },
        subtitle: {
            en: "The Art Nouveau City",
            no: "Jugendstilbyen"
        },
        region: { en: "Western Norway", no: "Vestlandet" },
        type: { en: "Architecture & Coastal Scenery", no: "Arkitektur og kystlandskap" },
        season: { en: "May – September", no: "Mai – september" },
        description: {
            en: "Ålesund is famous for its elegant Art Nouveau architecture and spectacular position across several islands. The city offers a distinctive blend of architecture, maritime heritage and dramatic coastal scenery.",
            no: "Ålesund er kjent for sin elegante jugendstilarkitektur og sin spektakulære beliggenhet på flere øyer. Byen kombinerer arkitektur, maritim historie og dramatisk kystnatur."
        },
        attractions: [
            {
                name: { en: "Aksla Viewpoint", no: "Aksla utsiktspunkt" },
                description: {
                    en: "A famous viewpoint overlooking the city, surrounding islands and Sunnmøre Alps. Its elevated position provides one of the best panoramic views of Ålesund.",
                    no: "Et berømt utsiktspunkt med utsikt over byen, øyene og Sunnmørsalpene. Den høye beliggenheten gir en av de beste panoramautsiktene over Ålesund."
                }
            },
            {
                name: { en: "Art Nouveau Centre", no: "Jugendstilsenteret" },
                description: {
                    en: "A museum exploring the architecture and history of Ålesund's Art Nouveau style. It explains how the city developed its distinctive appearance after the great fire.",
                    no: "Et museum som utforsker arkitekturen og historien bak Ålesunds jugendstil. Det viser hvordan byen fikk sitt særegne utseende etter den store bybrannen."
                }
            },
            {
                name: { en: "Atlanterhavsparken", no: "Atlanterhavsparken" },
                description: {
                    en: "One of Northern Europe's largest saltwater aquariums, dedicated to marine life. Its exhibits introduce visitors to species and ecosystems from the Norwegian coast.",
                    no: "Et av Nord-Europas største saltvannsakvarier, viet livet i havet. Utstillingene presenterer arter og økosystemer fra norskekysten."
                }
            },
            {
                name: { en: "Brosundet", no: "Brosundet" },
                description: {
                    en: "A picturesque canal surrounded by historic buildings and waterfront restaurants. It is a central part of Ålesund's maritime atmosphere and architectural character.",
                    no: "En idyllisk kanal omgitt av historiske bygninger og restauranter ved vannet. Den er en viktig del av Ålesunds maritime atmosfære og arkitektoniske særpreg."
                }
            },
            {
                name: { en: "Ålesund Church", no: "Ålesund kirke" },
                description: {
                    en: "A distinctive stone church with beautiful architecture and detailed interior decoration. It stands as an important religious and architectural landmark in the city.",
                    no: "En særpreget steinkirke med vakker arkitektur og detaljert interiør. Den er et viktig religiøst og arkitektonisk landemerke i byen."
                }
            },
            {
                name: { en: "Sunnmøre Museum", no: "Sunnmøre Museum" },
                description: {
                    en: "An open-air museum presenting traditional buildings and maritime history. Its collections offer insight into how people lived and worked along the coast.",
                    no: "Et friluftsmuseum som viser tradisjonelle bygninger og maritim historie. Samlingene gir et innblikk i hvordan mennesker levde og arbeidet langs kysten."
                }
            }
        ]
    },

    kristiansand: {
        image: "../assets/images/Norway/kristiansand-destination.jpg",
        name: { en: "Kristiansand", no: "Kristiansand" },
        subtitle: {
            en: "The Southern Summer City",
            no: "Sørlandets sommerby"
        },
        region: { en: "Southern Norway", no: "Sørlandet" },
        type: { en: "Coastal Life & Relaxation", no: "Kystliv og avslapning" },
        season: { en: "June – August", no: "Juni – august" },
        description: {
            en: "Kristiansand is a lively coastal city known for its beaches, marina and relaxed summer atmosphere. Its historic streets and nearby islands make it an inviting destination in southern Norway.",
            no: "Kristiansand er en livlig kystby kjent for strender, marina og en avslappet sommerstemning. Historiske gater og nærliggende øyer gjør byen til et attraktivt reisemål på Sørlandet."
        },
        attractions: [
            {
                name: { en: "Posebyen", no: "Posebyen" },
                description: {
                    en: "A historic quarter with charming white wooden houses and traditional streets. Its preserved architecture offers a glimpse into Kristiansand's earlier city life.",
                    no: "Et historisk område med sjarmerende hvite trehus og tradisjonelle gater. Den bevarte arkitekturen gir et innblikk i Kristiansands eldre byliv."
                }
            },
            {
                name: { en: "Bystranda", no: "Bystranda" },
                description: {
                    en: "A popular city beach offering swimming and views across the harbour. It is a favourite place to relax and enjoy the coastal atmosphere during summer.",
                    no: "En populær bystrand med bademuligheter og utsikt over havnen. Det er et yndet sted for avslapning og kyststemning om sommeren."
                }
            },
            {
                name: { en: "Kristiansand Cathedral", no: "Kristiansand domkirke" },
                description: {
                    en: "A central landmark with distinctive architecture and a prominent position in the city. The cathedral is an important part of the town's historic centre.",
                    no: "Et sentralt landemerke med særpreget arkitektur og en fremtredende plass i byen. Domkirken er en viktig del av byens historiske sentrum."
                }
            },
            {
                name: { en: "Fiskebrygga", no: "Fiskebrygga" },
                description: {
                    en: "A lively waterfront area known for seafood restaurants and colourful surroundings. Its canals and outdoor dining spaces make it a popular meeting place.",
                    no: "Et livlig område ved vannet, kjent for sjømatrestauranter og fargerike omgivelser. Kanalene og uteserveringene gjør stedet til et populært møtested."
                }
            },
            {
                name: { en: "Odderøya", no: "Odderøya" },
                description: {
                    en: "An island close to the city centre, with walking paths and coastal viewpoints. It combines natural scenery with traces of the area's military and cultural history.",
                    no: "En øy nær sentrum med turstier og utsiktspunkter langs kysten. Her møtes naturopplevelser og spor etter områdets militære og kulturelle historie."
                }
            },
            {
                name: { en: "Ravnedalen", no: "Ravnedalen" },
                description: {
                    en: "A peaceful park surrounded by steep cliffs, gardens and walking paths. Its green spaces and scenic setting make it a relaxing place to visit.",
                    no: "En fredelig park omgitt av bratte klipper, hager og turstier. De grønne områdene og vakre omgivelsene gjør parken til et avslappende besøksmål."
                }
            }
        ]
    },

    bodo: {
        image: "../assets/images/Norway/bodo-destination.jpg",
        name: { en: "Bodø", no: "Bodø" },
        subtitle: {
            en: "The Gateway to the Arctic Coast",
            no: "Porten til den arktiske kysten"
        },
        region: { en: "Northern Norway", no: "Nord-Norge" },
        type: { en: "Arctic Landscapes & Culture", no: "Arktiske landskap og kultur" },
        season: { en: "June – August", no: "Juni – august" },
        description: {
            en: "Bodø is a modern coastal city surrounded by dramatic mountains, open sea and Arctic landscapes. Its location makes it an ideal starting point for exploring the natural wonders of northern Norway.",
            no: "Bodø er en moderne kystby omgitt av dramatiske fjell, åpent hav og arktiske landskap. Beliggenheten gjør byen til et godt utgangspunkt for å utforske Nord-Norges natur."
        },
        attractions: [
            {
                name: { en: "Saltstraumen", no: "Saltstraumen" },
                description: {
                    en: "One of the world's strongest tidal currents, creating powerful natural whirlpools. The area is famous for its dramatic water movements and impressive coastal scenery.",
                    no: "En av verdens sterkeste tidevannsstrømmer, kjent for kraftige malstrømmer. Området er berømt for de dramatiske vannbevegelsene og det imponerende kystlandskapet."
                }
            },
            {
                name: { en: "Norwegian Aviation Museum", no: "Norsk Luftfartsmuseum" },
                description: {
                    en: "A major museum exploring the history of aviation in Norway. Its collections include aircraft, historical objects and exhibitions about the development of flight.",
                    no: "Et stort museum som utforsker luftfartens historie i Norge. Samlingene omfatter fly, historiske gjenstander og utstillinger om utviklingen av luftfarten."
                }
            },
            {
                name: { en: "Bodø Cathedral", no: "Bodø domkirke" },
                description: {
                    en: "A modern cathedral known for its distinctive architecture and stained glass. It is an important landmark in the centre of Bodø.",
                    no: "En moderne domkirke kjent for sin særpregede arkitektur og glasskunst. Den er et viktig landemerke i sentrum av Bodø."
                }
            },
            {
                name: { en: "Mount Rønvikfjellet", no: "Rønvikfjellet" },
                description: {
                    en: "A popular viewpoint with wide views across Bodø and the surrounding coastline. The elevated location offers a great perspective of the city and nearby islands.",
                    no: "Et populært utsiktspunkt med vid utsikt over Bodø og kystlandskapet rundt. Den høye beliggenheten gir et flott perspektiv over byen og nærliggende øyer."
                }
            },
            {
                name: { en: "Bodø Harbour", no: "Bodø havn" },
                description: {
                    en: "A central waterfront area reflecting the city's maritime character. It is an important part of local life, with views of the sea and surrounding mountains.",
                    no: "Et sentralt havneområde som gjenspeiler byens maritime særpreg. Det er en viktig del av lokallivet, med utsikt over havet og fjellene rundt."
                }
            },
            {
                name: { en: "Kjerringøy", no: "Kjerringøy" },
                description: {
                    en: "A historic coastal trading post surrounded by beautiful northern landscapes. Its old buildings and peaceful setting reveal an important part of the region's past.",
                    no: "Et historisk handelssted ved kysten, omgitt av vakre nordnorske landskap. De gamle bygningene og rolige omgivelsene viser en viktig del av regionens historie."
                }
            }
        ]
    },

    lillehammer: {
        image: "../assets/images/Norway/lillehammer-destination.jpg",
        name: { en: "Lillehammer", no: "Lillehammer" },
        subtitle: {
            en: "The Olympic Mountain Town",
            no: "Den olympiske fjellbyen"
        },
        region: { en: "Eastern Norway", no: "Østlandet" },
        type: { en: "Outdoor Life & Heritage", no: "Friluftsliv og kulturarv" },
        season: { en: "December – March", no: "Desember – mars" },
        description: {
            en: "Lillehammer is a charming town surrounded by forests and mountains, internationally known for its Winter Olympics heritage. It combines traditional Norwegian architecture, cultural attractions and outdoor activities.",
            no: "Lillehammer er en sjarmerende by omgitt av skoger og fjell, internasjonalt kjent for sin olympiske vinterhistorie. Her møtes tradisjonell norsk arkitektur, kulturattraksjoner og friluftsliv."
        },
        attractions: [
            {
                name: { en: "Maihaugen", no: "Maihaugen" },
                description: {
                    en: "One of Norway's largest open-air museums, showing historic buildings and everyday life. Its collections provide an insight into how people lived in different periods.",
                    no: "Et av Norges største friluftsmuseer, med historiske bygninger og hverdagsliv. Samlingene gir et innblikk i hvordan mennesker levde i ulike tidsperioder."
                }
            },
            {
                name: { en: "Lysgårdsbakkene", no: "Lysgårdsbakkene" },
                description: {
                    en: "The famous ski jumping arenas built for the 1994 Winter Olympic Games. They remain an important symbol of Lillehammer's sporting history.",
                    no: "De berømte hoppbakkene som ble bygget til vinter-OL i 1994. De er fortsatt et viktig symbol på Lillehammers idrettshistorie."
                }
            },
            {
                name: { en: "Lillehammer Art Museum", no: "Lillehammer Kunstmuseum" },
                description: {
                    en: "An art museum featuring Norwegian works from different historical periods. Its exhibitions present a varied collection of paintings and visual art.",
                    no: "Et kunstmuseum med norske verk fra ulike historiske perioder. Utstillingene presenterer en variert samling av malerier og billedkunst."
                }
            },
            {
                name: { en: "Storgata", no: "Storgata" },
                description: {
                    en: "The town's main pedestrian street, known for wooden buildings and local shops. It is a pleasant place to explore Lillehammer's town centre and everyday atmosphere.",
                    no: "Byens hovedgågate, kjent for trehus og lokale butikker. Her kan man utforske Lillehammers sentrum og oppleve den lokale atmosfæren."
                }
            },
            {
                name: { en: "Norwegian Olympic Museum", no: "Norges Olympiske Museum" },
                description: {
                    en: "A museum presenting the history of the Olympic Games and Norwegian sporting achievements. Its exhibitions explore memorable moments from international sporting events.",
                    no: "Et museum som presenterer de olympiske lekenes historie og norske idrettsprestasjoner. Utstillingene utforsker minneverdige øyeblikk fra internasjonale idrettsarrangementer."
                }
            },
            {
                name: { en: "Lake Mjøsa", no: "Mjøsa" },
                description: {
                    en: "Norway's largest lake, offering scenic waterfront views and outdoor experiences. Its surrounding landscape provides a peaceful setting throughout the year.",
                    no: "Norges største innsjø, med vakker utsikt langs vannet og muligheter for friluftsliv. Landskapet rundt gir rolige naturopplevelser gjennom hele året."
                }
            }
        ]
    },

    molde: {
        image: "../assets/images/Norway/molde-destination.jpg",
        name: { en: "Molde", no: "Molde" },
        subtitle: {
            en: "The City of Roses",
            no: "Rosenes by"
        },
        region: { en: "Western Norway", no: "Vestlandet" },
        type: { en: "Mountain Views & Coastal Culture", no: "Fjellutsikt og kystkultur" },
        season: { en: "June – August", no: "Juni – august" },
        description: {
            en: "Molde is a beautiful coastal town known for its panoramic mountain views and summer atmosphere. Its gardens, fjord setting and cultural traditions give it a distinctive character.",
            no: "Molde er en vakker kystby kjent for panoramautsikt mot fjellene og en livlig sommerstemning. Hager, fjordlandskap og kulturtradisjoner gir byen et særpreget uttrykk."
        },
        attractions: [
            {
                name: { en: "Varden Viewpoint", no: "Varden utsiktspunkt" },
                description: {
                    en: "A panoramic viewpoint overlooking Molde, the fjord and the famous mountain panorama. It is one of the best places to appreciate the town's dramatic natural setting.",
                    no: "Et utsiktspunkt med panoramautsikt over Molde, fjorden og den berømte fjellrekken. Det er et av de beste stedene for å oppleve byens dramatiske natur."
                }
            },
            {
                name: { en: "Romsdal Museum", no: "Romsdalsmuseet" },
                description: {
                    en: "An open-air museum presenting traditional buildings and regional history. Its historic surroundings offer insight into everyday life in the Romsdal region.",
                    no: "Et friluftsmuseum som viser tradisjonelle bygninger og regional historie. De historiske omgivelsene gir et innblikk i hverdagslivet i Romsdal."
                }
            },
            {
                name: { en: "Molde Cathedral", no: "Molde domkirke" },
                description: {
                    en: "A distinctive church in the town centre, known for its architecture and rose garden. Its tall tower makes it a recognisable part of Molde's cityscape.",
                    no: "En særpreget kirke i sentrum, kjent for arkitekturen og rosehagen. Det høye tårnet gjør den til en gjenkjennelig del av Moldes bybilde."
                }
            },
            {
                name: { en: "Molde Harbour", no: "Molde havn" },
                description: {
                    en: "A waterfront area with views of the fjord, marina and surrounding mountains. It reflects the town's close connection to the sea and coastal life.",
                    no: "Et havneområde med utsikt over fjorden, marinaen og fjellene rundt. Det gjenspeiler byens nære tilknytning til havet og kystlivet."
                }
            },
            {
                name: { en: "Atlantic Road", no: "Atlanterhavsvegen" },
                description: {
                    en: "A spectacular coastal road famous for its bridges and ocean scenery. The route connects small islands and offers memorable views of the Norwegian coastline.",
                    no: "En spektakulær kystvei kjent for broene og utsikten over havet. Ruten forbinder små øyer og byr på minneverdige utsikter over norskekysten."
                }
            },
            {
                name: { en: "Molde International Jazz Festival", no: "Moldejazz" },
                description: {
                    en: "One of Europe's oldest jazz festivals, bringing music and culture to the city. Every summer, performances and events create a lively atmosphere throughout Molde.",
                    no: "En av Europas eldste jazzfestivaler, som bringer musikk og kultur til byen. Hver sommer skaper konserter og arrangementer en livlig atmosfære i Molde."
                }
            }
        ]
    },

    fredrikstad: {
        image: "../assets/images/Norway/fredrikstad-destination.jpg",
        name: { en: "Fredrikstad", no: "Fredrikstad" },
        subtitle: {
            en: "A Journey Through Norwegian History",
            no: "En reise gjennom norsk historie"
        },
        region: { en: "Eastern Norway", no: "Østlandet" },
        type: { en: "History & Riverside Life", no: "Historie og elveliv" },
        season: { en: "May – September", no: "Mai – september" },
        description: {
            en: "Fredrikstad is a historic city shaped by its river, maritime traditions and one of Scandinavia's best-preserved fortified old towns. Its combination of heritage and modern city life makes it a distinctive destination.",
            no: "Fredrikstad er en historisk by formet av elven, maritime tradisjoner og en av Skandinavias best bevarte festningsbyer. Her møtes kulturarv og moderne byliv."
        },
        attractions: [
            {
                name: { en: "Gamlebyen", no: "Gamlebyen" },
                description: {
                    en: "A remarkably preserved fortified old town with cobbled streets and historic buildings. Its charming squares and old architecture make it one of Norway's most distinctive historic areas.",
                    no: "En bemerkelsesverdig godt bevart festningsby med brosteinsgater og historiske bygninger. De sjarmerende plassene og den gamle arkitekturen gjør området til et av Norges mest særpregede historiske steder."
                }
            },
            {
                name: { en: "Kongsten Fortress", no: "Kongsten fort" },
                description: {
                    en: "A historic fortress built to protect the city, with views over the surrounding area. Its defensive structures offer insight into Fredrikstad's military past.",
                    no: "En historisk festning bygget for å beskytte byen, med utsikt over området rundt. Forsvarsverkene gir et innblikk i Fredrikstads militære historie."
                }
            },
            {
                name: { en: "Isegran", no: "Isegran" },
                description: {
                    en: "A historic island with maritime heritage, traditional boats and waterfront scenery. It is closely connected to the region's long history of shipbuilding and sailing.",
                    no: "En historisk øy med maritim kulturarv, tradisjonelle båter og utsikt over vannet. Øya er nært knyttet til regionens lange historie med skipsbygging og seiling."
                }
            },
            {
                name: { en: "Fredrikstad Cathedral", no: "Fredrikstad domkirke" },
                description: {
                    en: "A prominent neo-Gothic church located in the centre of the modern city. Its architecture and central position make it an important local landmark.",
                    no: "En markant nygotisk kirke som ligger i sentrum av den moderne byen. Arkitekturen og den sentrale plasseringen gjør den til et viktig lokalt landemerke."
                }
            },
            {
                name: { en: "The Old Town Ferry", no: "Gamlebyfergen" },
                description: {
                    en: "A convenient ferry crossing connecting the historic town with the city centre. The short journey also offers a different perspective of Fredrikstad from the river.",
                    no: "En praktisk fergeforbindelse mellom den historiske bydelen og sentrum. Den korte turen gir også et annet perspektiv på Fredrikstad fra elven."
                }
            },
            {
                name: { en: "Hankø Island", no: "Hankø" },
                description: {
                    en: "A peaceful island destination known for its coastal scenery and recreational atmosphere. Its natural surroundings make it a popular place for relaxing and outdoor activities.",
                    no: "En fredelig øy kjent for kystlandskap og gode muligheter for rekreasjon. De naturlige omgivelsene gjør stedet populært for avslapning og friluftsaktiviteter."
                }
            }
        ]
    },

    drammen: {
        image: "../assets/images/Norway/drammen-destination.jpg",
        name: { en: "Drammen", no: "Drammen" },
        subtitle: {
            en: "A City Reimagined by the River",
            no: "En by formet på nytt av elven"
        },
        region: { en: "Eastern Norway", no: "Østlandet" },
        type: { en: "Urban Life & Nature", no: "Byliv og natur" },
        season: { en: "May – September", no: "Mai – september" },
        description: {
            en: "Drammen is a modern city built around its river, combining renovated waterfront spaces, cultural venues and nearby nature. Its transformation has created an attractive urban destination close to Oslo.",
            no: "Drammen er en moderne by bygget rundt elven, med oppgraderte områder langs vannet, kulturtilbud og natur i nærheten. Byens utvikling har gjort den til et attraktivt reisemål nær Oslo."
        },
        attractions: [
            {
                name: { en: "Ypsilon Bridge", no: "Ypsilonbrua" },
                description: {
                    en: "An iconic pedestrian bridge crossing the Drammenselva with a distinctive design. Its shape and position have made it one of the city's most recognisable modern landmarks.",
                    no: "En ikonisk gangbro over Drammenselva med et karakteristisk design. Formen og plasseringen har gjort den til et av byens mest gjenkjennelige moderne landemerker."
                }
            },
            {
                name: { en: "Spiralen", no: "Spiralen" },
                description: {
                    en: "A remarkable spiral tunnel leading to a viewpoint above the city. At the top, visitors can enjoy wide views of Drammen and the surrounding landscape.",
                    no: "En spesiell spiraltunnel som fører opp til et utsiktspunkt over byen. På toppen kan besøkende nyte vid utsikt over Drammen og landskapet rundt."
                }
            },
            {
                name: { en: "Drammen Museum", no: "Drammens Museum" },
                description: {
                    en: "A museum featuring art, cultural history and historic buildings. Its collections explore the development of the region and its cultural traditions.",
                    no: "Et museum med kunst, kulturhistorie og historiske bygninger. Samlingene utforsker utviklingen i regionen og dens kulturtradisjoner."
                }
            },
            {
                name: { en: "Bragernes Square", no: "Bragernes torg" },
                description: {
                    en: "A central public square surrounded by shops, cafés and important city landmarks. It is a lively meeting place and an important part of everyday life in Drammen.",
                    no: "Et sentralt torg omgitt av butikker, kafeer og viktige bylandemerker. Det er et livlig møtested og en viktig del av hverdagslivet i Drammen."
                }
            },
            {
                name: { en: "Drammen River", no: "Drammenselva" },
                description: {
                    en: "The river that defines the city, with attractive walking paths along its banks. Its waterfront areas provide space to relax and enjoy the city's natural surroundings.",
                    no: "Elven som preger byen, med flotte turstier langs breddene. Områdene ved vannet gir mulighet til å slappe av og nyte byens naturlige omgivelser."
                }
            },
            {
                name: { en: "Bragernes Church", no: "Bragernes kirke" },
                description: {
                    en: "A striking neo-Gothic church overlooking the central square. Its tall tower and detailed architecture make it an important feature of the city centre.",
                    no: "En markant nygotisk kirke med utsikt over det sentrale torget. Det høye tårnet og den detaljerte arkitekturen gjør den til et viktig innslag i sentrum."
                }
            }
        ]
    }

};


/* ==========================================
   INTERFACE TRANSLATIONS
========================================== */

const destinationInterface = {

    en: {
        home: "Home",
        cities: "Cities",
        explore: "Explore",
        scroll: "SCROLL TO DISCOVER",
        introduction: "INTRODUCTION",
        discover: "DISCOVER",
        discoverCity: "Discover the city",
        region: "REGION",
        experience: "EXPERIENCE",
        bestTime: "BEST TIME TO VISIT",
        cityHighlights: "CITY HIGHLIGHTS",
        places: "PLACES",
        placesToDiscover: "Places to discover",
        highlightsDescription: "Discover the places that make this city unique.",
        footer: "BEYOND THE ORDINARY"
    },

    no: {
        home: "Hjem",
        cities: "Byer",
        explore: "Utforsk",
        scroll: "RULL FOR Å OPPDAGE",
        introduction: "INTRODUKSJON",
        discover: "OPPDAG",
        discoverCity: "Oppdag byen",
        region: "REGION",
        experience: "OPPLEVELSE",
        bestTime: "BESTE REISETID",
        cityHighlights: "BYENS HØYDEPUNKTER",
        places: "STEDER",
        placesToDiscover: "Steder å oppdage",
        highlightsDescription: "Oppdag stedene som gjør denne byen unik.",
        footer: "UTENOM DET VANLIGE"
    }

};


/* ==========================================
   LANGUAGE MANAGEMENT
========================================== */

function getNorwayLanguage() {

    const savedLanguage = localStorage.getItem("norwayLanguage");

    return savedLanguage === "no" ? "no" : "en";

}


function setNorwayLanguage(language) {

    const selectedLanguage = language === "no" ? "no" : "en";

    localStorage.setItem("norwayLanguage", selectedLanguage);

    renderDestination();

}


/* ==========================================
   TRANSLATION HELPER
========================================== */

function getText(value, language) {

    if (value && typeof value === "object") {
        return value[language] || value.en || "";
    }

    return value || "";

}


/* ==========================================
   INTERFACE RENDERING
========================================== */

function renderInterface(language) {

    const translations = destinationInterface[language];

    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (translations[key]) {
            element.textContent = translations[key];
        }

    });

    const languageSwitcher = document.getElementById("languageSwitcher");

    if (languageSwitcher) {

        /* Aggiorna solo la scritta EN/NO,
           senza eliminare la freccia presente nell'HTML. */

        const languageLabel = languageSwitcher.querySelector("span:first-child");

        if (languageLabel) {
            languageLabel.textContent = language.toUpperCase();
        }

        languageSwitcher.setAttribute(
            "aria-label",
            language === "en"
                ? "Change language to Norwegian"
                : "Bytt språk til engelsk"
        );

    }

}


/* ==========================================
   HERO RENDERING
========================================== */

function renderHero(city, language) {

    const hero = document.getElementById("destinationHero");

    const name = document.getElementById("destinationName");
    const subtitle = document.getElementById("destinationSubtitle");
    const region = document.getElementById("destinationRegion");

    if (!hero || !name || !subtitle || !region) return;

    hero.style.backgroundImage = `
        linear-gradient(
            90deg,
            rgba(3, 13, 20, 0.78) 0%,
            rgba(3, 13, 20, 0.35) 55%,
            rgba(3, 13, 20, 0.08) 100%
        ),
        linear-gradient(
            0deg,
            rgba(3, 13, 20, 0.65) 0%,
            transparent 45%
        ),
        url("${city.image}")
    `;

    name.textContent = getText(city.name, language);
    subtitle.textContent = getText(city.subtitle, language);
    region.textContent = getText(city.region, language);

    document.title = `${getText(city.name, language)} | Norway Explore`;

}


/* ==========================================
   CITY OVERVIEW
========================================== */

function renderOverview(city, language) {

    const description = document.getElementById("destinationDescription");
    const region = document.getElementById("destinationFactRegion");
    const type = document.getElementById("destinationType");
    const season = document.getElementById("destinationSeason");

    if (!description || !region || !type || !season) return;

    description.textContent = getText(city.description, language);

    region.textContent = getText(city.region, language);
    type.textContent = getText(city.type, language);
    season.textContent = getText(city.season, language);

}


/* ==========================================
   ATTRACTIONS
========================================== */

function renderAttractions(city, language) {

    const container = document.getElementById("attractionsContainer");

    if (!container) return;

    container.innerHTML = "";

    city.attractions.forEach((attraction, index) => {

        const item = document.createElement("article");
        item.className = "attraction-item";

        const number = document.createElement("span");
        number.className = "attraction-number";
        number.textContent = String(index + 1).padStart(2, "0");

        const title = document.createElement("h3");
        title.className = "attraction-title";
        title.textContent = getText(attraction.name, language);

        const description = document.createElement("p");
        description.className = "attraction-description";
        description.textContent = getText(attraction.description, language);

        item.append(number, title, description);

        container.appendChild(item);

    });

}


/* ==========================================
   MAIN RENDER FUNCTION
========================================== */

function renderDestination() {

    const params = new URLSearchParams(window.location.search);

    const requestedCity = params.get("place") || "oslo";

    const cityKey = requestedCity.toLowerCase();

    const city = destinationData[cityKey] || destinationData.oslo;

    const language = getNorwayLanguage();

    renderInterface(language);

    renderHero(city, language);

    renderOverview(city, language);

    renderAttractions(city, language);

}


/* ==========================================
   INITIALIZATION
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const languageSwitcher = document.getElementById("languageSwitcher");

    if (languageSwitcher) {

        languageSwitcher.addEventListener("click", () => {

            const currentLanguage = getNorwayLanguage();

            const nextLanguage = currentLanguage === "en" ? "no" : "en";

            setNorwayLanguage(nextLanguage);

        });

    }

    renderDestination();

});
