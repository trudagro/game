// ============ НАВИГАЦИЯ ПО ЭКРАНАМ ============

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// --- Экран 1: выбор режима ---
document.getElementById("btn-single").onclick = () => selectMode("single");
document.getElementById("btn-multi").onclick = () => selectMode("multi");

function selectMode(mode) {
  STATE.mode = mode;
  const teamInput = document.getElementById("input-team");

  if (mode === "multi") {
    teamInput.classList.remove("hidden");
    document.getElementById("name-title").textContent = "Игрок и команда";
  } else {
    teamInput.classList.add("hidden");
    document.getElementById("name-title").textContent = "Представьтесь";
  }
  showScreen("screen-name");
}

// --- Экран 2: имя и команда ---
document.getElementById("btn-back").onclick = () => showScreen("screen-mode");

document.getElementById("btn-start").onclick = () => {
  const name = document.getElementById("input-name").value.trim();
  const team = document.getElementById("input-team").value.trim();

  if (!name) return alert("Введите имя!");
  if (STATE.mode === "multi" && !team) return alert("Введите название команды!");

  STATE.playerName = name;
  STATE.teamName = STATE.mode === "multi" ? team : "";
  startGame();
};

// --- Экран 4: рестарт ---
document.getElementById("btn-restart").onclick = () => showScreen("screen-mode");