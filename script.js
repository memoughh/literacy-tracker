/* =========================================================
   EVERYDAY SKILLS — LESSON CONTENT & APP LOGIC

   EASY EDITING:
   1. Add or edit lessons in the LESSONS array below.
   2. Each lesson has: id, title, category, icon, description,
      document (HTML), reminder, and exactly 3 questions.
   3. Each question has: question, options, and answer (0-based).
   4. Keep each lesson id unique.
   ========================================================= */

const LESSONS = [
  {
    id: "medicine",
    title: "Reading a medicine label",
    category: "Health information",
    icon: "＋",
    description: "Find important information such as the product name, directions, and expiry date.",
    reminder: "Learning example only: this fictional label is not medical advice. Always follow the instructions on your own medicine package and ask a pharmacist or healthcare professional if anything is unclear.",
    document: `
      <h3>ClearDay — Sample Label</h3>
      <p class="document-subtitle">Fictional over-the-counter product • Example for reading practice</p>
      <div class="document-box">
        <p><strong>Product:</strong> ClearDay Pain Relief (fictional)</p>
        <p><strong>For practice:</strong> Read the directions printed on the package carefully.</p>
        <p><strong>Storage:</strong> Keep in a cool, dry place. Keep out of reach of children.</p>
        <p><strong>Expiry date:</strong> 10 / 2027</p>
        <p><strong>Important:</strong> Ask a pharmacist if you have questions or are unsure whether a product is suitable for you.</p>
      </div>
      <p><strong>On a real label, look for:</strong> the product name, active ingredients, directions, warnings, storage information, and expiry date.</p>`,
    questions: [
      { question: "What is the name of the fictional product?", options: ["ClearDay Pain Relief", "Morning Fresh", "Quick Travel"], answer: 0 },
      { question: "Where does the sample label say to keep the product?", options: ["In direct sunlight", "In a cool, dry place", "Next to a heater"], answer: 1 },
      { question: "What should you do if you are unsure about a real medicine?", options: ["Guess the directions", "Ignore the label", "Ask a pharmacist or healthcare professional"], answer: 2 }
    ]
  },
  {
    id: "bus",
    title: "Understanding a bus schedule",
    category: "Travel",
    icon: "▤",
    description: "Read departure times, stops, and the direction of a bus route.",
    reminder: "This is a fictional timetable. Real bus times and routes can change, so check the operator's latest information before travelling.",
    document: `
      <h3>Route 12 — Sample Bus Timetable</h3>
      <p class="document-subtitle">Monday to Friday • Towards Central Market</p>
      <table>
        <thead><tr><th>Stop</th><th>Departure</th></tr></thead>
        <tbody>
          <tr><td>Oak Street</td><td>08:10</td></tr>
          <tr><td>City Library</td><td>08:18</td></tr>
          <tr><td>General Hospital</td><td>08:27</td></tr>
          <tr><td>Central Market</td><td>08:40</td></tr>
        </tbody>
      </table>
      <div class="document-box"><strong>Service note</strong><p>Times are shown using the 24-hour clock. Please allow extra time for traffic and boarding.</p></div>`,
    questions: [
      { question: "What time does the bus leave City Library?", options: ["08:10", "08:18", "08:27"], answer: 1 },
      { question: "Which stop comes after General Hospital?", options: ["Oak Street", "City Library", "Central Market"], answer: 2 },
      { question: "What does 08:40 mean?", options: ["8:40 in the morning", "8:40 in the evening", "4:08 in the morning"], answer: 0 }
    ]
  },
  {
    id: "metro",
    title: "Reading a metro schedule",
    category: "Travel",
    icon: "M",
    description: "Understand train times, station names, and service notices.",
    reminder: "This is a fictional metro schedule for practice. Always check station signs and current service announcements when travelling.",
    document: `
      <h3>Green Line — Sample Metro Times</h3>
      <p class="document-subtitle">Northbound • Weekday service</p>
      <table>
        <thead><tr><th>Station</th><th>Train time</th></tr></thead>
        <tbody>
          <tr><td>River Park</td><td>09:02</td></tr>
          <tr><td>Museum</td><td>09:06</td></tr>
          <tr><td>University</td><td>09:12</td></tr>
          <tr><td>North Square</td><td>09:19</td></tr>
        </tbody>
      </table>
      <div class="document-box"><strong>Service notice</strong><p>Change at University for the Blue Line. Follow station signs and listen for announcements.</p></div>`,
    questions: [
      { question: "At what time does the train reach the Museum station?", options: ["09:02", "09:06", "09:12"], answer: 1 },
      { question: "At which station can passengers change to the Blue Line?", options: ["River Park", "North Square", "University"], answer: 2 },
      { question: "Which station is listed last?", options: ["North Square", "Museum", "River Park"], answer: 0 }
    ]
  },
  {
    id: "job",
    title: "Understanding a job application",
    category: "Work",
    icon: "▣",
    description: "Recognise common sections in an application form and the information they request.",
    reminder: "This is a fictional practice form. Do not enter real personal information into this learning activity.",
    document: `
      <h3>Bright Corner Café — Sample Application</h3>
      <p class="document-subtitle">Position: Café Assistant • Practice form (no information needs to be submitted)</p>
      <div class="document-box">
        <p><strong>Full name:</strong> Write your first name and family name.</p>
        <p><strong>Contact number:</strong> Write a phone number where the employer can reach you.</p>
        <p><strong>Availability:</strong> Select the days and times you are able to work.</p>
        <p><strong>Experience:</strong> Describe any relevant work, volunteering, or practical experience.</p>
        <p><strong>References:</strong> Provide contact details for people who have agreed to be a reference, if requested.</p>
        <p><strong>Declaration:</strong> Sign and date the form to confirm that the information is accurate.</p>
      </div>`,
    questions: [
      { question: "Which section asks when you are able to work?", options: ["Availability", "Full name", "References"], answer: 0 },
      { question: "What is a reference?", options: ["A work schedule", "A person who can speak about your experience", "Your home address"], answer: 1 },
      { question: "What does the declaration ask you to confirm?", options: ["That you want a day off", "That you have a phone", "That the information is accurate"], answer: 2 }
    ]
  },
  {
    id: "notice",
    title: "Reading an everyday notice",
    category: "Everyday reading",
    icon: "▤",
    description: "Find the main message, date, and action in a short public notice.",
    reminder: "This is a fictional community notice created for reading practice.",
    document: `
      <h3>Community Learning Centre</h3>
      <p class="document-subtitle">Notice to visitors</p>
      <div class="document-box">
        <p><strong>Library room closed on Thursday</strong></p>
        <p>The library room will be closed on Thursday, 14 May, for maintenance.</p>
        <p>Visitors can use the reading room on the first floor from 9:00 to 17:00.</p>
        <p>For help, please speak to the reception desk.</p>
      </div>
      <p><strong>When reading a notice:</strong> look for what is changing, when it happens, and what you can do instead.</p>`,
    questions: [
      { question: "What will be closed?", options: ["The reception desk", "The library room", "The whole building"], answer: 1 },
      { question: "On which day will the room be closed?", options: ["Thursday", "Friday", "Sunday"], answer: 0 },
      { question: "Where can visitors go instead?", options: ["The car park", "The café", "The reading room on the first floor"], answer: 2 }
    ]
  }
];

