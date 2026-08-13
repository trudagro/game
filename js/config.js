// ============ НАСТРОЙКИ ============
const CONFIG = {
  // GPTunnel API
  GPTUNNEL_API_URL: "https://gptunnel.ru/v1/chat/completions",
  GPTUNNEL_API_KEY: "", // получить на gptunnel.ru
  MODEL: "gpt-4o-mini",

  // Игра
  QUESTIONS_COUNT: 10,       // вопросов за игру
  TIME_PER_QUESTION: 60,     // секунд на вопрос

  // Баллы: чем быстрее ответ — тем больше очков
  MAX_POINTS: 100,           // при мгновенном ответе
  MIN_POINTS: 10,            // при ответе в последнюю секунду
};

// Состояние игры
const STATE = {
  mode: null,        // "single" | "multi"
  playerName: "",
  teamName: "",
  score: 0,
  currentQuestion: 0,
  questions: [],
  timerId: null,
  timeLeft: 0,
};