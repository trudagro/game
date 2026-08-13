// ============ ЗАПРОСЫ К GPTUNNEL ============

async function fetchQuestions() {
  const prompt = `Сгенерируй ${CONFIG.QUESTIONS_COUNT} вопросов для квиза.
Ответ верни СТРОГО в формате JSON-массива без пояснений:
[{"question": "текст вопроса", "answers": ["A", "B", "C", "D"], "correct": 0}]
где correct — индекс правильного ответа.`;

  try {
    const response = await fetch(CONFIG.GPTUNNEL_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${CONFIG.GPTUNNEL_API_KEY}`,
      },
      body: JSON.stringify({
        model: CONFIG.MODEL,
        messages: [
          { role: "system", content: "Ты генератор вопросов для квиза. Отвечай только валидным JSON." },
          { role: "user", content: prompt },
        ],
        temperature: 0.8,
      }),
    });

    const data = await response.json();
    const text = data.choices[0].message.content;

    // Вырезаем JSON на случай, если модель добавила лишний текст
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    return JSON.parse(jsonMatch[0]);

  } catch (err) {
    console.error("Ошибка GPTunnel:", err);
    // Запасные вопросы, если API недоступен
    return getFallbackQuestions();
  }
}

function getFallbackQuestions() {
  return [
    {
      question: "Какой среднесуточный надой у нашей рекордистки коровы по имени Медаль? подсказка: на информационной доске у входа.",
      answers: ["40","60","80","70"],
      correct: 2,
    },
    {
      question: "Найди на территории скульптуру Быка, посчитай сколько шагов потребуется что бы обойти его вокруг",
      answers: ["44", "51", "67", "43"],
      correct: 2,
    },
    {
      question: "Посчитай сколько деревьев растёт на территории Центра досуга?",
      answers: ["10", "15", "26", "48"],
      correct: 1,
    },
    {
      question: "Какой адрес у здания центра Культуры? Поторопись у тебя всего одна минута!",
      answers: ["Советская 41", "Ленина 7", "Мира 17", "Молодежная 9"],
      correct: 0,
    },
    {
      question: "Посчитай сколько входов и выходов в центре досуга",
      answers: ["2", "1", "3", "4"],
      correct: 0,
    },
    {
      question: "Какой праздник ежегодно проходит 1го июня?",
      answers: ["День молока и день защиты детей", "День России", "День Ивана Купала", "День семьи любви и верности"],
      correct: 0,
    },
    {
      question: "Сколько весит средняя корова голштинской породы?",
      answers: ["650кг", "450кг", "890кг", "350кг"],
      correct: 0,
    },
    {
      question: "Сколько времени от рождения нужно корове что бы она начала давать молоко?",
      answers: ["1 год", "2 года", "1,5 года", "6 месяцев"],
      correct: 1,
    },
    {
      question: "Корова даёт 40 л молока в день. Сколько дадут 4 коровы за 3 дня?",
      answers: ["450 л", "340 л", "590 л", "480 л"],
      correct: 3,
    },
    {
      question: "Возвращайся к еноту за результатом! Что написано у него на кепке?",
      answers: ["Спасибо!", "Труд", "Федя", "Николай Борисович"],
      correct: 3,
    },
    // ... добавьте ещё резервных вопросов
  ];
}
