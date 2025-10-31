// CMPM 121 Smelly Code Activity

// This variable keeps track of the counter
let counterVal = 0;

const incrementBtnID = "increment",
  decrementBtnID = "decrement",
  resetBtnID = "reset",
  counterElemID = "counter",
  headerText = "CMPM 121 Project";

function setup() {
  // Create the HTML for the counter and buttons
  document.body.innerHTML = `
    <h1>${headerText}</h1>
    <p>Counter: <span id="${counterElemID}">0</span></p>
    <button id="${incrementBtnID}">Click Me!</button>
    <button id="${decrementBtnID}">Decrement</button>
    <button id="${resetBtnID}">Reset</button>
  `;

  // Get editable elements from the document
  const incrementBtn = document.getElementById(incrementBtnID);
  const decrementBtn = document.getElementById(decrementBtnID);
  const resetBtn = document.getElementById(resetBtnID);
  const counterElem = document.getElementById(counterElemID);

  // Cancel setup if any are missing
  if (!incrementBtn || !decrementBtn || !resetBtn || !counterElem) return;

  // Increment counter and change background color when clicked
  incrementBtn.addEventListener("click", () => {
    counterVal++;
    counterElem.innerHTML = `${counterVal}`;
    document.title = "Clicked " + counterVal;
    document.body.style.backgroundColor = counterVal % 2 ? "pink" : "lightblue";
  });

  // Decrement counter and change background color
  decrementBtn.addEventListener("click", () => {
    counterVal--;
    counterElem.innerHTML = `${counterVal}`;
    document.title = "Clicked " + counterVal;
    document.body.style.backgroundColor = counterVal % 2 ? "pink" : "lightblue";
  });

  // Reset counter and color
  resetBtn.addEventListener("click", () => {
    counterVal = 0;
    counterElem.innerHTML = `${counterVal}`;
    document.title = "Clicked " + counterVal;
    document.body.style.backgroundColor = counterVal % 2 ? "pink" : "lightblue";
  });
}

function start() {
  setup();
}

start();
