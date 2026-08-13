// ============ ЛОГИКА ИГРЫ ============

async function startGame() {
  STATE.score = 0;
  STATE.currentQuestion = 0;
  updateScore();

  document.getElementById("player-info").textContent =
    STATE.mode === "multi"
      ? `${STATE.playerName} | Команда: ${STATE.teamName}`
      : STATE.playerName;

  showScreen("screen-game");

  STATE.questions = await fetchQuestions();
  showQuestion();
}

function showQuestion() {
  const q = STATE.questions[STATE.currentQuestion];

  document.getElementById("question-text").textContent = q.question;
  document.getElementById("progress").textContent =
    `Вопрос ${STATE.currentQuestion + 1} / ${STATE.questions.length}`;

  const answersBox = document.getElementById("answers");
  answersBox.innerHTML = "";

  q.answers.forEach((answer, index) => {
    const btn = document.createElement("button");
    btn.className = "btn btn-answer";
    btn.textContent = answer;
    btn.onclick = () => handleAnswer(index);
    answersBox.appendChild(btn);
  });

  startTimer();
}

// ---------- ТАЙМЕР ----------
function startTimer() {
  STATE.timeLeft = CONFIG.TIME_PER_QUESTION;
  updateTimerUI();

  STATE.timerId = setInterval(() => {
    STATE.timeLeft--;
    updateTimerUI();

    if (STATE.timeLeft <= 0) {
      stopTimer();
      handleAnswer(-1); // время вышло — засчитываем как неверный ответ
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(STATE.timerId);
}

function updateTimerUI() {
  document.getElementById("timer-text").textContent = STATE.timeLeft;
  const percent = (STATE.timeLeft / CONFIG.TIME_PER_QUESTION) * 100;
  const bar = document.getElementById("timer-bar");
  bar.style.width = percent + "%";
  bar.classList.toggle("timer-danger", STATE.timeLeft <= 5);
}

// ---------- БАЛЛЫ ЗА СКОРОСТЬ ----------
// Чем больше времени осталось — тем больше баллов
function calculatePoints() {
  const ratio = STATE.timeLeft / CONFIG.TIME_PER_QUESTION; // 0..1
  return Math.round(
    CONFIG.MIN_POINTS + (CONFIG.MAX_POINTS - CONFIG.MIN_POINTS) * ratio
  );
}

// ---------- ОБРАБОТКА ОТВЕТА ----------
function handleAnswer(selectedIndex) {
  stopTimer();
  const q = STATE.questions[STATE.currentQuestion];
  const buttons = document.querySelectorAll(".btn-answer");
  buttons.forEach(b => (b.disabled = true));

  if (selectedIndex === q.correct) {
    const points = calculatePoints();
    STATE.score += points;
    updateScore();
    buttons[selectedIndex].classList.add("correct");
    showPointsPopup(`+${points}`);
  } else {
    if (selectedIndex >= 0) buttons[selectedIndex].classList.add("wrong");
    buttons[q.correct]?.classList.add("correct");
  }

  // Переход к следующему вопросу
  setTimeout(() => {
    STATE.currentQuestion++;
    if (STATE.currentQuestion < STATE.questions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1500);
}

function updateScore() {
  document.getElementById("score").textContent = `Баллы: ${STATE.score}`;
}

function showPointsPopup(text) {
  const popup = document.createElement("div");
  popup.className = "points-popup";
  popup.textContent = text;
  document.getElementById("screen-game").appendChild(popup);
  setTimeout(() => popup.remove(), 1000);
}

// ---------- РЕЗУЛЬТАТЫ ----------
function showResults() {
  showScreen("screen-results");

  document.getElementById("results-info").innerHTML = `
    <p><b>${STATE.playerName}</b>
       ${STATE.mode === "multi" ? `(команда «${STATE.teamName}»)` : ""}</p>
    <p class="final-score">Итоговый счёт: ${STATE.score}</p>
  `;

  saveResult();
  renderLeaderboard();
}

// Локальная таблица лидеров (позже можно заменить на сервер)
function saveResult() {
  const results = JSON.parse(localStorage.getItem("quizResults") || "[]");
  results.push({
    name: STATE.playerName,
    team: STATE.teamName || null,
    score: STATE.score,
    date: new Date().toISOString(),
  });
  results.sort((a, b) => b.score - a.score);
  localStorage.setItem("quizResults", JSON.stringify(results.slice(0, 10)));
}

function renderLeaderboard() {
  const results = JSON.parse(localStorage.getItem("quizResults") || "[]");
  document.getElementById("leaderboard").innerHTML =
    "<h3>Таблица лидеров</h3>" +
    results.map((r, i) =>
      `<div class="lb-row">${i + 1}. ${r.name}${r.team ? ` [${r.team}]` : ""} — ${r.score}</div>`
    ).join("");
}