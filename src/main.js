import panzoom from 'panzoom';
import './style.css';

const MAP_URL = '/world-map.svg';

const PLAYERS = [
  { id: 'p1', name: 'Player 1', color: '#ff4d4d', countries: [] }, // Red
  { id: 'p2', name: 'Player 2', color: '#4d4dff', countries: [] }  // Blue
];

// Simple initial allocation for demo purposes
// North America + South America vs Europe + Africa + Asia
const P1_REGIONS = ['us', 'ca', 'mx', 'br', 'ar', 'cl', 'pe', 'co', 've'];
const P2_REGIONS = ['fr', 'gb', 'de', 'ru', 'cn', 'in', 'au', 'za', 'eg'];

async function initGame() {
  const app = document.querySelector('#app');
  app.innerHTML = `
    <div id="game-container">
      <div id="map-container"></div>
      <div id="ui-layer">
        <div class="player-card" style="border-left: 5px solid ${PLAYERS[0].color}">
            <h3>${PLAYERS[0].name}</h3>
            <span id="p1-score">0 Territories</span>
        </div>
        <div class="player-card" style="border-left: 5px solid ${PLAYERS[1].color}">
            <h3>${PLAYERS[1].name}</h3>
            <span id="p2-score">0 Territories</span>
        </div>
      </div>
    </div>
  `;

  const mapContainer = document.querySelector('#map-container');
  
  // Load SVG
  const response = await fetch(MAP_URL);
  const svgText = await response.text();
  mapContainer.innerHTML = svgText;

  const svgElement = mapContainer.querySelector('svg');
  if (!svgElement) return;

  // Make it full size
  svgElement.setAttribute('width', '100%');
  svgElement.setAttribute('height', '100%');

  // Initialize Panzoom
  const pz = panzoom(svgElement, {
    maxZoom: 10,
    minZoom: 0.5,
    bounds: true,
    boundsPadding: 0.1
  });

  // Territory Logic
  const territories = document.querySelectorAll('path, g');
  
  // Setup click handlers and initial coloring
  territories.forEach(el => {
    // Only care about top-level countries (groups or paths with ids)
    const id = el.id || el.parentNode.id;
    if (!id || id === 'world-map') return;

    // Check ownership
    // Note: SVG structure is messy, IDs might be on <g> or <path>. 
    // We prioritize the element that has the ID.
    const countryId = el.id; 
    
    if (countryId) {
       // Assign ownership for demo
       if (P1_REGIONS.includes(countryId)) {
        assignOwner(countryId, PLAYERS[0]);
       } else if (P2_REGIONS.includes(countryId)) {
        assignOwner(countryId, PLAYERS[1]);
       } else {
        // Neutral/Others
        el.style.fill = '#e0e0e0';
        el.style.stroke = '#999';
        el.style.strokeWidth = '0.5px';
       }

       el.addEventListener('click', (e) => {
         console.log('Clicked:', countryId);
         e.stopPropagation(); // Prevent panzoom interference if needed
         // Toggle owner for now (simple debug interaction)
         // In real game this would open a menu
       });
       
       // Hover effect
       el.addEventListener('mouseenter', () => {
         el.style.opacity = '0.8';
         el.style.cursor = 'pointer';
       });
       el.addEventListener('mouseleave', () => {
         el.style.opacity = '1';
       });
    }
  });
  
  updateScores();
}

function assignOwner(countryId, player) {
  const el = document.getElementById(countryId);
  if (el) {
    el.style.fill = player.color;
    el.style.stroke = 'white';
    el.style.strokeWidth = '1px';
    
    // Add to player list if not exists
    if (!player.countries.includes(countryId)) {
        player.countries.push(countryId);
    }
  }
}

function updateScores() {
    document.getElementById('p1-score').innerText = `${PLAYERS[0].countries.length} Territories`;
    document.getElementById('p2-score').innerText = `${PLAYERS[1].countries.length} Territories`;
}

initGame();
