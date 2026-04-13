// --- IMPORTANT: REPLACE WITH YOUR GOOGLE APPS SCRIPT WEB APP URL ---
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzOMbGCf9lVQVEpnflcbKffAfqxONslSeRDg3_dIBhboZHCNFGbwfjEBZrldPj3C86n/exec";

// Quiz Questions generated strictly from provided notes
const questions = [
     {
          question: "What is the primary purpose of a SQL Join?",
          options: [
               "To alter the base tables permanently",
               "To retrieve data from two or more tables based on a common column",
               "To create primary and foreign keys automatically",
               "To delete temporary tables"
          ],
          answer: 1,
          explanation: "A SQL Join is a concept that allows us to retrieve data from two or more tables based on a common column between them in a single query."
     },
     {
          question: "How many main types of joins are there in SQL (excluding subtypes)?",
          options: ["3", "4", "5", "7"],
          answer: 2,
          explanation: "There are 5 main types of joins in SQL: Natural, Self, Inner, Outer, and Cross."
     },
     {
          question: "How does a NATURAL JOIN determine which columns to join on?",
          options: [
               "It requires an explicit ON clause.",
               "It looks for columns with the same name and compatible data types in both tables.",
               "It automatically joins based on the primary key of the first table.",
               "It matches the first column of each table regardless of name."
          ],
          answer: 1,
          explanation: "A NATURAL JOIN automatically joins tables based on all columns with the same name in both tables. Only columns with matching names and compatible data types are used."
     },
     {
          question: "Spot the Error: SELECT * FROM employees NATURAL JOIN departments ON employees.id = departments.id;",
          options: [
               "The SELECT * statement is invalid in joins.",
               "You cannot use NATURAL JOIN with the employees table.",
               "You do not need to specify an ON condition with NATURAL JOIN.",
               "The table names must be enclosed in quotes."
          ],
          answer: 2,
          explanation: "No Need for ON Clause: You do not need to specify an ON condition; it's determined automatically."
     },
     {
          question: "What happens if a NATURAL JOIN finds columns with the same name but different data types?",
          options: [
               "It automatically converts the data types and joins them.",
               "It performs a CROSS JOIN instead.",
               "It ignores that column and looks for another.",
               "It will fail and generate an error."
          ],
          answer: 3,
          explanation: "A NATURAL JOIN will fail if the columns with the same name have different data types. The data types must match for a NATURAL JOIN to work."
     },
     {
          question: "Can a NATURAL JOIN execute successfully if there is no foreign key relationship between the tables?",
          options: [
               "No, a foreign key is strictly required for any join.",
               "Yes, as long as there are columns with the same name.",
               "Yes, but only if both tables have the exact same number of rows.",
               "No, it will result in a Cartesian product."
          ],
          answer: 1,
          explanation: "A NATURAL JOIN can still work if the tables have columns with the same name, regardless of foreign key relationships."
     },
     {
          question: "What happens when two tables being joined with a NATURAL JOIN do not share any common column names?",
          options: [
               "It generates an immediate syntax error in all databases.",
               "It automatically joins on the first column of each table.",
               "It behaves like a CROSS JOIN.",
               "It prompts the user to enter a column name."
          ],
          answer: 2,
          explanation: "A NATURAL JOIN behaves like a CROSS JOIN when there are no common columns between the two tables being joined."
     },
     {
          question: "If Table A has 5 rows and Table B has 4 rows, and they have no common columns, how many rows will a NATURAL JOIN return?",
          options: ["9 rows", "20 rows", "1 row", "0 rows"],
          answer: 1,
          explanation: "If there are no common columns, it behaves like a CROSS JOIN. If Table A has m rows and Table B has n rows, the result will have m*n rows. 5 x 4 = 20."
     }
];

// App State
let userData = { firstName: "", email: "" };
let currentQuestionIndex = 0;
let score = 0;
let mistakes = [];

// DOM Elements
const landingPage = document.getElementById('landing-page');
const quizPage = document.getElementById('quiz-page');
const resultPage = document.getElementById('result-page');
const startForm = document.getElementById('start-form');
const questionTracker = document.getElementById('question-tracker');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const feedbackContainer = document.getElementById('feedback-container');
const feedbackText = document.getElementById('feedback-text');
const explanationText = document.getElementById('explanation-text');
const nextBtn = document.getElementById('next-btn');