// Progress is stored only in this browser on this device.
const STORAGE_KEY = "everydaySkillsProgress";
let progress = loadProgress();
let activeLessonId = null;

const lessonList = document.getElementById("lesson-list");
const workspace = document.getElementById("workspace");
const quizForm = document.getElementById("quiz-form");

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { completed: [], attempts: 0, bestScore: null };
  } catch {
    return { completed: [], attempts: 0, bestScore: null };
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function renderDashboard() {
  const completed = progress.completed.length;
  const percent = Math.round((completed / LESSONS.length) * 100);
  document.getElementById("progress-count").textContent = `${completed} of ${LESSONS.length} lessons completed`;
  document.getElementById("progress-percent").textContent = `${percent}%`;
  document.getElementById("progress-fill").style.width = `${percent}%`;
  document.getElementById("progress-bar").setAttribute("aria-valuemax", LESSONS.length);
  document.getElementById("progress-bar").setAttribute("aria-valuenow", completed);
  document.getElementById("completed-stat").textContent = completed;
  document.getElementById("attempts-stat").textContent = progress.attempts;
  document.getElementById("best-stat").textContent = progress.bestScore === null ? "—" : `${progress.bestScore}/3`;
  document.getElementById("progress-message").textContent =
    completed === LESSONS.length ? "Excellent work. You have completed every lesson." :
    completed > 0 ? "Good progress. Choose another lesson when you are ready." :
    "Choose a lesson below to get started.";
}

function renderLessonCards() {
  lessonList.innerHTML = LESSONS.map(lesson => {
    const isDone = progress.completed.includes(lesson.id);
    return `
      <article class="lesson-card">
        <div class="lesson-meta"><span class="lesson-tag">${lesson.category}</span>${isDone ? '<span class="completed-label">✓ Completed</span>' : ""}</div>
        <div class="lesson-icon" aria-hidden="true">${lesson.icon}</div>
        <h3>${lesson.title}</h3>
        <p>${lesson.description}</p>
        <button class="button ${isDone ? "button-quiet" : "button-primary"}" type="button" data-lesson="${lesson.id}">${isDone ? "Try again" : "Start lesson"}</button>
      </article>`;
  }).join("");

  lessonList.querySelectorAll("[data-lesson]").forEach(button => {
    button.addEventListener("click", () => openLesson(button.dataset.lesson));
  });
}

function openLesson(id) {
  const lesson = LESSONS.find(item => item.id === id);
  if (!lesson) return;
  activeLessonId = id;
  document.getElementById("lesson-category").textContent = lesson.category.toUpperCase();
  document.getElementById("lesson-title").textContent = lesson.title;
  document.getElementById("lesson-document").innerHTML = lesson.document;
  document.getElementById("document-reminder").textContent = lesson.reminder;
  document.getElementById("question-list").innerHTML = lesson.questions.map((item, index) => `
    <fieldset class="question">
      <legend>${index + 1}. ${item.question}</legend>
      ${item.options.map((option, optionIndex) => `
        <label class="answer-option">
          <input type="radio" name="question-${index}" value="${optionIndex}" required>
          <span>${option}</span>
        </label>`).join("")}
    </fieldset>`).join("");
  document.getElementById("quiz-result").hidden = true;
  document.getElementById("quiz-result").className = "quiz-result";
  workspace.hidden = false;
  workspace.scrollIntoView({ behavior: "smooth", block: "start" });
}

quizForm.addEventListener("submit", event => {
  event.preventDefault();
  const lesson = LESSONS.find(item => item.id === activeLessonId);
  if (!lesson) return;

  const formData = new FormData(quizForm);
  let score = 0;
  const feedback = lesson.questions.map((item, index) => {
    const selected = Number(formData.get(`question-${index}`));
    const correct = selected === item.answer;
    if (correct) score++;
    return `<li>Question ${index + 1}: ${correct ? "Correct" : `Review this one. Correct answer: ${item.options[item.answer]}.`}</li>`;
  });

  progress.attempts += 1;
  if (progress.bestScore === null || score > progress.bestScore) progress.bestScore = score;
  if (score === 3 && !progress.completed.includes(lesson.id)) progress.completed.push(lesson.id);
  saveProgress();
  renderDashboard();
  renderLessonCards();

  const result = document.getElementById("quiz-result");
  result.className = `quiz-result ${score < 2 ? "needs-review" : ""}`;
  result.innerHTML = `<strong>You scored ${score} out of 3.</strong><ul>${feedback.join("")}</ul><p>${score === 3 ? "Lesson completed. Well done!" : "You can read the document again and try once more."}</p>`;
  result.hidden = false;
  result.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

document.getElementById("close-lesson").addEventListener("click", () => {
  workspace.hidden = true;
  activeLessonId = null;
  document.getElementById("lessons").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("reset-progress").addEventListener("click", () => {
  const confirmed = window.confirm("Reset all saved progress on this device?");
  if (!confirmed) return;
  progress = { completed: [], attempts: 0, bestScore: null };
  saveProgress();
  renderDashboard();
  renderLessonCards();
});

renderDashboard();
renderLessonCards();

document.getElementById("lesson-search").oninput = function() {
  document.querySelectorAll(".lesson-card").forEach(card => {
    card.hidden = !card.textContent.toLowerCase()
      .includes(this.value.toLowerCase());
  });
};

document.getElementById("certificate").hidden =
  completed !== LESSONS.length;