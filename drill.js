// drill.js — Virtual Disaster Drill Script

// -------------------- Global Variables --------------------
let currentStep = 0;
let score = 0;
let drillStarted = false;
let timer;
let timeRemaining = 0;

const drillSteps = [
  {
    title: "Step 1: Listen to the Alert",
    instruction: "An emergency alert has been issued. Stay calm and listen carefully to instructions.",
    time: 10
  },
  {
    title: "Step 2: Move to a Safe Zone",
    instruction: "Find the nearest safe zone (e.g., open ground or shelter). Avoid panic and help others.",
    time: 15
  },
  {
    title: "Step 3: Perform Safety Check",
    instruction: "Ensure everyone around you is safe. Provide help to those in need.",
    time: 20
  },
  {
    title: "Step 4: Wait for All Clear",
    instruction: "Wait until authorities announce that it’s safe to return.",
    time: 10
  }
];

// -------------------- DOM Elements --------------------
const title = document.getElementById("step-title");
const instruction = document.getElementById("step-instruction");
const timerDisplay = document.getElementById("timer");
const nextButton = document.getElementById("next-btn");
const startButton = document.getElementById("start-btn");
const resultDisplay = document.getElementById("result");

// -------------------- Functions --------------------

// Start the drill
function startDrill() {
  if (drillStarted) return;
  drillStarted = true;
  currentStep = 0;
  score = 0;
  resultDisplay.textContent = "";
  startButton.style.display = "none";
  nextButton.style.display = "inline-block";
  loadStep(currentStep);
}

// Load a step
function loadStep(stepIndex) {
  const step = drillSteps[stepIndex];
  title.textContent = step.title;
  instruction.textContent = step.instruction;
  timeRemaining = step.time;
  timerDisplay.textContent = 'Time: ${timeRemaining}s';

  clearInterval(timer);
  timer = setInterval(() => {
    timeRemaining--;
    timerDisplay.textContent = 'Time: ${timeRemaining}s';
    if (timeRemaining <= 0) {
      clearInterval(timer);
      completeStep();
    }
  }, 1000);
}

// Complete current step
function completeStep() {
  score += 10;
  currentStep++;

  if (currentStep < drillSteps.length) {
    loadStep(currentStep);
  } else {
    finishDrill();
  }
}

// Finish drill
function finishDrill() {
  clearInterval(timer);
  title.textContent = "Drill Completed!";
  instruction.textContent = "Well done! You have successfully completed the virtual disaster drill.";
  timerDisplay.textContent = "";
  nextButton.style.display = "none";
  startButton.style.display = "inline-block";
  resultDisplay.textContent = 'Your Score: ${score}/${drillSteps.length * 10}';
}

// -------------------- Event Listeners --------------------
startButton.addEventListener("click", startDrill);
nextButton.addEventListener("click", completeStep);

// -------------------- Initial State --------------------
window.onload = function () {
  nextButton.style.display = "none";
  title.textContent = "Welcome to the Virtual Drill";
  instruction.textContent = "Press 'Start Drill' to begin the simulation.";
  timerDisplay.textContent = "";
};