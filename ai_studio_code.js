// Variable to store the game data globally
let gamesData = [];

/**
 * Fetches the games list from the local JSON file.
 * This runs as soon as the page loads.
 */
async function loadGames() {
    try {
        const response = await fetch('games.json');
        
        // Check if the file exists and is readable
        if (!response.ok) {
            throw new Error("Could not find games.json file");
        }

        gamesData = await response.json();
        displayGames(gamesData);
    } catch (error) {
        console.error("Error loading games:", error);
        document.getElementById('gameGrid').innerHTML = "<p>Error loading games. Please ensure you are running this on a web server.</p>";
    }
}

/**
 * Creates the HTML for each game card and adds it to the page.
 * @param {Array} games - The array of game objects
 */
function displayGames(games) {
    const grid = document.getElementById('gameGrid');
    
    // Clear the current grid
    grid.innerHTML = '';

    // Loop through the array and create elements
    games.forEach(function(game) {
        const card = document.createElement('div');
        card.className = 'game-card';
        
        // Add image and title to the card
        card.innerHTML = `
            <img src="${game.thumbnail}" alt="${game.title}">
            <p>${game.title}</p>
        `;
        
        // Set the click event to open the game
        card.onclick = function() {
            openGame(game.url, game.title);
        };
        
        grid.appendChild(card);
    });
}

/**
 * Filters the games list based on user input in the search bar.
 */
function filterGames() {
    const searchTerm = document.getElementById('searchBar').value.toLowerCase();
    
    const filtered = gamesData.filter(function(game) {
        return game.title.toLowerCase().includes(searchTerm);
    });
    
    displayGames(filtered);
}

/**
 * Displays the game player overlay and sets the iframe source.
 */
function openGame(url, title) {
    const container = document.getElementById('gameContainer');
    const frame = document.getElementById('gameFrame');
    const titleElement = document.getElementById('currentGameTitle');

    frame.src = url;
    titleElement.innerText = title;
    
    // Show the container
    container.classList.remove('hidden');
    
    // Prevent the background page from scrolling
    document.body.style.overflow = 'hidden';
}

/**
 * Closes the game player and clears the iframe to stop sound/loading.
 */
function closeGame() {
    const container = document.getElementById('gameContainer');
    const frame = document.getElementById('gameFrame');
    
    // Clear source to stop the game from running in the background
    frame.src = ''; 
    
    // Hide the container
    container.classList.add('hidden');
    
    // Re-enable page scrolling
    document.body.style.overflow = 'auto';
}

// Initialize the app by loading the JSON
loadGames();