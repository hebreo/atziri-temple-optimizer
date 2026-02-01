const gridElement = document.getElementById("templeGrid");
const suggestionsList = document.getElementById("suggestionsList");

// Layout real (~80 nodos)
const TEMPLE_LAYOUT = [
  [0,0,1,1,1,1,1,0,0],
  [0,1,1,1,1,1,1,1,0],
  [1,1,1,1,1,1,1,1,1],
  [1,1,1,1,1,1,1,1,1],
  [1,1,1,1,1,1,1,1,1],
  [1,1,1,1,1,1,1,1,1],
  [1,1,1,1,1,1,1,1,1],
  [0,1,1,1,1,1,1,1,0],
  [0,0,1,1,1,1,1,0,0]
];

// Entrada (abajo centro) y Apex (arriba centro)
const ENTRY = { r: 8, c: 4 };
const APEX = { r: 0, c: 4 };

// Estado del templo
let nodes = [];

// Inicializar nodos
function initTemple() {
  nodes = [];
  gridElement.innerHTML = "";
  gridElement.style.gridTemplateColumns = "repeat(9, 60px)";

  TEMPLE_LAYOUT.forEach((row, r) => {
    row.forEach((exists, c) => {
      const div = document.createElement("div");
      div.className = "cell";

      if (!exists) {
        div.style.visibility = "hidden";
        gridElement.appendChild(div);
        return;
      }

      const node = {
        r, c,
        active: false,
        connected: false,
        type: "EMPTY"
      };

      // Entrada y Apex
      if (r === ENTRY.r && c === ENTRY.c) {
        node.type = "ENTRY";
        node.active = true;
      }
      if (r === APEX.r && c === APEX.c) {
        node.type = "APEX";
        node.active = true;
      }

      div.onclick = () => toggleNode(node);
      nodes.push(node);

      div.dataset.r = r;
      div.dataset.c = c;

      gridElement.appendChild(div);
    });
  });

  updateTemple();
}

// Activar / desactivar nodo normal
function toggleNode(node) {
  if (node.type === "ENTRY" || node.type === "APEX") return;
  node.active = !node.active;
  updateTemple();
}

// Vecinos (4 direcciones)
function getNeighbors(node) {
  return nodes.filter(n =>
    Math.abs(n.r - node.r) + Math.abs(n.c - node.c) === 1
  );
}

// Marcar nodos conectados desde la entrada
function updateConnections() {
  nodes.forEach(n => n.connected = false);

  const start = nodes.find(n => n.type === "ENTRY");
  if (!start) return;

  const queue = [start];
  start.connected = true;

  while (queue.length) {
    const current = queue.shift();
    getNeighbors(current).forEach(n => {
      if (!n.connected && n.active) {
        n.connected = true;
        queue.push(n);
      }
    });
  }
}

// Render visual
function render() {
  document.querySelectorAll(".cell").forEach(div => {
    const r = Number(div.dataset.r);
    const c = Number(div.dataset.c);
    if (isNaN(r)) return;

    const node = nodes.find(n => n.r === r && n.c === c);

    if (node.type === "ENTRY") {
      div.textContent = "Entrada";
      div.style.background = "#1f7a7a";
      return;
    }

    if (node.type === "APEX") {
      div.textContent = "Apex";
      div.style.background = "#7a1f1f";
      return;
    }

    if (!node.active) {
      div.textContent = "";
      div.style.background = "#1a1a1a";
      return;
    }

    div.textContent = "";
    div.style.background = node.connected ? "#1f4f1f" : "#444";
  });
}

// Sugerencias básicas
function renderSuggestions() {
  suggestionsList.innerHTML = "";

  const apex = nodes.find(n => n.type === "APEX");
  if (apex && !apex.connected) {
    suggestionsList.innerHTML += "<li>⚠️ No hay camino al Apex</li>";
  } else {
    suggestionsList.innerHTML += "<li>✅ El Apex está conectado</li>";
  }
}

// Actualizar todo
function updateTemple() {
  updateConnections();
  render();
  renderSuggestions();
}

// Init
initTemple();
