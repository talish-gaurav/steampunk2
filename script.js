const quizData = [
  {
    question: 'What is a common material used in steampunk art?',
    options: ['Plastic', 'Wood', 'Brass', 'Fabric'],
    answer: 2
  },
  {
    question: 'Which artist is known for their steampunk-inspired illustrations?',
    options: ['H.R. Giger', 'Jules Verne', 'Jim Burns', 'Hayao Miyazaki'],
    answer: 2
  },
  {
    question: 'What is the name of the art style that combines steam-powered machinery with science fiction?',
    options: ['Futurism', 'Steampunk', 'Cyberpunk', 'Industrial Art'],
    answer: 1
  },
  {
    question: 'Which of the following is a common theme in steampunk art?',
    options: ['Space Exploration', 'Medieval Legends', 'Industrial Revolution', 'Fantasy Creatures'],
    answer: 2
  },
  {
    question: 'What is the name of the fictional fuel often used in steampunk stories?',
    options: ['Coal', 'Steamium', 'Ether', 'Oxygen'],
    answer: 2
  },
  {
    question: 'Which author is often credited with influencing the steampunk genre?',
    options: ['Jules Verne', 'H.G. Wells', 'Isaac Asimov', 'Arthur Conan Doyle'],
    answer: 0
  },
];

const quiz = document.getElementById('quiz');
const submitBtn = document.getElementById('submit');
const resultDiv = document.getElementById('result');

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  quiz.innerHTML = `
    <p>${quizData[currentQuestion].question}</p>
    ${quizData[currentQuestion].options.map((option, i) => `
      <input type="radio" name="option" value="${i}">
      <label>${option}</label><br>
    `).join('')}
  `;
}

loadQuestion();

submitBtn.addEventListener('click', () => {
  const selectedOption = document.querySelector('input[name="option"]:checked');
  if (selectedOption && selectedOption.value == quizData[currentQuestion].answer) score++;
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    resultDiv.innerText = `Score: ${score}/${quizData.length}`;
    submitBtn.disabled = true;
  }
});
