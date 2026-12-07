
const destinationData = {
    rome: {
        image: "../assets/images/Italy/Romepanorama.jpg",
        name: { en: "Rome", it: "Roma" },
        subtitle: { en: "The Eternal City", it: "La Città Eterna" },
        region: { en: "Lazio", it: "Lazio" },
        type: { en: "History & Culture", it: "Storia e cultura" },
        season: { en: "Spring / Autumn", it: "Primavera / Autunno" },
        description: {
            en: "Rome is one of the world's most fascinating cities, where ancient history, extraordinary architecture and modern Italian life come together. From the Colosseum to the Vatican, every street tells a story.",
            it: "Roma è una delle città più affascinanti del mondo, dove la storia antica, l'architettura straordinaria e la vita italiana moderna si incontrano. Dal Colosseo al Vaticano, ogni strada racconta una storia."
        },
        attractions: [
            {
                name: { en: "Colosseum", it: "Colosseo" },
                description: { en: "The iconic ancient amphitheatre and one of the most famous monuments in the world.", it: "L'iconico anfiteatro antico e uno dei monumenti più famosi al mondo." }
            },
            {
                name: { en: "Trevi Fountain", it: "Fontana di Trevi" },
                description: { en: "A magnificent Baroque fountain famous for its sculptures and traditional coin-tossing custom.", it: "Una magnifica fontana barocca, famosa per le sue sculture e la tradizione del lancio della moneta." }
            },
            {
                name: { en: "Pantheon", it: "Pantheon" },
                description: { en: "An extraordinary ancient Roman temple, renowned for its enormous dome.", it: "Uno straordinario tempio dell'antica Roma, celebre per la sua enorme cupola." }
            },
            {
                name: { en: "Vatican Museums", it: "Musei Vaticani" },
                description: { en: "A remarkable collection of art and historical treasures, including the Sistine Chapel.", it: "Una straordinaria collezione di opere d'arte e tesori storici, tra cui la Cappella Sistina." }
            },
            {
                name: { en: "St. Peter's Basilica", it: "Basilica di San Pietro" },
                description: { en: "One of the most important churches in the world, located in Vatican City.", it: "Una delle chiese più importanti del mondo, situata nella Città del Vaticano." }
            },
            {
                name: { en: "Piazza Navona", it: "Piazza Navona" },
                description: { en: "A beautiful square surrounded by Baroque architecture, fountains and cafés.", it: "Una splendida piazza circondata da architettura barocca, fontane e caffè." }
            }
        ]
    },

    venice: {
        image: "../assets/images/Italy/Venicepanorama.jpg",
        name: { en: "Venice", it: "Venezia" },
        subtitle: { en: "The Floating City", it: "La Città sull'Acqua" },
        region: { en: "Veneto", it: "Veneto" },
        type: { en: "Canals & History", it: "Canali e storia" },
        season: { en: "Spring / Autumn", it: "Primavera / Autunno" },
        description: {
            en: "Venice is a unique city built across a lagoon, famous for its canals, bridges and historic palaces. Its romantic atmosphere and extraordinary architecture make it one of Italy's most unforgettable destinations.",
            it: "Venezia è una città unica costruita su una laguna, famosa per i suoi canali, ponti e palazzi storici. La sua atmosfera suggestiva e l'architettura straordinaria la rendono una delle destinazioni più indimenticabili d'Italia."
        },
        attractions: [
            {
                name: { en: "St. Mark's Square", it: "Piazza San Marco" },
                description: { en: "The heart of Venice, surrounded by historic buildings and elegant cafés.", it: "Il cuore di Venezia, circondato da edifici storici ed eleganti caffè." }
            },
            {
                name: { en: "St. Mark's Basilica", it: "Basilica di San Marco" },
                description: { en: "A magnificent church famous for its golden mosaics and Byzantine architecture.", it: "Una magnifica basilica famosa per i suoi mosaici dorati e l'architettura bizantina." }
            },
            {
                name: { en: "Rialto Bridge", it: "Ponte di Rialto" },
                description: { en: "The most famous bridge across the Grand Canal and a symbol of Venice.", it: "Il ponte più famoso sul Canal Grande e uno dei simboli di Venezia." }
            },
            {
                name: { en: "Grand Canal", it: "Canal Grande" },
                description: { en: "The city's main waterway, lined with beautiful historic palaces.", it: "La principale via d'acqua della città, costeggiata da splendidi palazzi storici." }
            },
            {
                name: { en: "Doge's Palace", it: "Palazzo Ducale" },
                description: { en: "A remarkable Gothic palace that once served as the residence of Venice's rulers.", it: "Uno straordinario palazzo gotico che fu la residenza dei governanti veneziani." }
            },
            {
                name: { en: "Bridge of Sighs", it: "Ponte dei Sospiri" },
                description: { en: "A famous enclosed bridge connecting the Doge's Palace to the historic prisons.", it: "Un famoso ponte chiuso che collega Palazzo Ducale alle antiche prigioni." }
            }
        ]
    },

    florence: {
        image: "../assets/images/Italy/Florencepanorama.jpg",
        name: { en: "Florence", it: "Firenze" },
        subtitle: { en: "The Cradle of the Renaissance", it: "La Culla del Rinascimento" },
        region: { en: "Tuscany", it: "Toscana" },
        type: { en: "Art & Renaissance", it: "Arte e Rinascimento" },
        season: { en: "Spring / Autumn", it: "Primavera / Autunno" },
        description: {
            en: "Florence is the birthplace of the Renaissance and one of Europe's greatest artistic cities. Its museums, historic streets and magnificent architecture preserve the legacy of some of history's greatest artists.",
            it: "Firenze è la culla del Rinascimento e una delle più importanti città artistiche d'Europa. I suoi musei, le strade storiche e la magnifica architettura custodiscono l'eredità di alcuni dei più grandi artisti della storia."
        },
        attractions: [
            {
                name: { en: "Florence Cathedral", it: "Duomo di Firenze" },
                description: { en: "The city's iconic cathedral, famous for Brunelleschi's enormous dome.", it: "L'iconica cattedrale della città, famosa per l'enorme cupola del Brunelleschi." }
            },
            {
                name: { en: "Ponte Vecchio", it: "Ponte Vecchio" },
                description: { en: "A historic bridge lined with jewellery shops, crossing the Arno River.", it: "Uno storico ponte sul fiume Arno, caratterizzato da numerose gioiellerie." }
            },
            {
                name: { en: "Uffizi Gallery", it: "Galleria degli Uffizi" },
                description: { en: "One of the world's most important art museums, with masterpieces from the Renaissance.", it: "Uno dei musei d'arte più importanti al mondo, con capolavori del Rinascimento." }
            },
            {
                name: { en: "Piazza della Signoria", it: "Piazza della Signoria" },
                description: { en: "A historic square surrounded by important buildings and sculptures.", it: "Una piazza storica circondata da edifici importanti e sculture." }
            },
            {
                name: { en: "Palazzo Pitti", it: "Palazzo Pitti" },
                description: { en: "A grand Renaissance palace that houses museums and historic collections.", it: "Un grande palazzo rinascimentale che ospita musei e collezioni storiche." }
            },
            {
                name: { en: "Piazzale Michelangelo", it: "Piazzale Michelangelo" },
                description: { en: "A panoramic viewpoint offering spectacular views over Florence.", it: "Un punto panoramico da cui ammirare una vista spettacolare su Firenze." }
            }
        ]
    },

    milan: {
        image: "../assets/images/Italy/Milanpanorama.jpg",
        name: { en: "Milan", it: "Milano" },
        subtitle: { en: "Italy's Capital of Fashion", it: "La Capitale Italiana della Moda" },
        region: { en: "Lombardy", it: "Lombardia" },
        type: { en: "Fashion & Design", it: "Moda e design" },
        season: { en: "Spring / Autumn", it: "Primavera / Autunno" },
        description: {
            en: "Milan is a dynamic city known for fashion, design, business and culture. Alongside its modern skyline, it preserves extraordinary historic monuments and some of Italy's most important artistic treasures.",
            it: "Milano è una città dinamica, conosciuta per la moda, il design, gli affari e la cultura. Accanto al suo moderno skyline conserva straordinari monumenti storici e alcuni dei più importanti tesori artistici d'Italia."
        },
        attractions: [
            {
                name: { en: "Milan Cathedral", it: "Duomo di Milano" },
                description: { en: "A spectacular Gothic cathedral and one of the largest churches in the world.", it: "Una spettacolare cattedrale gotica e una delle chiese più grandi del mondo." }
            },
            {
                name: { en: "Galleria Vittorio Emanuele II", it: "Galleria Vittorio Emanuele II" },
                description: { en: "An elegant 19th-century shopping arcade with a magnificent glass roof.", it: "Un'elegante galleria commerciale dell'Ottocento con una magnifica copertura in vetro." }
            },
            {
                name: { en: "Sforza Castle", it: "Castello Sforzesco" },
                description: { en: "A historic fortress housing museums and important art collections.", it: "Una fortezza storica che ospita musei e importanti collezioni d'arte." }
            },
            {
                name: { en: "The Last Supper", it: "Il Cenacolo" },
                description: { en: "Leonardo da Vinci's world-famous mural, located in Santa Maria delle Grazie.", it: "Il celebre dipinto murale di Leonardo da Vinci, conservato in Santa Maria delle Grazie." }
            },
            {
                name: { en: "Brera District", it: "Quartiere Brera" },
                description: { en: "A charming neighbourhood known for art galleries, cafés and picturesque streets.", it: "Un quartiere affascinante, famoso per le gallerie d'arte, i caffè e le strade caratteristiche." }
            },
            {
                name: { en: "Navigli", it: "Navigli" },
                description: { en: "A lively canal district filled with restaurants, bars and atmospheric streets.", it: "Una vivace zona dei canali ricca di ristoranti, locali e strade suggestive." }
            }
        ]
    },

    naples: {
        image: "../assets/images/Italy/Naplespanorama.jpg",
        name: { en: "Naples", it: "Napoli" },
        subtitle: { en: "The Soul of Southern Italy", it: "L'Anima del Sud Italia" },
        region: { en: "Campania", it: "Campania" },
        type: { en: "History & Tradition", it: "Storia e tradizione" },
        season: { en: "Spring / Autumn", it: "Primavera / Autunno" },
        description: {
            en: "Naples is a vibrant city overlooking the Mediterranean Sea, famous for its history, traditions, food and spectacular surroundings. Its historic centre is a UNESCO World Heritage Site.",
            it: "Napoli è una città vivace affacciata sul Mar Mediterraneo, famosa per la sua storia, le tradizioni, la cucina e i paesaggi spettacolari. Il suo centro storico è Patrimonio Mondiale UNESCO."
        },
        attractions: [
            {
                name: { en: "Mount Vesuvius", it: "Vesuvio" },
                description: { en: "The famous volcano overlooking the Bay of Naples and the surrounding landscape.", it: "Il famoso vulcano che domina il Golfo di Napoli e il paesaggio circostante." }
            },
            {
                name: { en: "Pompeii", it: "Pompei" },
                description: { en: "The extraordinary archaeological city preserved by the eruption of Mount Vesuvius.", it: "La straordinaria città archeologica conservata dall'eruzione del Vesuvio." }
            },
            {
                name: { en: "Naples Cathedral", it: "Duomo di Napoli" },
                description: { en: "An important cathedral dedicated to the city's patron saint, San Gennaro.", it: "Un'importante cattedrale dedicata al patrono della città, San Gennaro." }
            },
            {
                name: { en: "Castel dell'Ovo", it: "Castel dell'Ovo" },
                description: { en: "A historic seaside castle offering beautiful views over the bay.", it: "Un antico castello sul mare che offre splendide viste sul golfo." }
            },
            {
                name: { en: "Spaccanapoli", it: "Spaccanapoli" },
                description: { en: "A famous street running through the heart of Naples' historic centre.", it: "Una famosa strada che attraversa il cuore del centro storico di Napoli." }
            },
            {
                name: { en: "National Archaeological Museum", it: "Museo Archeologico Nazionale" },
                description: { en: "One of the most important archaeological museums in the world.", it: "Uno dei musei archeologici più importanti al mondo." }
            }
        ]
    },

    pisa: {
        image: "../assets/images/Italy/Pisapanorama.jpg",
        name: { en: "Pisa", it: "Pisa" },
        subtitle: { en: "The City of the Leaning Tower", it: "La Città della Torre Pendente" },
        region: { en: "Tuscany", it: "Toscana" },
        type: { en: "History & Architecture", it: "Storia e architettura" },
        season: { en: "Spring / Autumn", it: "Primavera / Autunno" },
        description: {
            en: "Pisa is a historic Tuscan city famous around the world for its Leaning Tower. Its medieval architecture, university atmosphere and beautiful squares make it a fascinating destination.",
            it: "Pisa è una città storica della Toscana, famosa in tutto il mondo per la sua Torre Pendente. L'architettura medievale, l'atmosfera universitaria e le splendide piazze la rendono una destinazione affascinante."
        },
        attractions: [
            {
                name: { en: "Leaning Tower", it: "Torre Pendente" },
                description: { en: "The world-famous bell tower known for its distinctive tilt.", it: "Il campanile famoso in tutto il mondo per la sua caratteristica inclinazione." }
            },
            {
                name: { en: "Piazza dei Miracoli", it: "Piazza dei Miracoli" },
                description: { en: "A monumental square containing some of Pisa's most important buildings.", it: "Una piazza monumentale che ospita alcuni degli edifici più importanti di Pisa." }
            },
            {
                name: { en: "Pisa Cathedral", it: "Duomo di Pisa" },
                description: { en: "A remarkable medieval cathedral showcasing Romanesque architecture.", it: "Una straordinaria cattedrale medievale, esempio di architettura romanica." }
            },
            {
                name: { en: "Baptistery", it: "Battistero" },
                description: { en: "A magnificent circular building located beside the cathedral.", it: "Un magnifico edificio circolare situato accanto alla cattedrale." }
            },
            {
                name: { en: "Piazza dei Cavalieri", it: "Piazza dei Cavalieri" },
                description: { en: "A historic square surrounded by elegant palaces and important monuments.", it: "Una piazza storica circondata da eleganti palazzi e importanti monumenti." }
            },
            {
                name: { en: "Arno River", it: "Fiume Arno" },
                description: { en: "A picturesque riverside area with historic bridges and colourful buildings.", it: "Una suggestiva zona lungo il fiume, con ponti storici ed edifici colorati." }
            }
        ]
    },

    verona: {
        image: "../assets/images/Italy/Veronapanorama.jpg",
        name: { en: "Verona", it: "Verona" },
        subtitle: { en: "The City of Love", it: "La Città dell'Amore" },
        region: { en: "Veneto", it: "Veneto" },
        type: { en: "Romance & History", it: "Romanticismo e storia" },
        season: { en: "Spring / Autumn", it: "Primavera / Autunno" },
        description: {
            en: "Verona is a beautiful historic city known for its Roman monuments, medieval streets and connection to Shakespeare's Romeo and Juliet. Its elegant atmosphere makes it one of northern Italy's most charming destinations.",
            it: "Verona è una splendida città storica, conosciuta per i suoi monumenti romani, le strade medievali e il legame con Romeo e Giulietta di Shakespeare. La sua atmosfera elegante la rende una delle destinazioni più affascinanti del Nord Italia."
        },
        attractions: [
            {
                name: { en: "Verona Arena", it: "Arena di Verona" },
                description: { en: "A remarkably preserved Roman amphitheatre still used for concerts and performances.", it: "Un anfiteatro romano straordinariamente conservato, ancora utilizzato per concerti e spettacoli." }
            },
            {
                name: { en: "Juliet's House", it: "Casa di Giulietta" },
                description: { en: "A historic building associated with the famous Shakespearean love story.", it: "Un edificio storico legato alla celebre storia d'amore di Shakespeare." }
            },
            {
                name: { en: "Piazza delle Erbe", it: "Piazza delle Erbe" },
                description: { en: "A lively historic square surrounded by beautiful buildings and cafés.", it: "Una vivace piazza storica circondata da splendidi edifici e caffè." }
            },
            {
                name: { en: "Piazza Bra", it: "Piazza Bra" },
                description: { en: "One of Verona's largest squares, located beside the Roman Arena.", it: "Una delle piazze più grandi di Verona, situata accanto all'Arena romana." }
            },
            {
                name: { en: "Castelvecchio", it: "Castelvecchio" },
                description: { en: "A medieval castle housing an important art museum.", it: "Un castello medievale che ospita un importante museo d'arte." }
            },
            {
                name: { en: "Ponte Pietra", it: "Ponte Pietra" },
                description: { en: "An ancient Roman bridge crossing the Adige River.", it: "Un antico ponte romano che attraversa il fiume Adige." }
            }
        ]
    },

    bologna: {
        image: "../assets/images/Italy/Bolognapanorama.jpg",
        name: { en: "Bologna", it: "Bologna" },
        subtitle: { en: "The Learned City", it: "La Dotta" },
        region: { en: "Emilia-Romagna", it: "Emilia-Romagna" },
        type: { en: "Food & Culture", it: "Cucina e cultura" },
        season: { en: "Spring / Autumn", it: "Primavera / Autunno" },
        description: {
            en: "Bologna is famous for its medieval towers, extensive porticoes, historic university and outstanding cuisine. It combines a lively atmosphere with centuries of history and tradition.",
            it: "Bologna è famosa per le sue torri medievali, i lunghi portici, la storica università e la straordinaria cucina. Unisce un'atmosfera vivace a secoli di storia e tradizione."
        },
        attractions: [
            {
                name: { en: "Piazza Maggiore", it: "Piazza Maggiore" },
                description: { en: "The main square and historic heart of Bologna.", it: "La piazza principale e il cuore storico di Bologna." }
            },
            {
                name: { en: "Two Towers", it: "Due Torri" },
                description: { en: "The city's famous medieval towers, symbols of Bologna.", it: "Le famose torri medievali, simbolo della città di Bologna." }
            },
            {
                name: { en: "Basilica of San Petronio", it: "Basilica di San Petronio" },
                description: { en: "An impressive church overlooking Piazza Maggiore.", it: "Un'imponente basilica che si affaccia su Piazza Maggiore." }
            },
            {
                name: { en: "Archiginnasio", it: "Archiginnasio" },
                description: { en: "A historic university building with a remarkable anatomical theatre.", it: "Uno storico edificio universitario con un suggestivo teatro anatomico." }
            },
            {
                name: { en: "San Luca Sanctuary", it: "Santuario di San Luca" },
                description: { en: "A hilltop sanctuary overlooking the city, reached by a famous portico.", it: "Un santuario sulla collina che domina la città, raggiungibile attraverso un famoso portico." }
            },
            {
                name: { en: "Santo Stefano Complex", it: "Complesso di Santo Stefano" },
                description: { en: "A group of historic religious buildings known as the Seven Churches.", it: "Un insieme di edifici religiosi storici conosciuto come le Sette Chiese." }
            }
        ]
    },

    turin: {
        image: "../assets/images/Italy/Turinpanorama.jpg",
        name: { en: "Turin", it: "Torino" },
        subtitle: { en: "The Elegant City", it: "La Città Elegante" },
        region: { en: "Piedmont", it: "Piemonte" },
        type: { en: "Culture & Architecture", it: "Cultura e architettura" },
        season: { en: "Spring / Autumn", it: "Primavera / Autunno" },
        description: {
            en: "Turin is an elegant city surrounded by the Alps, famous for its royal palaces, historic cafés, museums and grand squares. It is also an important centre of Italian industry and culture.",
            it: "Torino è un'elegante città circondata dalle Alpi, famosa per i suoi palazzi reali, i caffè storici, i musei e le grandi piazze. È anche un importante centro dell'industria e della cultura italiana."
        },
        attractions: [
            {
                name: { en: "Mole Antonelliana", it: "Mole Antonelliana" },
                description: { en: "The city's iconic landmark, home to the National Museum of Cinema.", it: "L'iconico monumento della città, sede del Museo Nazionale del Cinema." }
            },
            {
                name: { en: "Egyptian Museum", it: "Museo Egizio" },
                description: { en: "One of the world's most important museums dedicated to ancient Egypt.", it: "Uno dei musei più importanti al mondo dedicati all'antico Egitto." }
            },
            {
                name: { en: "Piazza Castello", it: "Piazza Castello" },
                description: { en: "A central square surrounded by historic palaces and important monuments.", it: "Una piazza centrale circondata da palazzi storici e importanti monumenti." }
            },
            {
                name: { en: "Royal Palace", it: "Palazzo Reale" },
                description: { en: "The former residence of the House of Savoy, featuring elegant rooms and gardens.", it: "L'antica residenza dei Savoia, con sale eleganti e giardini." }
            },
            {
                name: { en: "Valentino Park", it: "Parco del Valentino" },
                description: { en: "A beautiful riverside park along the Po, ideal for relaxing and walking.", it: "Un bellissimo parco lungo il Po, ideale per passeggiare e rilassarsi." }
            },
            {
                name: { en: "Basilica of Superga", it: "Basilica di Superga" },
                description: { en: "A hilltop basilica offering panoramic views over Turin and the Alps.", it: "Una basilica sulla collina che offre una vista panoramica su Torino e sulle Alpi." }
            }
        ]
    },

    genoa: {
        image: "../assets/images/Italy/Genoapanorama.jpg",
        name: { en: "Genoa", it: "Genova" },
        subtitle: { en: "The Historic Maritime City", it: "La Storica Città Marinara" },
        region: { en: "Liguria", it: "Liguria" },
        type: { en: "Sea & History", it: "Mare e storia" },
        season: { en: "Spring / Summer", it: "Primavera / Estate" },
        description: {
            en: "Genoa is a historic port city on the Ligurian coast, known for its maritime heritage, narrow old-town streets and impressive palaces. Its harbour and seaside atmosphere make it a distinctive Italian destination.",
            it: "Genova è una storica città portuale della costa ligure, conosciuta per il suo passato marittimo, i vicoli del centro storico e gli splendidi palazzi. Il porto e l'atmosfera di mare la rendono una destinazione italiana particolare."
        },
        attractions: [
            {
                name: { en: "Old Port", it: "Porto Antico" },
                description: { en: "A lively waterfront area with museums, attractions and places to relax.", it: "Una vivace zona sul mare con musei, attrazioni e luoghi dove rilassarsi." }
            },
            {
                name: { en: "Aquarium of Genoa", it: "Acquario di Genova" },
                description: { en: "One of Europe's largest aquariums, featuring marine life from around the world.", it: "Uno dei più grandi acquari d'Europa, con specie marine provenienti da tutto il mondo." }
            },
            {
                name: { en: "Via Garibaldi", it: "Via Garibaldi" },
                description: { en: "A historic street famous for its magnificent Renaissance and Baroque palaces.", it: "Una strada storica famosa per i suoi magnifici palazzi rinascimentali e barocchi." }
            },
            {
                name: { en: "San Lorenzo Cathedral", it: "Cattedrale di San Lorenzo" },
                description: { en: "The city's impressive cathedral, recognisable by its striped marble façade.", it: "L'imponente cattedrale della città, riconoscibile dalla facciata in marmo a fasce." }
            },
            {
                name: { en: "Spianata Castelletto", it: "Spianata Castelletto" },
                description: { en: "A panoramic terrace offering beautiful views over the rooftops and harbour.", it: "Una terrazza panoramica che offre splendide viste sui tetti e sul porto." }
            },
            {
                name: { en: "Boccadasse", it: "Boccadasse" },
                description: { en: "A picturesque fishing village with colourful houses overlooking the sea.", it: "Un pittoresco borgo di pescatori con case colorate affacciate sul mare." }
            }
        ]
    },

    palermo: {
        image: "../assets/images/Italy/Palermopanorama.jpg",
        name: { en: "Palermo", it: "Palermo" },
        subtitle: { en: "The Heart of Sicily", it: "Il Cuore della Sicilia" },
        region: { en: "Sicily", it: "Sicilia" },
        type: { en: "Culture & Tradition", it: "Cultura e tradizione" },
        season: { en: "Spring / Autumn", it: "Primavera / Autunno" },
        description: {
            en: "Palermo is a vibrant Mediterranean city where Arab, Norman and Baroque influences meet. Its historic markets, colourful streets, architecture and food create a unique atmosphere.",
            it: "Palermo è una vivace città mediterranea dove si incontrano influenze arabe, normanne e barocche. I mercati storici, le strade colorate, l'architettura e la cucina creano un'atmosfera unica."
        },
        attractions: [
            {
                name: { en: "Palermo Cathedral", it: "Cattedrale di Palermo" },
                description: { en: "A remarkable cathedral reflecting several centuries of architectural influences.", it: "Una straordinaria cattedrale che riflette diversi secoli di influenze architettoniche." }
            },
            {
                name: { en: "Palace of the Normans", it: "Palazzo dei Normanni" },
                description: { en: "A historic royal palace containing the beautiful Palatine Chapel.", it: "Uno storico palazzo reale che ospita la splendida Cappella Palatina." }
            },
            {
                name: { en: "Quattro Canti", it: "Quattro Canti" },
                description: { en: "An elegant Baroque crossroads in the heart of the historic centre.", it: "Un elegante incrocio barocco nel cuore del centro storico." }
            },
            {
                name: { en: "Teatro Massimo", it: "Teatro Massimo" },
                description: { en: "One of Europe's largest opera houses and a symbol of Palermo.", it: "Uno dei più grandi teatri d'opera d'Europa e simbolo di Palermo." }
            },
            {
                name: { en: "Ballarò Market", it: "Mercato di Ballarò" },
                description: { en: "A traditional street market full of local flavours and lively atmosphere.", it: "Un tradizionale mercato di strada ricco di sapori locali e atmosfera vivace." }
            },
            {
                name: { en: "Mondello Beach", it: "Spiaggia di Mondello" },
                description: { en: "A beautiful seaside area known for its clear water and sandy beach.", it: "Una splendida località balneare conosciuta per l'acqua limpida e la spiaggia sabbiosa." }
            }
        ]
    },

    cagliari: {
        image: "../assets/images/Italy/Cagliaripanorama.jpg",
        name: { en: "Cagliari", it: "Cagliari" },
        subtitle: { en: "The Gateway to Sardinia", it: "La Porta della Sardegna" },
        region: { en: "Sardinia", it: "Sardegna" },
        type: { en: "Sea & Nature", it: "Mare e natura" },
        season: { en: "Spring / Summer", it: "Primavera / Estate" },
        description: {
            en: "Cagliari is the capital of Sardinia, a Mediterranean city overlooking the sea and surrounded by beautiful beaches and natural landscapes. Its historic districts, viewpoints and relaxed atmosphere make it a wonderful destination.",
            it: "Cagliari è il capoluogo della Sardegna, una città mediterranea affacciata sul mare e circondata da splendide spiagge e paesaggi naturali. I suoi quartieri storici, i punti panoramici e l'atmosfera rilassata la rendono una splendida destinazione."
        },
        attractions: [
            {
                name: { en: "Bastion of Saint Remy", it: "Bastione di Saint Remy" },
                description: { en: "A monumental terrace offering panoramic views over the city and the sea.", it: "Una terrazza monumentale che offre una vista panoramica sulla città e sul mare." }
            },
            {
                name: { en: "Castello District", it: "Quartiere Castello" },
                description: { en: "The historic hilltop district, filled with narrow streets and historic buildings.", it: "Lo storico quartiere sulla collina, ricco di vicoli ed edifici storici." }
            },
            {
                name: { en: "Poetto Beach", it: "Spiaggia del Poetto" },
                description: { en: "A long sandy beach popular for swimming, walking and seaside activities.", it: "Una lunga spiaggia sabbiosa, ideale per nuotare, passeggiare e vivere il mare." }
            },
            {
                name: { en: "Cagliari Cathedral", it: "Cattedrale di Cagliari" },
                description: { en: "A historic cathedral located in the heart of the Castello district.", it: "Una cattedrale storica situata nel cuore del quartiere Castello." }
            },
            {
                name: { en: "Molentargius Park", it: "Parco di Molentargius" },
                description: { en: "A protected natural area famous for its wetlands and flamingos.", it: "Un'area naturale protetta famosa per le sue zone umide e i fenicotteri." }
            },
            {
                name: { en: "Roman Amphitheatre", it: "Anfiteatro Romano" },
                description: { en: "An ancient Roman monument partly carved into the rock.", it: "Un antico monumento romano in parte scavato nella roccia." }
            }
        ]
    }
};

