// ✅ Scoreboard system
let totalScore = 0;
function updateScore(points) {
  totalScore += points;
  document.getElementById("scoreboard").innerHTML = "🏆 Total Score: " + totalScore;
}

// ✅ Trivia Quiz (sample 10 Qs, expand to 50)
const quiz = [
  { q: "Which planet is known as the Red Planet?", options: {A: "Earth", B: "Mars", C: "Jupiter", D: "Venus"}, answer: "B" },
  { q: "Who wrote the Harry Potter series?", options: {A: "J.K. Rowling", B: "C.S. Lewis", C: "Tolkien", D: "George R.R. Martin"}, answer: "A" },
  { q: "What is the capital of Japan?", options: {A: "Seoul", B: "Beijing", C: "Tokyo", D: "Bangkok"}, answer: "C" },
  { q: "Which gas do plants absorb during photosynthesis?", options: {A: "Oxygen", B: "Carbon Dioxide", C: "Nitrogen", D: "Hydrogen"}, answer: "B" },
  { q: "What is the largest mammal in the world?", options: {A: "Elephant", B: "Blue Whale", C: "Giraffe", D: "Shark"}, answer: "B" },
  { q: "Which sport uses the term 'LBW'?", options: {A: "Football", B: "Cricket", C: "Tennis", D: "Hockey"}, answer: "B" },
  { q: "Who is known as the Father of Computers?", options: {A: "Charles Babbage", B: "Alan Turing", C: "Bill Gates", D: "Steve Jobs"}, answer: "A" },
  { q: "Which country invented pizza?", options: {A: "France", B: "Italy", C: "USA", D: "Spain"}, answer: "B" },
  { q: "Which element has the chemical symbol 'O'?", options: {A: "Oxygen", B: "Gold", C: "Iron", D: "Silver"}, answer: "A" },
  { q: "Which game features the character 'Mario'?", options: {A: "Sonic", B: "Mario Bros", C: "Zelda", D: "Pac-Man"}, answer: "B" }
  // 👉 expand this list to 50 questions
];

let currentQ = 0;
function startTrivia() {
  document.getElementById("gameArea").innerHTML = `
    <h2>Trivia Quiz</h2>
    <p id="question"></p>
    <button onclick="checkAnswer('A')" id="optionA"></button>
    <button onclick="checkAnswer('B')" id="optionB"></button>
    <button onclick="checkAnswer('C')" id="optionC"></button>
    <button onclick="checkAnswer('D')" id="optionD"></button>
    <div id="result"></div>
  `;
  loadQuestion();
}
function loadQuestion() {
  let q = quiz[currentQ];
  document.getElementById("question").innerHTML = q.q;
  document.getElementById("optionA").innerHTML = q.options.A;
  document.getElementById("optionB").innerHTML = q.options.B;
  document.getElementById("optionC").innerHTML = q.options.C;
  document.getElementById("optionD").innerHTML = q.options.D;
}
function checkAnswer(choice) {
  let q = quiz[currentQ];
  if (choice === q.answer) {
    document.getElementById("result").innerHTML = "✅ Correct!";
    updateScore(10);
  } else {
    document.getElementById("result").innerHTML = "❌ Wrong!";
  }
  currentQ = (currentQ + 1) % quiz.length;
  setTimeout(loadQuestion, 1000);
}

// ✅ Word Effect
function startWordEffect() {
  document.getElementById("gameArea").innerHTML = `
    <h2>Word Effect</h2>
    <input id="wordBox" placeholder="Type a word">
    <button onclick="checkWord()">Check</button>
    <div id="effect"></div>
  `;
}
function checkWord() {
  const word = document.getElementById("wordBox").value.toLowerCase();
  const effectDiv = document.getElementById("effect");

  const effects = {
    holi: { text: "🎉 Color Splash!", color: "magenta", bg: "#ffccff" },
    fire: { text: "🔥 Burning Hot!", color: "red", bg: "#330000" },
    water: { text: "💧 Splash!", color: "blue", bg: "#003366" },
    dragon: { text: "🐉 Roar!", color: "green", bg: "#002200" },
    rainbow: { text: "🌈 Shine!", color: "orange", bg: "#332200" },
    sun: { text: "☀️ Daylight Power!", color: "gold", bg: "#333300" },
    moon: { text: "🌙 Night Magic!", color: "silver", bg: "#222233" },
    love: { text: "❤️ Heart Glow!", color: "pink", bg: "#330033" }
    // 👉 add more words with text + color + bg
  };

  if (effects[word]) {
    effectDiv.innerHTML = effects[word].text;
    effectDiv.style.color = effects[word].color;
    effectDiv.style.backgroundColor = effects[word].bg;
    effectDiv.style.fontSize = "26px";
    effectDiv.style.fontWeight = "bold";
    effectDiv.style.padding = "10px";
    effectDiv.style.borderRadius = "8px";
    effectDiv.style.boxShadow = `0 0 20px ${effects[word].color}`; // glow effect
  } else {
    effectDiv.innerHTML = "❌ No effect found!";
    effectDiv.style.color = "white";
    effectDiv.style.backgroundColor = "transparent";
    effectDiv.style.boxShadow = "none";
  }
}

// ✅ Click Challenge
function startClickChallenge() {
  document.getElementById("gameArea").innerHTML = `
    <h2>Click Challenge</h2>
    <p>Click the button as many times as you can in 10 seconds!</p>
    <button id="clickBtn">Click Me!</button>
    <div id="clickResult"></div>
  `;
  let clicks = 0;
  let btn = document.getElementById("clickBtn");
  btn.onclick = () => clicks++;
  setTimeout(() => {
    document.getElementById("clickResult").innerHTML = `You clicked ${clicks} times!`;
    updateScore(clicks);
  }, 10000);
}

// ✅ Rock Paper Scissors
function startRPS() {
  document.getElementById("gameArea").innerHTML = `
    <h2>Rock Paper Scissors</h2>
    <button onclick="playRPS('rock')">Rock</button>
    <button onclick="playRPS('paper')">Paper</button>
    <button onclick="playRPS('scissors')">Scissors</button>
    <div id="rpsResult"></div>
  `;
}
function playRPS(player) {
  const choices = ["rock", "paper", "scissors"];
  const computer = choices[Math.floor(Math.random() * 3)];
  let result = "";
  if (player === computer) {
    result = "🤝 It's a tie!";
  } else if (
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper")
  ) {
    result = "✅ You win!";
    updateScore(10);
  } else {
    result = "❌ You lose!";
  }
  document.getElementById("rpsResult").innerHTML = `You: ${player} | Computer: ${computer} → ${result}`;
}
