
const params = new URLSearchParams(window.location.search);
const slug = params.get("name");

// Slug generálása
function slugify(text) {
    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}

// Játék keresése
const game = games.find(game => slugify(game.name) === slug);

// HTML elemek
const gameContent = document.getElementById("gameContent");
const gameError = document.getElementById("gameError");

if (game) {

    // Oldal címe
    document.title = game.name + " - Gamestore";

    // Alapadatok
    document.getElementById("gameName").textContent = game.name;

    document.getElementById("gameImage").src = game.image;

    document.getElementById("gameImage").alt = game.name;

    document.getElementById("gameDescription").textContent =
        game.description || "No description available.";

        document.getElementById("gamePrice").textContent =
        game.price === "0"
            ? "Free"
            : Number(game.price).toLocaleString("hu-HU") + " Ft";

    // További adatok
    document.getElementById("gameCategory").textContent =
        game.category || "GAME";

    document.getElementById("gameDeveloper").textContent =
        game.developer || "Unknown";

    document.getElementById("gamePublisher").textContent =
        game.publisher || "Unknown";

    document.getElementById("gameRelease").textContent =
        game.releaseDate || "Unknown";

    document.getElementById("gameGenre").textContent =
        game.genre || "Unknown";

    document.getElementById("gamePlatform").textContent =
        Array.isArray(game.platform)
            ? game.platform.join(", ")
            : game.platform || "Unknown";

    document.getElementById("gameRating").textContent =
        game.rating ? game.rating + "/10" : "Not rated";

    // Vásárlás gomb
    document.getElementById("buyBtn").addEventListener("click", () => {
        if (game.buyLink) {
            window.location.href = game.buyLink;
        } else {
            alert("Purchase is currently unavailable!");
        }
    });

    // Kívánságlista gomb
    document.getElementById("wishlistBtn").addEventListener("click", () => {
        alert(game.name + " added to wishlist!");
    });

} else {

    // Ha nincs ilyen játék
    gameContent.hidden = true;
    gameError.hidden = false;

    document.title = "Game not found - Gamestore";
}