// Start Quiz Event
startForm.addEventListener('submit', (e) => {
     e.preventDefault();
     userData.firstName = document.getElementById('fname').value.trim();
     userData.email = document.getElementById('email').value.trim();

     landingPage.classList.remove('active');
     quizPage.classList.add('active');
     loadQuestion();
});

// Load Question
function loadQuestion() {
     const q = questions[currentQuestionIndex];
     questionTracker.innerText = `Question ${currentQuestionIndex + 1}/${questions.length}`;
     questionText.innerText = q.question;

     // Reset UI
     optionsContainer.innerHTML = '';
     feedbackContainer.className = 'hidden';

     // Check if it's the last question
     if (currentQuestionIndex === questions.length - 1) {
          nextBtn.innerText = "Finish Quiz & View Results";
          nextBtn.style.backgroundColor = "#28a745"; // Green button for completion
     } else {
          nextBtn.innerText = "Next Question";
          nextBtn.style.backgroundColor = ""; // Default style
     }

     q.options.forEach((opt, index) => {
          const btn = document.createElement('button');
          btn.className = 'option-btn';
          btn.innerText = opt;
          btn.onclick = () => selectOption(index, btn);
          optionsContainer.appendChild(btn);
     });
}

// Handle Answer Selection
function selectOption(selectedIndex, btnElement) {
     const q = questions[currentQuestionIndex];
     const isCorrect = (selectedIndex === q.answer);

     // Disable all options
     const allOptions = document.querySelectorAll('.option-btn');
     allOptions.forEach(btn => btn.disabled = true);

     feedbackContainer.classList.remove('hidden', 'correct-theme', 'wrong-theme');

     if (isCorrect) {
          score++;
          btnElement.classList.add('correct');
          feedbackContainer.classList.add('correct-theme');
          feedbackText.innerText = "✅ Correct!";
          feedbackText.className = "correct-text";
          explanationText.innerText = q.explanation;
          explanationText.classList.remove('hidden');
     } else {
          btnElement.classList.add('wrong');
          feedbackContainer.classList.add('wrong-theme');
          feedbackText.innerText = "❌ Wrong answer";
          feedbackText.className = "wrong-text";
          explanationText.classList.add('hidden');

          // Save mistake for results page
          mistakes.push({
               question: q.question,
               correctAnswer: q.options[q.answer],
               explanation: q.explanation
          });
     }
}

// Next Question Logic
nextBtn.addEventListener('click', () => {
     currentQuestionIndex++;
     if (currentQuestionIndex < questions.length) {
          loadQuestion();
     } else {
          endQuiz();
     }
});

// End Quiz & Show Results
function endQuiz() {
     quizPage.classList.remove('active');
     resultPage.classList.add('active');

     const percentage = Math.round((score / questions.length) * 100);
     document.getElementById('score-display').innerText = `${score}/${questions.length}`;
     document.getElementById('percentage-display').innerText = `${percentage}%`;

     // Render Mistakes
     if (mistakes.length > 0) {
          const mistakesContainer = document.getElementById('mistakes-container');
          const mistakesList = document.getElementById('mistakes-list');
          mistakesContainer.classList.remove('hidden');

          mistakes.forEach(m => {
               const div = document.createElement('div');
               div.className = 'mistake-item';
               div.innerHTML = `
                <h4>${m.question}</h4>
                <p>Correct Answer: <span class="mistake-correct">${m.correctAnswer}</span></p>
                <p><em>${m.explanation}</em></p>
            `;
               mistakesList.appendChild(div);
          });
     }

     // Save Data to Google Sheets the moment this function runs
     saveDataToGoogleSheets(score, percentage);
}

// Save to Google Sheets with Honeypot data
function saveDataToGoogleSheets(score, percentage) {
     if (SCRIPT_URL === "YOUR_WEB_APP_URL_HERE") return;

     const data = {
          firstName: userData.firstName,
          email: userData.email,
          score: score,
          percentage: percentage,
          botField: document.getElementById('bot-check').value // Collect Honeypot
     };

     fetch(SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
               'Content-Type': 'application/json'
          },
          body: JSON.stringify(data)
     }).catch(error => console.error('Error saving data:', error));
}