/* =========================================
   PAGE INTERFACE / TRANSLATIONS
========================================= */

const destinationInterface = {
    en: {
        home: "Home",
        destinations: "Destinations",
        discover: "Discover",
        heroLabel: "ITALY · TRAVEL GUIDE",
        overview: "THE DESTINATION",
        about: "Discover the city",
        attractions: "PLACES & EXPERIENCES",
        explore: "Explore the best places in this destination",
        back: "BACK TO DESTINATIONS",
        region: "REGION",
        type: "EXPERIENCE",
        season: "BEST TIME TO VISIT"
    },
    it: {
        home: "Home",
        destinations: "Destinazioni",
        discover: "Scopri",
        heroLabel: "ITALIA · GUIDA DI VIAGGIO",
        overview: "LA DESTINAZIONE",
        about: "Scopri la città",
        attractions: "LUOGHI ED ESPERIENZE",
        explore: "Scopri i luoghi più belli di questa destinazione",
        back: "TORNA ALLE DESTINAZIONI",
        region: "REGIONE",
        type: "ESPERIENZA",
        season: "PERIODO MIGLIORE"
    }
};

/* =========================================
   LANGUAGE
========================================= */

function getItalyLanguage() {
    const savedLanguage = localStorage.getItem("italyLanguage");

    return savedLanguage === "it" ? "it" : "en";
}

