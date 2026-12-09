
const games = [

    {
        name: "Fortnite",
        price: "0",
        image: "kepek/FN.png",
        category: "Battle Royale",
        description: "A Fortnite egy ingyenesen játszható Battle Royale játék, amelyben játékosok százai küzdenek egymással. Gyűjts felszereléseket, építs, harcolj, és próbálj te lenni az utolsó túlélő! Fedezd fel a folyamatosan változó világot és játssz barátaiddal.",
        developer: "Epic Games",
        publisher: "Epic Games",
        releaseDate: "2017. július 25.",
        genre: "Battle Royale / Survival",
        platform: ["PC", "PlayStation", "Xbox", "Nintendo Switch", "Mobile"],
        rating: 9.0,
        buyLink: ""
    },

    {
        name: "Call of Duty: Modern Warfare",
        price: "23990",
        image: "kepek/COD.avif",
        category: "FPS / Action",
        description: "A Call of Duty: Modern Warfare egy intenzív katonai FPS játék, amely filmszerű történettel és izgalmas többjátékos módokkal vár. Vegyél részt modern hadviselésben, teljesíts küldetéseket és küzdj meg más játékosokkal.",
        developer: "Infinity Ward",
        publisher: "Activision",
        releaseDate: "2019. október 25.",
        genre: "FPS / Action",
        platform: ["PC", "PlayStation", "Xbox"],
        rating: 8.5,
        buyLink: ""
    },

    {
        name: "Counter-Strike 2",
        price: "0",
        image: "kepek/CS2.webp",
        category: "Tactical FPS",
        description: "A Counter-Strike 2 egy kompetitív taktikai lövöldözős játék, ahol két csapat, a terroristák és a terrorelhárítók csapnak össze. Dolgozz össze a csapattársaiddal, fejleszd a célzásodat és bizonyíts a rangsorolt mérkőzéseken!",
        developer: "Valve",
        publisher: "Valve",
        releaseDate: "2023. szeptember 27.",
        genre: "Tactical FPS",
        platform: ["PC"],
        rating: 9.0,
        buyLink: ""
    },

    {
        name: "Valorant",
        price: "0",
        image: "kepek/VALORANT.png",
        category: "Tactical FPS",
        description: "A VALORANT egy ingyenes, kompetitív taktikai FPS játék. Válassz az egyedi képességekkel rendelkező ügynökök közül, dolgozz együtt a csapatoddal, és győzd le az ellenfeleket precíz lövésekkel és stratégiával.",
        developer: "Riot Games",
        publisher: "Riot Games",
        releaseDate: "2020. június 2.",
        genre: "Tactical FPS",
        platform: ["PC", "PlayStation 5", "Xbox Series X/S"],
        rating: 9.0,
        buyLink: ""
    },

    {
        name: "Minecraft",
        price: "10990",
        image: "kepek/MC.webp",
        category: "Sandbox / Survival",
        description: "A Minecraft egy végtelen lehetőségeket kínáló sandbox játék. Fedezz fel hatalmas világokat, bányássz nyersanyagokat, építs különleges építményeket és próbálj túlélni a veszélyes szörnyek között. Játszhatsz egyedül vagy barátaiddal.",
        developer: "Mojang Studios",
        publisher: "Mojang Studios",
        releaseDate: "2011. november 18.",
        genre: "Sandbox / Survival",
        platform: ["PC", "PlayStation", "Xbox", "Nintendo Switch", "Mobile"],
        rating: 9.5,
        buyLink: ""
    },

    {
        name: "Grand Theft Auto V",
        price: "5900",
        image: "kepek/GTA5.png",
        category: "Open World / Action",
        description: "A Grand Theft Auto V Los Santos hatalmas, nyitott világába kalauzol el. Kövesd három különböző főszereplő történetét, hajts végre izgalmas küldetéseket, fedezd fel a várost, és próbáld ki a GTA Online többjátékos világát.",
        developer: "Rockstar North",
        publisher: "Rockstar Games",
        releaseDate: "2013. szeptember 17.",
        genre: "Open World / Action",
        platform: ["PC", "PlayStation", "Xbox"],
        rating: 9.5,
        buyLink: ""
    },

    {
        name: "Rocket League",
        price: "0",
        image: "kepek/RL.png",
        category: "Sports / Racing",
        description: "A Rocket League egy különleges játék, amelyben rakétahajtású autókkal focizhatsz. Használj látványos trükköket, hajts végre légi manővereket és szerezz gólokat az ellenfél kapujába. Versenyezz egyedül vagy csapatban!",
        developer: "Psyonix",
        publisher: "Psyonix",
        releaseDate: "2015. július 7.",
        genre: "Sports / Racing",
        platform: ["PC", "PlayStation", "Xbox", "Nintendo Switch"],
        rating: 9.0,
        buyLink: ""
    },

    {
        name: "Apex Legends",
        price: "0",
        image: "kepek/APEX.jpg",
        category: "Battle Royale / FPS",
        description: "Az Apex Legends egy ingyenes, pörgős Battle Royale játék, ahol különleges képességekkel rendelkező karakterek csapnak össze. Válaszd ki a saját Legendádat, alakíts csapatot, és küzdj meg a győzelemért egy folyamatosan változó arénában.",
        developer: "Respawn Entertainment",
        publisher: "Electronic Arts",
        releaseDate: "2019. február 4.",
        genre: "Battle Royale / Hero Shooter",
        platform: ["PC", "PlayStation", "Xbox", "Nintendo Switch"],
        rating: 9.0,
        buyLink: ""
    },

    {
        name: "The Sims 4",
        price: "0",
        image: "kepek/SIMS4.png",
        category: "Simulation",
        description: "A The Sims 4 egy életszimulációs játék, ahol saját karaktereket hozhatsz létre, házakat építhetsz és irányíthatod a virtuális szereplők életét. Alakíts ki kapcsolatokat, építs karriert és teremtsd meg a saját történetedet!",
        developer: "Maxis",
        publisher: "Electronic Arts",
        releaseDate: "2014. szeptember 2.",
        genre: "Life Simulation",
        platform: ["PC", "PlayStation", "Xbox"],
        rating: 8.5,
        buyLink: ""
    },

    {
        name: "PUBG: Battlegrounds",
        price: "0",
        image: "kepek/PUBG.png",
        category: "Battle Royale",
        description: "A PUBG: Battlegrounds egy izgalmas Battle Royale játék, ahol egy hatalmas pályán kell túlélned a többi játékossal szemben. Gyűjts fegyvereket és felszereléseket, tervezz taktikát, és maradj életben, amíg te nem leszel az utolsó túlélő.",
        developer: "PUBG Studios",
        publisher: "KRAFTON",
        releaseDate: "2017. december 21.",
        genre: "Battle Royale / Survival",
        platform: ["PC", "PlayStation", "Xbox"],
        rating: 8.5,
        buyLink: ""
    },

    {
        name: "Fall Guys",
        price: "0",
        image: "kepek/FALLGUYS.png",
        category: "Party / Platformer",
        description: "A Fall Guys egy vidám, többjátékos party játék, ahol színes kis karakterek versenyeznek egymással őrült akadálypályákon. Ugorj, fuss, kerüld el a csapdákat, és próbálj elsőként célba érni, hogy továbbjuss a következő körbe!",
        developer: "Mediatonic",
        publisher: "Epic Games",
        releaseDate: "2020. augusztus 4.",
        genre: "Party / Platformer",
        platform: ["PC", "PlayStation", "Xbox", "Nintendo Switch"],
        rating: 8.5,
        buyLink: ""
    }

];


function slugify(name) {
    return name
        .toLocaleLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replaceAll(" ", "-")
        .replaceAll(":", "");
}


window.games = games;
window.slugify = slugify;