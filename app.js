const gridSize = 4;
const gridElement = document.getElementById("templeGrid");
const suggestionsList = document.getElementById("suggestionsList");

let temple = [];

// Crear grid vacío
function initGrid() {
  temple = [];
  gridElement.innerHTML = "";

  for (let i = 0; i < gridSize * gridSize; i++) {
    const cell = {
      id: i,
      active: false
    };
    temple.push(cell);

    const div = document.createElement("div");
    div.className = "cell";
    div.innerText = "Sala";
    div.onclick = () => toggleCell(i, div);
    gridElement.appendChild(div);
  }
}

// Activar / desactivar sala
function toggleCell(index, div) {
  temple[index].active = !temple[index].active;
  div.classList.toggle("active");
}

// Generar sugerencias simples
function generateSuggestions() {
  const activeCount = temple.filter(c => c.active).length;
  suggestionsList.innerHTML = "";

  if (activeCount === 0) {
    suggestionsList.innerHTML = "<li>Activa algunas salas para empezar.</li>";
    return;
  }

  if (activeCount < 5) {
    suggestionsList.innerHTML += "<li>Conecta más salas para mejorar el templo.</li>";
  }

  if (activeCount >= 5) {
    suggestionsList.innerHTML += "<li>Buen progreso. Considera optimizar hacia moneda o corrupción.</li>";
  }
}

// Compartir layout por URL
function shareLayout() {
  const data = btoa(JSON.stringify(temple.map(c => c.active)));
  const url = `${location.origin}${location.pathname}#t=${data}`;
  navigator.clipboard.writeText(url);
  alert("Layout copiado al portapapeles");
}

// Cargar layout desde URL
function loadFromURL() {
  const hash = location.hash;
  if (!hash.startsWith("#t=")) return;

  try {
    const data = JSON.parse(atob(hash.substring(3)));
    data.forEach((active, i) => {
      if (temple[i]) {
        temple[i].active = active;
        gridElement.children[i].classList.toggle("active", active);
      }
    });
  } catch (e) {}
}

// Eventos
document.getElementById("optimizeBtn").onclick = generateSuggestions;
document.getElementById("shareBtn").onclick = shareLayout;

// Init
initGrid();
loadFromURL();