function setItalyLanguage(language) {
    localStorage.setItem("italyLanguage", language);
    renderDestination();
}

/* =========================================
   RENDER DESTINATION
========================================= */

function renderDestination() {
    const params = new URLSearchParams(window.location.search);
    const cityKey = (params.get("place") || "rome").toLowerCase();
    const city = destinationData[cityKey];

    if (!city) {
        console.error("Destination not found:", cityKey);
        return;
    }

    const language = getItalyLanguage();
    const t = destinationInterface[language];

    document.documentElement.lang = language;
    document.title = `${city.name[language]} | Italy Explore`;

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
        hero.style.backgroundImage = `
            linear-gradient(
                90deg,
                rgba(13, 27, 35, 0.65),
                rgba(13, 27, 35, 0.2)
            ),
            url("${city.image}")
        `;
    }

    /* HERO LABEL */

    const heroLabel = document.querySelector(".destination-hero .destination-label");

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

    const backButton = document.querySelector(".destination-back-button");

    if (backButton) {
        backButton.textContent = `← ${t.back}`;
        backButton.href = "cities.html";
    }

    /* FACT LABELS */

    const factLabels = document.querySelectorAll(".destination-fact span");

    if (factLabels.length >= 3) {
        factLabels[0].textContent = t.region;
        factLabels[1].textContent = t.type;
        factLabels[2].textContent = t.season;
    }

    /* NAVIGATION TRANSLATIONS */

    document.querySelectorAll(".site-nav a").forEach(link => {
        const englishText = link.dataset.en;
        const italianText = link.dataset.it;

        if (language === "it" && italianText) {
            link.textContent = italianText;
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
            setItalyLanguage(this.value);
        };
    }
}

/* =========================================
   INITIALIZE
========================================= */

document.addEventListener("DOMContentLoaded", renderDestination);
