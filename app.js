const STORAGE_KEY = "wordspring-daily-state-v1";
const DAILY_LEVELS = window.WORDSPRING_DATA.DAILY_LEVEL_ORDER;
const VOCAB_WORDS = window.WORDSPRING_DATA.WORD_BANK;
const WORDS_BY_ID = Object.fromEntries(VOCAB_WORDS.map((word) => [word.id, word]));

const elements = {
  todayDate: document.querySelector("#todayDate"),
  todaySummary: document.querySelector("#todaySummary"),
  statsGrid: document.querySelector("#statsGrid"),
  lessonStatus: document.querySelector("#lessonStatus"),
  lessonCards: document.querySelector("#lessonCards"),
  completeLessonBtn: document.querySelector("#completeLessonBtn"),
  quizStatus: document.querySelector("#quizStatus"),
  quizForm: document.querySelector("#quizForm"),
  quizFeedback: document.querySelector("#quizFeedback"),
  trackerSummary: document.querySelector("#trackerSummary"),
  trackedWords: document.querySelector("#trackedWords"),
  historyList: document.querySelector("#historyList"),
  resetProgressBtn: document.querySelector("#resetProgressBtn"),
};

let state = loadState();
let todayKey = getDateKey(new Date());
let todaySession = ensureTodaySession();

elements.completeLessonBtn.addEventListener("click", markLessonComplete);
elements.quizForm.addEventListener("submit", handleQuizSubmit);
elements.resetProgressBtn.addEventListener("click", resetProgress);
document.addEventListener("click", handleSpeakClick);

render();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return createEmptyState();
    }

    const parsed = JSON.parse(raw);
    return {
      sessions: parsed.sessions ?? {},
      wordProgress: parsed.wordProgress ?? {},
    };
  } catch {
    return createEmptyState();
  }
}

function createEmptyState() {
  return {
    sessions: {},
    wordProgress: {},
  };
}

