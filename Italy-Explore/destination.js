
/* =========================================
   ITALY EXPLORE
   DESTINATION SYSTEM
========================================= */

const bilingual = (en, it) => ({ en, it });

const destinationData = {

    /* =====================================
       ROME
    ===================================== */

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
                    "One of the world's most famous fountains, known for its impressive Baroque architecture and detailed sculptures. It is one of the most recognisable symbols of Rome.",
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
                    "An independent city-state surrounded by Rome. It is home to St. Peter's Basilica, the Vatican Museums and the Sistine Chapel, making it one of the world's most important cultural destinations.",
                    "Una città-stato indipendente circondata da Roma. Ospita la Basilica di San Pietro, i Musei Vaticani e la Cappella Sistina, diventando una delle destinazioni culturali più importanti al mondo."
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
                    "The archaeological heart of ancient Rome. It was once the centre of political, religious and commercial life. Today, its ruins reveal important aspects of Roman civilisation.",
                    "Il cuore archeologico dell'antica Roma. Un tempo era il centro della vita politica, religiosa e commerciale. Oggi le sue rovine raccontano aspetti importanti della civiltà romana."
                )
            }
        ]
    },


    /* =====================================
       VENICE
    ===================================== */

    venice: {
        image: "../assets/images/italy/Venice.jpg",
        name: bilingual("Venice", "Venezia"),
        subtitle: bilingual(
            "Discover the magical city built on water.",
            "Scopri la magica città costruita sull'acqua."
        ),
        region: bilingual("Northeastern Italy", "Italia Nord-Orientale"),
        type: bilingual("Historic Lagoon City", "Città Storica Lagunare"),
        season: bilingual("Spring – Autumn", "Primavera – Autunno"),

        description: bilingual(
            "Venice is one of the most unique cities in the world, built across a lagoon of islands connected by bridges and canals. Famous for its historic palaces, gondolas and artistic heritage, the city has played an important role in European trade and culture. Its architecture, squares and waterways create an extraordinary atmosphere. Venice is also home to important museums, historic churches and traditional Venetian cuisine.",
            "Venezia è una delle città più particolari al mondo, costruita su una laguna composta da isole collegate da ponti e canali. Famosa per i suoi palazzi storici, le gondole e il patrimonio artistico, la città ha avuto un ruolo importante nel commercio e nella cultura europea. La sua architettura, le piazze e i canali creano un'atmosfera straordinaria. Venezia ospita anche importanti musei, chiese storiche e la tradizionale cucina veneziana."
        ),

        attractions: [
            {
                name: bilingual("St. Mark's Square", "Piazza San Marco"),
                description: bilingual(
                    "The main square of Venice and one of its most famous landmarks. It is surrounded by historic buildings, cafés, the Basilica and the Doge's Palace.",
                    "La piazza principale di Venezia e uno dei suoi luoghi più famosi. È circondata da edifici storici, caffè, dalla Basilica e dal Palazzo Ducale."
                )
            },
            {
                name: bilingual("St. Mark's Basilica", "Basilica di San Marco"),
                description: bilingual(
                    "A magnificent church famous for its Byzantine architecture, golden mosaics and impressive domes. It is one of the most important religious monuments in Venice.",
                    "Una magnifica chiesa famosa per l'architettura bizantina, i mosaici dorati e le imponenti cupole. È uno dei monumenti religiosi più importanti di Venezia."
                )
            },
            {
                name: bilingual("Rialto Bridge", "Ponte di Rialto"),
                description: bilingual(
                    "The oldest and one of the most famous bridges crossing the Grand Canal. Its elegant stone structure is a symbol of Venetian architecture and history.",
                    "Il più antico e uno dei ponti più famosi che attraversano il Canal Grande. La sua elegante struttura in pietra è un simbolo dell'architettura e della storia veneziana."
                )
            },
            {
                name: bilingual("Grand Canal", "Canal Grande"),
                description: bilingual(
                    "The main waterway crossing Venice, lined with magnificent palaces and historic buildings. Travelling along the canal offers a unique view of the city.",
                    "La principale via d'acqua che attraversa Venezia, costeggiata da magnifici palazzi ed edifici storici. Percorrerlo offre una prospettiva unica sulla città."
                )
            },
            {
                name: bilingual("Doge's Palace", "Palazzo Ducale"),
                description: bilingual(
                    "A historic palace that was once the residence of the Doge and the centre of Venetian government. Its Gothic architecture and richly decorated rooms reflect the power of the former Venetian Republic.",
                    "Un palazzo storico che fu la residenza del Doge e il centro del governo veneziano. La sua architettura gotica e le sale riccamente decorate riflettono la potenza dell'antica Repubblica di Venezia."
                )
            },
            {
                name: bilingual("Burano Island", "Isola di Burano"),
                description: bilingual(
                    "A colourful island in the Venetian Lagoon, famous for its brightly painted houses and traditional lace-making. Its canals and small streets create a distinctive atmosphere.",
                    "Un'isola della Laguna di Venezia famosa per le sue case dai colori vivaci e la tradizionale lavorazione del merletto. I suoi canali e le piccole strade creano un'atmosfera caratteristica."
                )
            }
        ]
    },


    /* =====================================
       FLORENCE
    ===================================== */

    florence: {
        image: "../assets/images/italy/Florence.jpg",
        name: bilingual("Florence", "Firenze"),
        subtitle: bilingual(
            "Explore the birthplace of the Renaissance.",
            "Esplora la culla del Rinascimento."
        ),
        region: bilingual("Central Italy", "Italia Centrale"),
        type: bilingual("Art and Historic City", "Città d'Arte e Storica"),
        season: bilingual("Spring – Autumn", "Primavera – Autunno"),

        description: bilingual(
            "Florence is one of Italy's most important artistic and cultural cities. Located in Tuscany along the Arno River, it is internationally recognised as the birthplace of the Renaissance. Its historic centre contains magnificent palaces, churches, museums and architectural masterpieces. Florence is closely connected to artists such as Michelangelo, Leonardo da Vinci and Botticelli. The city is also famous for Tuscan cuisine and traditional craftsmanship.",
            "Firenze è una delle città artistiche e culturali più importanti d'Italia. Situata in Toscana lungo il fiume Arno, è riconosciuta a livello internazionale come la culla del Rinascimento. Il suo centro storico comprende magnifici palazzi, chiese, musei e capolavori architettonici. Firenze è strettamente legata ad artisti come Michelangelo, Leonardo da Vinci e Botticelli. La città è famosa anche per la cucina toscana e l'artigianato tradizionale."
        ),

        attractions: [
            {
                name: bilingual("Florence Cathedral", "Cattedrale di Santa Maria del Fiore"),
                description: bilingual(
                    "The city's most recognisable monument, famous for Brunelleschi's enormous dome and its impressive Gothic architecture. It dominates the historic centre of Florence.",
                    "Il monumento più riconoscibile della città, famoso per l'enorme cupola del Brunelleschi e la sua imponente architettura gotica. Domina il centro storico di Firenze."
                )
            },
            {
                name: bilingual("Ponte Vecchio", "Ponte Vecchio"),
                description: bilingual(
                    "A medieval bridge crossing the Arno River, famous for the historic shops built along its sides. It is one of the most photographed landmarks in Florence.",
                    "Un ponte medievale che attraversa il fiume Arno, famoso per le botteghe storiche costruite lungo i suoi lati. È uno dei luoghi più fotografati di Firenze."
                )
            },
            {
                name: bilingual("Uffizi Gallery", "Galleria degli Uffizi"),
                description: bilingual(
                    "One of the world's most important art museums. Its collections include masterpieces by Botticelli, Leonardo da Vinci, Michelangelo and other Renaissance artists.",
                    "Uno dei musei d'arte più importanti al mondo. Le sue collezioni comprendono capolavori di Botticelli, Leonardo da Vinci, Michelangelo e altri artisti del Rinascimento."
                )
            },
            {
                name: bilingual("Piazzale Michelangelo", "Piazzale Michelangelo"),
                description: bilingual(
                    "A panoramic square overlooking Florence. It offers spectacular views of the cathedral, the Arno River, Ponte Vecchio and the surrounding hills.",
                    "Una piazza panoramica che domina Firenze. Offre una vista spettacolare sulla cattedrale, sul fiume Arno, sul Ponte Vecchio e sulle colline circostanti."
                )
            },
            {
                name: bilingual("Palazzo Vecchio", "Palazzo Vecchio"),
                description: bilingual(
                    "A historic palace overlooking Piazza della Signoria. It has served as the city's government building for centuries and contains richly decorated rooms and artworks.",
                    "Un palazzo storico affacciato su Piazza della Signoria. Per secoli è stato la sede del governo cittadino e conserva sale riccamente decorate e opere d'arte."
                )
            },
            {
                name: bilingual("Basilica of Santa Croce", "Basilica di Santa Croce"),
                description: bilingual(
                    "An important Franciscan church known for its Gothic architecture and the tombs of famous Italians, including Michelangelo and Galileo Galilei.",
                    "Un'importante chiesa francescana conosciuta per la sua architettura gotica e per le tombe di illustri italiani, tra cui Michelangelo e Galileo Galilei."
                )
            }
        ]
    },


    /* =====================================
       MILAN
    ===================================== */

    milan: {
        image: "../assets/images/italy/Milan.jpg",
        name: bilingual("Milan", "Milano"),
        subtitle: bilingual(
            "Discover Italy's capital of fashion, design and innovation.",
            "Scopri la capitale italiana della moda, del design e dell'innovazione."
        ),
        region: bilingual("Northern Italy", "Italia Settentrionale"),
        type: bilingual("Modern Metropolitan City", "Grande Città Metropolitana"),
        season: bilingual("Spring – Autumn", "Primavera – Autunno"),

        description: bilingual(
            "Milan is one of Italy's leading economic and cultural centres. Known internationally for fashion, design and business, the city combines modern skyscrapers with historic architecture. Its landmarks include the magnificent Duomo, the Galleria Vittorio Emanuele II and the famous Teatro alla Scala. Milan also has an important artistic heritage and is home to Leonardo da Vinci's Last Supper.",
            "Milano è uno dei principali centri economici e culturali d'Italia. Conosciuta a livello internazionale per la moda, il design e il mondo degli affari, la città combina moderni grattacieli e architettura storica. Tra i suoi luoghi simbolo si trovano il magnifico Duomo, la Galleria Vittorio Emanuele II e il celebre Teatro alla Scala. Milano possiede inoltre un importante patrimonio artistico e ospita l'Ultima Cena di Leonardo da Vinci."
        ),

        attractions: [
            {
                name: bilingual("Milan Cathedral", "Duomo di Milano"),
                description: bilingual(
                    "An extraordinary Gothic cathedral and the symbol of Milan. Its elaborate façade, impressive interior and rooftop terraces make it one of Italy's most famous monuments.",
                    "Una straordinaria cattedrale gotica e il simbolo di Milano. La facciata elaborata, gli interni imponenti e le terrazze panoramiche la rendono uno dei monumenti più famosi d'Italia."
                )
            },
            {
                name: bilingual("Galleria Vittorio Emanuele II", "Galleria Vittorio Emanuele II"),
                description: bilingual(
                    "An elegant nineteenth-century shopping gallery featuring a glass dome, decorated floors and historic shops. It connects Piazza del Duomo with Piazza della Scala.",
                    "Un'elegante galleria commerciale ottocentesca caratterizzata da una cupola in vetro, pavimenti decorati e negozi storici. Collega Piazza del Duomo con Piazza della Scala."
                )
            },
            {
                name: bilingual("Sforza Castle", "Castello Sforzesco"),
                description: bilingual(
                    "A historic fortress that once served as a residence for the rulers of Milan. Today, it houses museums and important art collections.",
                    "Una fortezza storica che fu residenza dei governanti di Milano. Oggi ospita musei e importanti collezioni artistiche."
                )
            },
            {
                name: bilingual("The Last Supper", "Il Cenacolo"),
                description: bilingual(
                    "Leonardo da Vinci's famous mural depicting the Last Supper of Jesus. It is preserved in the refectory of the Convent of Santa Maria delle Grazie.",
                    "Il celebre dipinto murale di Leonardo da Vinci che raffigura l'Ultima Cena di Gesù. È conservato nel refettorio del convento di Santa Maria delle Grazie."
                )
            },
            {
                name: bilingual("Teatro alla Scala", "Teatro alla Scala"),
                description: bilingual(
                    "One of the world's most prestigious opera houses. It has hosted internationally renowned composers, musicians and performers for generations.",
                    "Uno dei teatri d'opera più prestigiosi al mondo. Da generazioni ospita compositori, musicisti e interpreti di fama internazionale."
                )
            },
            {
                name: bilingual("Navigli", "Navigli"),
                description: bilingual(
                    "A historic canal district known for its waterways, bridges, restaurants and lively atmosphere. It is one of Milan's most characteristic neighbourhoods.",
                    "Uno storico quartiere dei canali conosciuto per i suoi corsi d'acqua, ponti, ristoranti e atmosfera vivace. È uno dei quartieri più caratteristici di Milano."
                )
            }
        ]
    },


    /* =====================================
       NAPLES
    ===================================== */

    naples: {
        image: "../assets/images/italy/Naples.jpg",
        name: bilingual("Naples", "Napoli"),
        subtitle: bilingual(
            "Experience the history, culture and flavours of southern Italy.",
            "Vivi la storia, la cultura e i sapori dell'Italia meridionale."
        ),
        region: bilingual("Southern Italy", "Italia Meridionale"),
        type: bilingual("Historic Coastal City", "Città Storica Costiera"),
        season: bilingual("Spring – Autumn", "Primavera – Autunno"),

        description: bilingual(
            "Naples is one of southern Italy's most important and vibrant cities. Located along the Gulf of Naples, it offers spectacular views of Mount Vesuvius and the surrounding coastline. Its historic centre is recognised as a UNESCO World Heritage Site and preserves centuries of architecture, traditions and culture. Naples is internationally famous for its pizza, lively streets, archaeological heritage and strong local identity.",
            "Napoli è una delle città più importanti e vivaci dell'Italia meridionale. Situata lungo il Golfo di Napoli, offre panorami spettacolari sul Vesuvio e sulla costa circostante. Il suo centro storico è riconosciuto come Patrimonio Mondiale UNESCO e conserva secoli di architettura, tradizioni e cultura. Napoli è famosa a livello internazionale per la pizza, le strade animate, il patrimonio archeologico e la forte identità locale."
        ),

        attractions: [
            {
                name: bilingual("Mount Vesuvius", "Vesuvio"),
                description: bilingual(
                    "The famous volcano overlooking the Gulf of Naples. Its eruption in AD 79 buried the ancient cities of Pompeii and Herculaneum. Today, it is part of a protected national park.",
                    "Il celebre vulcano che domina il Golfo di Napoli. La sua eruzione del 79 d.C. seppellì le antiche città di Pompei ed Ercolano. Oggi fa parte di un parco nazionale protetto."
                )
            },
            {
                name: bilingual("Naples Historic Centre", "Centro Storico di Napoli"),
                description: bilingual(
                    "A UNESCO World Heritage area filled with narrow streets, historic churches, traditional shops and ancient buildings. It represents the cultural heart of the city.",
                    "Un'area Patrimonio Mondiale UNESCO ricca di vicoli, chiese storiche, botteghe tradizionali ed edifici antichi. Rappresenta il cuore culturale della città."
                )
            },
            {
                name: bilingual("Castel dell'Ovo", "Castel dell'Ovo"),
                description: bilingual(
                    "A historic seaside fortress located on the small island of Megaride. It offers beautiful views of the Gulf of Naples and the surrounding waterfront.",
                    "Una fortezza storica sul mare situata sul piccolo isolotto di Megaride. Offre splendide vedute sul Golfo di Napoli e sul lungomare circostante."
                )
            },
            {
                name: bilingual("Royal Palace of Naples", "Palazzo Reale di Napoli"),
                description: bilingual(
                    "An impressive historic palace overlooking Piazza del Plebiscito. It was once a residence of the Bourbon royal family and contains richly decorated rooms.",
                    "Un imponente palazzo storico affacciato su Piazza del Plebiscito. Fu una delle residenze della famiglia reale borbonica e conserva sale riccamente decorate."
                )
            },
            {
                name: bilingual("Piazza del Plebiscito", "Piazza del Plebiscito"),
                description: bilingual(
                    "One of Naples' largest and most impressive squares. It is surrounded by the Royal Palace and the Basilica of San Francesco di Paola.",
                    "Una delle piazze più grandi e suggestive di Napoli. È circondata dal Palazzo Reale e dalla Basilica di San Francesco di Paola."
                )
            },
            {
                name: bilingual("National Archaeological Museum", "Museo Archeologico Nazionale"),
                description: bilingual(
                    "One of the most important archaeological museums in the world. Its collections include remarkable objects and artworks from Pompeii, Herculaneum and the ancient Roman world.",
                    "Uno dei musei archeologici più importanti al mondo. Le sue collezioni comprendono straordinari reperti e opere provenienti da Pompei, Ercolano e dal mondo romano antico."
                )
            }
        ]
    },


    /* =====================================
       PISA
    ===================================== */

    pisa: {
        image: "../assets/images/italy/Pisa.jpg",
        name: bilingual("Pisa", "Pisa"),
        subtitle: bilingual(
            "Discover the world-famous Leaning Tower and its historic surroundings.",
            "Scopri la celebre Torre Pendente e il suo straordinario contesto storico."
        ),
        region: bilingual("Tuscany", "Toscana"),
        type: bilingual("Historic University City", "Città Storica Universitaria"),
        season: bilingual("Spring – Autumn", "Primavera – Autunno"),

        description: bilingual(
            "Pisa is a historic city in Tuscany, internationally famous for its Leaning Tower. Located along the Arno River, it was once an important maritime republic. Its historic centre contains remarkable medieval buildings, churches and squares. The city is also home to one of Italy's oldest universities and has a lively cultural atmosphere.",
            "Pisa è una città storica della Toscana, famosa a livello internazionale per la sua Torre Pendente. Situata lungo il fiume Arno, fu un'importante repubblica marinara. Il suo centro storico conserva straordinari edifici medievali, chiese e piazze. La città ospita inoltre una delle università più antiche d'Italia e possiede una vivace atmosfera culturale."
        ),

        attractions: [
            {
                name: bilingual("Leaning Tower of Pisa", "Torre Pendente di Pisa"),
                description: bilingual(
                    "The city's most famous landmark, known worldwide for its characteristic inclination. It is part of the monumental complex in Piazza dei Miracoli.",
                    "Il monumento più famoso della città, conosciuto in tutto il mondo per la sua caratteristica inclinazione. Fa parte del complesso monumentale di Piazza dei Miracoli."
                )
            },
            {
                name: bilingual("Piazza dei Miracoli", "Piazza dei Miracoli"),
                description: bilingual(
                    "A magnificent UNESCO World Heritage square containing the Leaning Tower, Cathedral, Baptistery and Monumental Cemetery.",
                    "Una magnifica piazza Patrimonio Mondiale UNESCO che comprende la Torre Pendente, il Duomo, il Battistero e il Camposanto Monumentale."
                )
            },
            {
                name: bilingual("Pisa Cathedral", "Duomo di Pisa"),
                description: bilingual(
                    "A remarkable medieval cathedral dedicated to the Assumption of the Virgin Mary. Its architecture combines Romanesque elements with artistic decorations.",
                    "Una straordinaria cattedrale medievale dedicata a Santa Maria Assunta. La sua architettura combina elementi romanici e decorazioni artistiche."
                )
            },
            {
                name: bilingual("Baptistery of Pisa", "Battistero di Pisa"),
                description: bilingual(
                    "A monumental circular building located beside the cathedral. It is famous for its impressive size and combination of Romanesque and Gothic architecture.",
                    "Un monumentale edificio circolare situato accanto al Duomo. È famoso per le sue dimensioni imponenti e per la combinazione di architettura romanica e gotica."
                )
            },
            {
                name: bilingual("Piazza dei Cavalieri", "Piazza dei Cavalieri"),
                description: bilingual(
                    "A beautiful historic square that was once an important political centre of the city. It is surrounded by elegant palaces and historic institutions.",
                    "Una splendida piazza storica che fu un importante centro politico della città. È circondata da eleganti palazzi e istituzioni storiche."
                )
            },
            {
                name: bilingual("Arno River", "Fiume Arno"),
                description: bilingual(
                    "The river crossing Pisa, lined with colourful historic buildings and bridges. Its banks offer beautiful views of the city and its architecture.",
                    "Il fiume che attraversa Pisa, costeggiato da edifici storici colorati e ponti. Le sue sponde offrono splendide vedute della città e della sua architettura."
                )
            }
        ]
    },


    /* =====================================
       VERONA
    ===================================== */

    verona: {
        image: "../assets/images/italy/Verona.jpg",
        name: bilingual("Verona", "Verona"),
        subtitle: bilingual(
            "Discover the romantic city of history and architecture.",
            "Scopri la romantica città della storia e dell'architettura."
        ),
        region: bilingual("Northeastern Italy", "Italia Nord-Orientale"),
        type: bilingual("Historic City", "Città Storica"),
        season: bilingual("Spring – Autumn", "Primavera – Autunno"),

        description: bilingual(
            "Verona is a historic city in the Veneto region, famous for its Roman monuments, medieval architecture and literary traditions. Located along the Adige River, its historic centre is recognised as a UNESCO World Heritage Site. Verona is internationally associated with Shakespeare's Romeo and Juliet and is also known for its lively squares, elegant streets and cultural events.",
            "Verona è una città storica del Veneto, famosa per i suoi monumenti romani, l'architettura medievale e le tradizioni letterarie. Situato lungo il fiume Adige, il suo centro storico è riconosciuto come Patrimonio Mondiale UNESCO. Verona è associata a livello internazionale alla storia di Romeo e Giulietta di Shakespeare ed è conosciuta anche per le sue piazze animate, le strade eleganti e gli eventi culturali."
        ),

        attractions: [
            {
                name: bilingual("Verona Arena", "Arena di Verona"),
                description: bilingual(
                    "A remarkably preserved Roman amphitheatre located in Piazza Bra. Today, it is internationally famous for its opera performances and concerts.",
                    "Un anfiteatro romano straordinariamente conservato situato in Piazza Bra. Oggi è famoso a livello internazionale per le rappresentazioni liriche e i concerti."
                )
            },
            {
                name: bilingual("Juliet's House", "Casa di Giulietta"),
                description: bilingual(
                    "A historic building associated with Shakespeare's Romeo and Juliet. Its courtyard and famous balcony attract visitors interested in the city's literary tradition.",
                    "Un edificio storico associato alla storia di Romeo e Giulietta di Shakespeare. Il cortile e il celebre balcone attirano visitatori interessati alla tradizione letteraria della città."
                )
            },
            {
                name: bilingual("Piazza delle Erbe", "Piazza delle Erbe"),
                description: bilingual(
                    "One of Verona's oldest and most beautiful squares. It is surrounded by historic palaces, colourful buildings and lively market stalls.",
                    "Una delle piazze più antiche e belle di Verona. È circondata da palazzi storici, edifici colorati e vivaci bancarelle."
                )
            },
            {
                name: bilingual("Castelvecchio", "Castelvecchio"),
                description: bilingual(
                    "A medieval fortress built by the Scaliger family. Today, it houses an important museum and is connected to the impressive Ponte Scaligero.",
                    "Una fortezza medievale costruita dalla famiglia degli Scaligeri. Oggi ospita un importante museo ed è collegata all'imponente Ponte Scaligero."
                )
            },
            {
                name: bilingual("Ponte Pietra", "Ponte Pietra"),
                description: bilingual(
                    "An ancient Roman bridge crossing the Adige River. It is one of the city's most recognisable historic landmarks and offers beautiful river views.",
                    "Un antico ponte romano che attraversa il fiume Adige. È uno dei monumenti storici più riconoscibili della città e offre splendide vedute sul fiume."
                )
            },
            {
                name: bilingual("Piazza dei Signori", "Piazza dei Signori"),
                description: bilingual(
                    "An elegant square surrounded by historic palaces that once hosted the political and administrative life of Verona.",
                    "Un'elegante piazza circondata da palazzi storici che un tempo ospitavano la vita politica e amministrativa di Verona."
                )
            }
        ]
    },


    /* =====================================
       BOLOGNA
    ===================================== */

    bologna: {
        image: "../assets/images/italy/Bologna.jpg",
        name: bilingual("Bologna", "Bologna"),
        subtitle: bilingual(
            "Explore the city of porticoes, culture and Italian gastronomy.",
            "Esplora la città dei portici, della cultura e della gastronomia italiana."
        ),
        region: bilingual("Northern Italy", "Italia Settentrionale"),
        type: bilingual("Historic University City", "Città Storica Universitaria"),
        season: bilingual("Spring – Autumn", "Primavera – Autunno"),

        description: bilingual(
            "Bologna is the capital of Emilia-Romagna and one of Italy's most important cultural and university cities. It is famous for its extensive medieval porticoes, historic towers, red buildings and traditional cuisine. The city is home to the University of Bologna, one of the oldest universities in the world. Its historic centre offers lively squares, museums, churches and a strong gastronomic tradition.",
            "Bologna è il capoluogo dell'Emilia-Romagna e una delle città culturali e universitarie più importanti d'Italia. È famosa per i suoi lunghi portici medievali, le torri storiche, gli edifici rossi e la cucina tradizionale. La città ospita l'Università di Bologna, una delle più antiche al mondo. Il centro storico offre piazze animate, musei, chiese e una forte tradizione gastronomica."
        ),

        attractions: [
            {
                name: bilingual("Piazza Maggiore", "Piazza Maggiore"),
                description: bilingual(
                    "The main square of Bologna and the heart of its historic centre. It is surrounded by important medieval buildings, including the Basilica of San Petronio and Palazzo d'Accursio.",
                    "La piazza principale di Bologna e il cuore del centro storico. È circondata da importanti edifici medievali, tra cui la Basilica di San Petronio e Palazzo d'Accursio."
                )
            },
            {
                name: bilingual("Two Towers", "Le Due Torri"),
                description: bilingual(
                    "The Asinelli and Garisenda towers are among Bologna's most recognisable symbols. They are remarkable examples of the medieval towers that once dominated the city skyline.",
                    "Le torri degli Asinelli e della Garisenda sono tra i simboli più riconoscibili di Bologna. Rappresentano importanti esempi delle torri medievali che un tempo caratterizzavano il panorama cittadino."
                )
            },
            {
                name: bilingual("Basilica of San Petronio", "Basilica di San Petronio"),
                description: bilingual(
                    "An enormous Gothic church overlooking Piazza Maggiore. It is one of the largest churches in Europe and contains important artworks and historical features.",
                    "Un'enorme chiesa gotica affacciata su Piazza Maggiore. È una delle chiese più grandi d'Europa e conserva importanti opere d'arte ed elementi storici."
                )
            },
            {
                name: bilingual("Archiginnasio", "Archiginnasio"),
                description: bilingual(
                    "A historic university building that once housed the University of Bologna. Its decorated corridors and famous Anatomical Theatre reflect the city's academic history.",
                    "Uno storico edificio universitario che ospitò l'Università di Bologna. I suoi corridoi decorati e il celebre Teatro Anatomico testimoniano la storia accademica della città."
                )
            },
            {
                name: bilingual("Sanctuary of San Luca", "Santuario di San Luca"),
                description: bilingual(
                    "A beautiful sanctuary located on a hill overlooking Bologna. It is connected to the city centre by a long covered portico, one of the most distinctive features of Bologna.",
                    "Un bellissimo santuario situato su una collina che domina Bologna. È collegato al centro cittadino da un lungo portico coperto, una delle caratteristiche più particolari della città."
                )
            },
            {
                name: bilingual("Quadrilatero Market", "Mercato del Quadrilatero"),
                description: bilingual(
                    "A historic market district filled with traditional food shops, local products, cafés and restaurants. It is one of the best places to discover Bologna's gastronomic traditions.",
                    "Uno storico quartiere del mercato ricco di botteghe alimentari, prodotti locali, caffè e ristoranti. È uno dei luoghi migliori per scoprire le tradizioni gastronomiche bolognesi."
                )
            }
        ]
    },


    /* =====================================
       TURIN
    ===================================== */

    turin: {
        image: "../assets/images/italy/Turin.jpg",
        name: bilingual("Turin", "Torino"),
        subtitle: bilingual(
            "Discover the elegant city of royal palaces and innovation.",
            "Scopri l'elegante città dei palazzi reali e dell'innovazione."
        ),
        region: bilingual("Northwestern Italy", "Italia Nord-Occidentale"),
        type: bilingual("Historic Metropolitan City", "Città Metropolitana Storica"),
        season: bilingual("Spring – Autumn", "Primavera – Autunno"),

        description: bilingual(
            "Turin is a historic city in northwestern Italy, surrounded by the Alps and located along the Po River. It was the first capital of unified Italy and preserves an important royal heritage. Its elegant squares, historic cafés, museums and wide boulevards reflect its distinctive character. Turin is also famous for the automotive industry, chocolate, cinema and the Egyptian Museum.",
            "Torino è una città storica dell'Italia nord-occidentale, circondata dalle Alpi e situata lungo il fiume Po. Fu la prima capitale dell'Italia unita e conserva un importante patrimonio reale. Le sue piazze eleganti, i caffè storici, i musei e gli ampi viali riflettono il suo carattere distintivo. Torino è famosa anche per l'industria automobilistica, il cioccolato, il cinema e il Museo Egizio."
        ),

        attractions: [
            {
                name: bilingual("Mole Antonelliana", "Mole Antonelliana"),
                description: bilingual(
                    "The most recognisable symbol of Turin. Its distinctive architecture dominates the city skyline and houses the National Museum of Cinema.",
                    "Il simbolo più riconoscibile di Torino. La sua architettura caratteristica domina il panorama cittadino e ospita il Museo Nazionale del Cinema."
                )
            },
            {
                name: bilingual("Egyptian Museum", "Museo Egizio"),
                description: bilingual(
                    "One of the world's most important museums dedicated to ancient Egyptian civilisation. Its collections include statues, sarcophagi, papyri and archaeological objects.",
                    "Uno dei musei più importanti al mondo dedicati alla civiltà dell'antico Egitto. Le sue collezioni comprendono statue, sarcofagi, papiri e reperti archeologici."
                )
            },
            {
                name: bilingual("Royal Palace of Turin", "Palazzo Reale di Torino"),
                description: bilingual(
                    "A magnificent historic palace that served as the residence of the House of Savoy. Its decorated rooms and gardens reflect the city's royal history.",
                    "Un magnifico palazzo storico che fu residenza della Casa Savoia. Le sue sale decorate e i giardini raccontano la storia reale della città."
                )
            },
            {
                name: bilingual("Piazza Castello", "Piazza Castello"),
                description: bilingual(
                    "The historic heart of Turin, surrounded by important palaces and monuments. It is one of the city's main meeting points.",
                    "Il cuore storico di Torino, circondato da importanti palazzi e monumenti. È uno dei principali punti d'incontro della città."
                )
            },
            {
                name: bilingual("Basilica of Superga", "Basilica di Superga"),
                description: bilingual(
                    "A magnificent basilica located on a hill overlooking Turin. It offers panoramic views of the city and the surrounding Alpine landscape.",
                    "Una magnifica basilica situata su una collina che domina Torino. Offre panorami sulla città e sul paesaggio alpino circostante."
                )
            },
            {
                name: bilingual("Valentino Park", "Parco del Valentino"),
                description: bilingual(
                    "A large historic park along the Po River. It is known for its gardens, walking paths and the reconstructed medieval village.",
                    "Un grande parco storico lungo il fiume Po. È conosciuto per i suoi giardini, i percorsi pedonali e il Borgo Medievale."
                )
            }
        ]
    },


    /* =====================================
       GENOA
    ===================================== */

    genoa: {
        image: "../assets/images/italy/Genoa.jpg",
        name: bilingual("Genoa", "Genova"),
        subtitle: bilingual(
            "Discover the historic maritime city of the Italian Riviera.",
            "Scopri la storica città marinara della Riviera italiana."
        ),
        region: bilingual("Northwestern Italy", "Italia Nord-Occidentale"),
        type: bilingual("Historic Port City", "Città Portuale Storica"),
        season: bilingual("Spring – Autumn", "Primavera – Autunno"),

        description: bilingual(
            "Genoa is a historic port city in Liguria, located along the Ligurian Sea. Once one of the most powerful maritime republics in the Mediterranean, it preserves an extraordinary architectural and cultural heritage. Its historic centre features narrow medieval streets, grand palaces, churches and traditional neighbourhoods. Genoa is also famous for its harbour, maritime history and local cuisine, including pesto.",
            "Genova è una città portuale storica della Liguria, situata lungo il Mar Ligure. Un tempo fu una delle più potenti repubbliche marinare del Mediterraneo e conserva uno straordinario patrimonio architettonico e culturale. Il suo centro storico presenta stretti vicoli medievali, grandi palazzi, chiese e quartieri tradizionali. Genova è famosa anche per il porto, la storia marittima e la cucina locale, tra cui il pesto."
        ),

        attractions: [
            {
                name: bilingual("Old Port", "Porto Antico"),
                description: bilingual(
                    "The historic harbour area transformed into a lively cultural and recreational district. It features museums, attractions, restaurants and views of the waterfront.",
                    "L'antica area portuale trasformata in un vivace quartiere culturale e ricreativo. Comprende musei, attrazioni, ristoranti e panorami sul mare."
                )
            },
            {
                name: bilingual("Aquarium of Genoa", "Acquario di Genova"),
                description: bilingual(
                    "One of Europe's largest aquariums, featuring marine environments and a wide variety of aquatic species. It is one of the city's most popular attractions.",
                    "Uno dei più grandi acquari d'Europa, con ambienti marini e una grande varietà di specie acquatiche. È una delle attrazioni più visitate della città."
                )
            },
            {
                name: bilingual("Via Garibaldi", "Via Garibaldi"),
                description: bilingual(
                    "A historic street famous for its magnificent Renaissance and Baroque palaces. It forms part of the UNESCO-listed Palazzi dei Rolli.",
                    "Una strada storica famosa per i suoi magnifici palazzi rinascimentali e barocchi. Fa parte dei Palazzi dei Rolli riconosciuti dall'UNESCO."
                )
            },
            {
                name: bilingual("San Lorenzo Cathedral", "Cattedrale di San Lorenzo"),
                description: bilingual(
                    "The main cathedral of Genoa, famous for its striped marble façade and impressive interior. It is an important symbol of the city's religious and architectural heritage.",
                    "La principale cattedrale di Genova, famosa per la facciata a fasce marmoree e gli interni suggestivi. È un importante simbolo del patrimonio religioso e architettonico della città."
                )
            },
            {
                name: bilingual("Piazza De Ferrari", "Piazza De Ferrari"),
                description: bilingual(
                    "The main square of Genoa, recognisable by its large central fountain. It is surrounded by historic and cultural buildings.",
                    "La piazza principale di Genova, riconoscibile per la grande fontana centrale. È circondata da edifici storici e culturali."
                )
            },
            {
                name: bilingual("Boccadasse", "Boccadasse"),
                description: bilingual(
                    "A picturesque old fishing village within the city, famous for its colourful houses, small beach and seaside atmosphere.",
                    "Un pittoresco antico borgo di pescatori all'interno della città, famoso per le case colorate, la piccola spiaggia e l'atmosfera marinara."
                )
            }
        ]
    },


    /* =====================================
       PALERMO
    ===================================== */

    palermo: {
        image: "../assets/images/italy/Palermo.jpg",
        name: bilingual("Palermo", "Palermo"),
        subtitle: bilingual(
            "Discover the cultural crossroads of the Mediterranean.",
            "Scopri l'incontro di culture nel cuore del Mediterraneo."
        ),
        region: bilingual("Sicily", "Sicilia"),
        type: bilingual("Historic Coastal City", "Città Storica Costiera"),
        season: bilingual("Spring – Autumn", "Primavera – Autunno"),

        description: bilingual(
            "Palermo is the capital of Sicily and one of the Mediterranean's most fascinating historic cities. Its architecture reflects centuries of different cultures, including Arab, Norman, Byzantine and Baroque influences. The city is famous for its historic markets, churches, palaces and lively streets. Palermo also has a rich culinary tradition, with local specialities that reflect the island's diverse history.",
            "Palermo è il capoluogo della Sicilia e una delle città storiche più affascinanti del Mediterraneo. La sua architettura riflette secoli di culture diverse, tra cui influenze arabe, normanne, bizantine e barocche. La città è famosa per i mercati storici, le chiese, i palazzi e le strade animate. Palermo possiede anche una ricca tradizione culinaria, con specialità locali che riflettono la storia variegata dell'isola."
        ),

        attractions: [
            {
                name: bilingual("Palermo Cathedral", "Cattedrale di Palermo"),
                description: bilingual(
                    "An extraordinary architectural monument combining several styles, including Norman, Gothic and Baroque elements. It is one of the city's most important landmarks.",
                    "Uno straordinario monumento architettonico che combina diversi stili, tra cui elementi normanni, gotici e barocchi. È uno dei luoghi simbolo più importanti della città."
                )
            },
            {
                name: bilingual("Palazzo dei Normanni", "Palazzo dei Normanni"),
                description: bilingual(
                    "A historic royal palace that was once the centre of Norman power in Sicily. It contains the magnificent Palatine Chapel, famous for its golden mosaics.",
                    "Uno storico palazzo reale che fu il centro del potere normanno in Sicilia. Ospita la magnifica Cappella Palatina, famosa per i suoi mosaici dorati."
                )
            },
            {
                name: bilingual("Quattro Canti", "Quattro Canti"),
                description: bilingual(
                    "An elegant Baroque square at the intersection of two major historic streets. Its decorated façades represent the city's historic districts and patron saints.",
                    "Un'elegante piazza barocca all'incrocio di due importanti strade storiche. Le sue facciate decorate rappresentano i quartieri storici e le sante patrone della città."
                )
            },
            {
                name: bilingual("Teatro Massimo", "Teatro Massimo"),
                description: bilingual(
                    "One of the largest opera houses in Europe. Its impressive architecture and cultural programme make it one of Palermo's most important landmarks.",
                    "Uno dei più grandi teatri d'opera d'Europa. La sua architettura imponente e il programma culturale lo rendono uno dei luoghi più importanti di Palermo."
                )
            },
            {
                name: bilingual("Ballarò Market", "Mercato di Ballarò"),
                description: bilingual(
                    "A traditional street market famous for its lively atmosphere, local food, fresh produce and Sicilian street-food specialities.",
                    "Un tradizionale mercato di strada famoso per l'atmosfera vivace, il cibo locale, i prodotti freschi e le specialità dello street food siciliano."
                )
            },
            {
                name: bilingual("Mondello Beach", "Spiaggia di Mondello"),
                description: bilingual(
                    "A beautiful seaside area near Palermo, known for its sandy beach, clear water and elegant historic seaside buildings.",
                    "Una splendida località balneare vicino a Palermo, conosciuta per la spiaggia sabbiosa, l'acqua limpida e gli eleganti edifici storici sul mare."
                )
            }
        ]
    },


    /* =====================================
       CAGLIARI
    ===================================== */

    cagliari: {
        image: "../assets/images/italy/Cagliari.jpg",
        name: bilingual("Cagliari", "Cagliari"),
        subtitle: bilingual(
            "Explore the historic capital of the island of Sardinia.",
            "Esplora la storica capitale dell'isola della Sardegna."
        ),
        region: bilingual("Sardinia", "Sardegna"),
        type: bilingual("Coastal Capital City", "Capoluogo Costiero"),
        season: bilingual("Spring – Early Autumn", "Primavera – Inizio Autunno"),

        description: bilingual(
            "Cagliari is the capital of Sardinia, located on the southern coast of the island. Its history has been shaped by different Mediterranean civilisations, leaving behind ancient ruins, historic fortifications and distinctive architecture. The city combines a beautiful waterfront, traditional neighbourhoods, panoramic viewpoints and nearby beaches. Cagliari is also known for its local cuisine and natural surroundings.",
            "Cagliari è il capoluogo della Sardegna, situato sulla costa meridionale dell'isola. La sua storia è stata influenzata da diverse civiltà mediterranee, che hanno lasciato rovine antiche, fortificazioni storiche e un'architettura caratteristica. La città combina un bellissimo lungomare, quartieri tradizionali, punti panoramici e spiagge vicine. Cagliari è conosciuta anche per la cucina locale e gli ambienti naturali circostanti."
        ),

        attractions: [
            {
                name: bilingual("Castello District", "Quartiere Castello"),
                description: bilingual(
                    "The historic heart of Cagliari, located on a hill overlooking the city. Its narrow streets, historic buildings and panoramic viewpoints preserve the atmosphere of the old town.",
                    "Il cuore storico di Cagliari, situato su una collina che domina la città. I suoi vicoli, gli edifici storici e i punti panoramici conservano l'atmosfera della città antica."
                )
            },
            {
                name: bilingual("Bastion of Saint Remy", "Bastione di Saint Remy"),
                description: bilingual(
                    "An impressive monumental terrace connecting different parts of the historic centre. It offers beautiful panoramic views over Cagliari and the surrounding coastline.",
                    "Un'imponente terrazza monumentale che collega diverse parti del centro storico. Offre splendide vedute panoramiche su Cagliari e sulla costa circostante."
                )
            },
            {
                name: bilingual("Cagliari Cathedral", "Cattedrale di Cagliari"),
                description: bilingual(
                    "A historic cathedral dedicated to Saint Mary, located in the Castello district. Its architecture reflects different historical periods and artistic influences.",
                    "Una cattedrale storica dedicata a Santa Maria, situata nel quartiere Castello. La sua architettura riflette diversi periodi storici e influenze artistiche."
                )
            },
            {
                name: bilingual("Poetto Beach", "Spiaggia del Poetto"),
                description: bilingual(
                    "A long sandy beach stretching along the coast east of the city. It is a popular destination for swimming, walking and enjoying the Mediterranean landscape.",
                    "Una lunga spiaggia sabbiosa che si estende lungo la costa a est della città. È una destinazione molto frequentata per nuotare, passeggiare e godersi il paesaggio mediterraneo."
                )
            },
            {
                name: bilingual("Roman Amphitheatre", "Anfiteatro Romano"),
                description: bilingual(
                    "An archaeological monument carved into the rock, dating back to Roman times. It provides an important insight into the ancient history of Cagliari.",
                    "Un monumento archeologico scavato nella roccia e risalente all'epoca romana. Offre un'importante testimonianza della storia antica di Cagliari."
                )
            },
            {
                name: bilingual("Molentargius Park", "Parco di Molentargius"),
                description: bilingual(
                    "A protected natural area famous for its wetlands and flamingos. It is an important destination for birdwatching and nature lovers.",
                    "Un'area naturale protetta famosa per le sue zone umide e i fenicotteri. È una destinazione importante per il birdwatching e per gli amanti della natura."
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