function createWordProgress() {
  return {
    introducedOn: null,
    lessonCount: 0,
    quizCount: 0,
    correctCount: 0,
    incorrectCount: 0,
    timesScheduled: 0,
    lastSeenDate: null,
    lastScheduledDate: null,
    mastered: false,
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function ensureTodaySession() {
  const existing = state.sessions[todayKey];

  if (existing) {
    return existing;
  }

  const picks = DAILY_LEVELS.map((level) => pickWordForLevel(level));
  const words = picks.map((pick) => pick.word);
  const session = {
    dateKey: todayKey,
    wordIds: words.map((word) => word.id),
    questions: buildQuestions(words, todayKey),
    lessonCompleted: false,
    quizCompleted: false,
    score: null,
    answers: {},
    createdAt: new Date().toISOString(),
    isReviewSet: picks.some((pick) => pick.isReview),
  };

  state.sessions[todayKey] = session;

  words.forEach((word) => {
    const progress = ensureWordProgress(word.id);
    progress.timesScheduled = (progress.timesScheduled ?? 0) + 1;
    progress.lastScheduledDate = todayKey;
    progress.introducedOn ??= todayKey;
  });

  saveState();
  return session;
}

function ensureWordProgress(wordId) {
  state.wordProgress[wordId] ??= createWordProgress();

  return state.wordProgress[wordId];
}

function pickWordForLevel(levelCode) {
  const pool = VOCAB_WORDS.filter((word) => word.level === levelCode);
  const unseen = pool.filter((word) => !state.wordProgress[word.id]?.introducedOn);

  if (unseen.length > 0) {
    const ordered = seededOrder(unseen, `${todayKey}-${levelCode}-fresh`);
    return { word: ordered[0], isReview: false };
  }

  const orderedReview = pool
    .slice()
    .sort((left, right) => compareReviewPriority(left.id, right.id));

  return { word: orderedReview[0], isReview: true };
}

function compareReviewPriority(leftId, rightId) {
  const left = { ...createWordProgress(), ...state.wordProgress[leftId] };
  const right = { ...createWordProgress(), ...state.wordProgress[rightId] };
  const leftAccuracy = getAccuracy(left);
  const rightAccuracy = getAccuracy(right);

  if (Number(left.mastered) !== Number(right.mastered)) {
    return Number(left.mastered) - Number(right.mastered);
  }

  if (leftAccuracy !== rightAccuracy) {
    return leftAccuracy - rightAccuracy;
  }

  if (left.lessonCount !== right.lessonCount) {
    return left.lessonCount - right.lessonCount;
  }

  if (left.lastSeenDate !== right.lastSeenDate) {
    return (left.lastSeenDate ?? "").localeCompare(right.lastSeenDate ?? "");
  }

  return leftId.localeCompare(rightId);
}

function getAccuracy(progress) {
  if (!progress.quizCount) {
    return 0;
  }

  return progress.correctCount / progress.quizCount;
}

function buildQuestions(words, dateKey) {
  return words.map((word) => {
    const distractors = seededOrder(
      VOCAB_WORDS.filter((candidate) => candidate.id !== word.id),
      `${dateKey}-${word.id}-distractors`
    )
      .slice(0, 3)
      .map((candidate) => candidate.meaning);

    return {
      wordId: word.id,
      correctAnswer: word.meaning,
      options: seededOrder(
        [word.meaning, ...distractors],
        `${dateKey}-${word.id}-options`
      ),
    };
  });
}

function markLessonComplete() {
  if (todaySession.lessonCompleted) {
    return;
  }

  todaySession.lessonCompleted = true;

  todaySession.wordIds.forEach((wordId) => {
    const progress = ensureWordProgress(wordId);
    progress.lessonCount += 1;
    progress.lastSeenDate = todayKey;
  });

  saveState();
  render();
}

function handleQuizSubmit(event) {
  event.preventDefault();

  if (!todaySession.lessonCompleted || todaySession.quizCompleted) {
    return;
  }

  const formData = new FormData(elements.quizForm);
  const answers = {};
  let score = 0;

  for (const question of todaySession.questions) {
    const answer = formData.get(question.wordId);

    if (!answer) {
      elements.quizFeedback.textContent =
        "Please answer all 5 questions before submitting the quiz.";
      return;
    }

    answers[question.wordId] = answer;
    const isCorrect = answer === question.correctAnswer;
    const progress = ensureWordProgress(question.wordId);

    progress.quizCount += 1;
    progress.lastSeenDate = todayKey;

    if (isCorrect) {
      score += 1;
      progress.correctCount += 1;
    } else {
      progress.incorrectCount += 1;
    }

    if (!progress.mastered) {
      progress.mastered =
        progress.correctCount >= 2 ||
        (progress.quizCount >= 3 && getAccuracy(progress) >= 0.8);
    }
  }

  todaySession.quizCompleted = true;
  todaySession.score = score;
  todaySession.answers = answers;
  todaySession.submittedAt = new Date().toISOString();

  saveState();
  render();
}

function resetProgress() {
  const shouldReset = window.confirm(
    "Reset all saved lessons, quizzes, and tracked words in this browser?"
  );

  if (!shouldReset) {
    return;
  }

  localStorage.removeItem(STORAGE_KEY);
  state = createEmptyState();
  todayKey = getDateKey(new Date());
  todaySession = ensureTodaySession();
  render();
}

function render() {
  elements.todayDate.textContent = formatDateForHumans(todayKey);
  elements.todaySummary.textContent = todaySession.isReviewSet
    ? "Today's set includes smart review words wherever your built-in new deck has already been used."
    : "Today's lesson includes one fresh word from each English level, from A1 to C1.";

  renderStats();
  renderLesson();
  renderQuiz();
  renderTracker();
  renderHistory();
}

function renderStats() {
  const progressList = Object.values(state.wordProgress);
  const introducedCount = progressList.filter((progress) => progress.introducedOn).length;
  const practicedCount = progressList.filter((progress) => progress.lessonCount > 0).length;
  const masteredCount = progressList.filter((progress) => progress.mastered).length;
  const completedDays = Object.values(state.sessions).filter(
    (session) => session.quizCompleted
  ).length;
  const streak = getQuizStreak();

  const cards = [
    {
      value: introducedCount,
      label: "Words unlocked",
      helper: "Fresh words already assigned to your daily sets",
    },
    {
      value: practicedCount,
      label: "Words practiced",
      helper: "Words you have opened and studied",
    },
    {
      value: masteredCount,
      label: "Words mastered",
      helper: "Words answered correctly across multiple quizzes",
    },
    {
      value: streak,
      label: "Current streak",
      helper: `${completedDays} completed day${completedDays === 1 ? "" : "s"} so far`,
    },
  ];

  elements.statsGrid.innerHTML = cards
    .map(
      (card) => `
        <article class="stat-card">
          <strong>${card.value}</strong>
          <span>${card.label}</span>
          <p>${card.helper}</p>
        </article>
      `
    )
    .join("");
}

function renderLesson() {
  const words = todaySession.wordIds.map((wordId) => WORDS_BY_ID[wordId]);

  elements.lessonStatus.textContent = todaySession.lessonCompleted
    ? "Today's words are marked as studied. You can move to the quiz below."
    : "Read all 5 cards first, then mark the lesson complete to unlock the quiz.";

  elements.lessonCards.innerHTML = words
    .map(
      (word) => `
        <article class="word-card">
          <div class="word-topline">
            <div>
              <h4>${word.word}</h4>
              <div class="pronunciation-row">
                <span class="pronunciation">${word.pronunciation}</span>
                <button
                  class="speak-button"
                  type="button"
                  data-speak="${word.id}"
                  aria-label="Hear pronunciation for ${word.word}"
                >
                  Speak
                </button>
              </div>
              <span class="part-of-speech">${word.partOfSpeech}</span>
            </div>
            <span class="level-pill level-${word.level.toLowerCase()}">${word.level}</span>
          </div>
          <p class="meaning">${word.meaning}</p>
          <div class="example-box">
            <strong>Example sentence</strong>
            <span>${word.example}</span>
          </div>
          <div class="tip-box">
            <strong>Memory tip</strong>
            <span>${word.tip}</span>
          </div>
        </article>
      `
    )
    .join("");

  elements.completeLessonBtn.disabled = todaySession.lessonCompleted;
  elements.completeLessonBtn.textContent = todaySession.lessonCompleted
    ? "Today's lesson completed"
    : "I've studied today's words";
}

function renderQuiz() {
  if (!todaySession.lessonCompleted) {
    elements.quizStatus.textContent =
      "The quiz unlocks after you finish studying today's 5 word cards.";
    elements.quizForm.innerHTML = `
      <div class="empty-state">
        Study first, then come back here for a 5-question multiple-choice quiz.
      </div>
    `;
    elements.quizFeedback.textContent = "";
    return;
  }

  elements.quizStatus.textContent = todaySession.quizCompleted
    ? "Your answers are saved. Come back tomorrow for a new lesson."
    : "Choose the correct meaning for each word and submit your answers.";

  elements.quizForm.innerHTML =
    todaySession.questions
      .map((question, index) => renderQuestion(question, index + 1))
      .join("") +
    `
      <button class="quiz-submit" type="submit" ${
        todaySession.quizCompleted ? "disabled" : ""
      }>
        ${todaySession.quizCompleted ? "Quiz submitted" : "Submit today's quiz"}
      </button>
    `;

  if (!todaySession.quizCompleted) {
    elements.quizFeedback.textContent =
      "A word becomes mastered after repeated correct answers, so review matters too.";
    return;
  }

  const total = todaySession.questions.length;
  elements.quizFeedback.textContent =
    todaySession.score === total
      ? `Perfect score: ${todaySession.score}/${total}. Strong work.`
      : `You scored ${todaySession.score}/${total}. Review today's cards and keep going tomorrow.`;
}

function renderQuestion(question, number) {
  const word = WORDS_BY_ID[question.wordId];
  const savedAnswer = todaySession.answers?.[question.wordId];

  return `
    <div class="question-card">
      <fieldset>
        <legend>
          <h4>${number}. What does "${word.word}" mean?</h4>
        </legend>
        <div class="option-grid">
          ${question.options
            .map((option) => {
              const isCorrect = todaySession.quizCompleted && option === question.correctAnswer;
              const isSelectedWrong =
                todaySession.quizCompleted &&
                savedAnswer === option &&
                savedAnswer !== question.correctAnswer;

              return `
                <label class="quiz-option ${isCorrect ? "is-correct" : ""} ${
                  isSelectedWrong ? "is-selected-wrong" : ""
                }">
                  <input
                    type="radio"
                    name="${question.wordId}"
                    value="${option}"
                    ${savedAnswer === option ? "checked" : ""}
                    ${todaySession.quizCompleted ? "disabled" : ""}
                  />
                  ${option}
                </label>
              `;
            })
            .join("")}
        </div>
      </fieldset>
    </div>
  `;
}

function renderTracker() {
  const introducedWords = Object.entries(state.wordProgress)
    .filter(([, progress]) => progress.introducedOn)
    .map(([wordId, progress]) => ({ word: WORDS_BY_ID[wordId], progress }))
    .sort((left, right) => {
      if (left.progress.introducedOn !== right.progress.introducedOn) {
        return (right.progress.introducedOn ?? "").localeCompare(
          left.progress.introducedOn ?? ""
        );
      }

      return left.word.word.localeCompare(right.word.word);
    });

  if (!introducedWords.length) {
    elements.trackerSummary.textContent =
      "Your tracker will fill up automatically as daily lessons are created.";
    elements.trackedWords.innerHTML = `
      <div class="empty-state">
        No words have been introduced yet.
      </div>
    `;
    return;
  }

  const levelSummary = DAILY_LEVELS.map((levelCode) => {
    const count = introducedWords.filter((item) => item.word.level === levelCode).length;
    return `${levelCode}: ${count}`;
  }).join("  |  ");

  elements.trackerSummary.textContent = `Tracked words by level: ${levelSummary}`;
  elements.trackedWords.innerHTML = introducedWords
    .map(({ word, progress }) => {
      const status = getStatus(progress);
      const accuracy = progress.quizCount
        ? `${Math.round(getAccuracy(progress) * 100)}% quiz accuracy`
        : "Quiz not taken yet";

      return `
        <article class="tracker-row">
          <div class="tracker-topline">
            <div>
              <h4>${word.word}</h4>
              <div class="pronunciation-row">
                <span class="pronunciation">${word.pronunciation}</span>
                <button
                  class="speak-button"
                  type="button"
                  data-speak="${word.id}"
                  aria-label="Hear pronunciation for ${word.word}"
                >
                  Speak
                </button>
              </div>
              <span class="part-of-speech">${word.partOfSpeech}</span>
            </div>
            <span class="level-pill level-${word.level.toLowerCase()}">${word.level}</span>
          </div>
          <p>${word.meaning}</p>
          <div class="tracker-meta">
            <span class="status-pill status-${status.className}">${status.label}</span>
            <span class="meta-pill">${progress.lessonCount} lesson${
              progress.lessonCount === 1 ? "" : "s"
            }</span>
            <span class="meta-pill">${
              progress.quizCount
                ? `${progress.correctCount}/${progress.quizCount} correct`
                : "No quiz yet"
            }</span>
            <span class="meta-pill">${accuracy}</span>
          </div>
        </article>
      `;
    })
    .join("");
}

function getStatus(progress) {
  if (progress.mastered) {
    return { label: "Mastered", className: "mastered" };
  }

  if (progress.lessonCount > 0) {
    return { label: "Learning", className: "learning" };
  }

  return { label: "Queued", className: "queued" };
}

function renderHistory() {
  const sessions = Object.values(state.sessions).sort((left, right) =>
    right.dateKey.localeCompare(left.dateKey)
  );

  if (!sessions.length) {
    elements.historyList.innerHTML = `
      <div class="empty-state">No daily sessions yet.</div>
    `;
    return;
  }

  elements.historyList.innerHTML = sessions
    .slice(0, 10)
    .map((session) => {
      const words = session.wordIds.map((wordId) => WORDS_BY_ID[wordId].word).join(", ");
      const scoreText = session.quizCompleted
        ? `Quiz score: ${session.score}/${session.questions.length}`
        : session.lessonCompleted
          ? "Lesson studied, quiz not submitted"
          : "Lesson opened, not completed yet";

      return `
        <article class="history-row">
          <div class="history-topline">
            <div>
              <h4>${formatDateForHumans(session.dateKey)}</h4>
              <p>${words}</p>
            </div>
            <span class="meta-pill">${session.isReviewSet ? "Review mix" : "Fresh mix"}</span>
          </div>
          <div class="history-meta">
            <span class="meta-pill">${scoreText}</span>
          </div>
        </article>
      `;
    })
    .join("");
}

function handleSpeakClick(event) {
  const button = event.target.closest("[data-speak]");

  if (!button) {
    return;
  }

  speakWord(button.dataset.speak);
}

function speakWord(wordId) {
  const word = WORDS_BY_ID[wordId];

  if (!word || !("speechSynthesis" in window)) {
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(word.word);
  utterance.lang = "en-US";
  utterance.rate = 0.92;
  utterance.pitch = 1;

  window.speechSynthesis.speak(utterance);
}

function getQuizStreak() {
  let streak = 0;
  let cursor = parseDateKey(todayKey);

  if (!state.sessions[todayKey]?.quizCompleted) {
    cursor = addDays(cursor, -1);
  }

  while (true) {
    const key = getDateKey(cursor);
    const session = state.sessions[key];

    if (!session?.quizCompleted) {
      break;
    }

    streak += 1;
    cursor = addDays(cursor, -1);
  }

  return streak;
}

function seededOrder(items, seedText) {
  const copy = items.slice();
  let seed = hashString(seedText);

  for (let index = copy.length - 1; index > 0; index -= 1) {
    seed = nextSeed(seed);
    const swapIndex = seed % (index + 1);
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }

  return copy;
}

function hashString(value) {
  let hash = 2166136261;

  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }

  return hash >>> 0;
}

function nextSeed(seed) {
  return (Math.imul(seed, 1664525) + 1013904223) >>> 0;
}

function getDateKey(date) {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseDateKey(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function addDays(date, amount) {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + amount);
  return copy;
}

function formatDateForHumans(dateKey) {
  return parseDateKey(dateKey).toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
