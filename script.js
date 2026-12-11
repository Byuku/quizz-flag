// Public API that gives the list of countries and their flag image URL.
const API_URL = "https://countriesnow.space/api/v0.1/countries/flag/images";

// Short alias for document.getElementById.
const $ = (id) => document.getElementById(id);

// The 3 possible screen states: loading, error, game.
const loadingEl = $("loading"), errorEl = $("error"), gameEl = $("game");
// The game elements: the flag image, the answer buttons, the next button.
const flagEl = $("flag"), answersEl = $("answers"), nextBtn = $("next");

let countries = [];   // country list, loaded once from the API
let score = 0, round = 0, correctName = "";   // state of the current game

// Shows exactly one of the 3 screen states (loading, error or game), hides the rest.
function show(state) {
  loadingEl.hidden = state !== "loading";
  errorEl.hidden = state !== "error";
  gameEl.hidden = state !== "game";
}

// Returns a copy of the array in random order (Fisher-Yates shuffle).
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Loads the country list from the API, then starts the first round.
// On failure, shows an error message with a "Retry" button.
async function loadCountries() {
  show("loading");
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Server answered with status " + res.status);
    const json = await res.json();
    if (json.error || !Array.isArray(json.data)) throw new Error("Unexpected response");

    // Keep only valid countries (name + flag), with no duplicate name.
    const seen = new Set();
    countries = json.data
      .filter((c) => c && c.name && c.flag)
      .map((c) => ({ ...c, name: c.name.trim(), flag: c.flag.trim() }))
      .filter((c) => {
        if (seen.has(c.name)) return false;
        seen.add(c.name);
        return true;
      });
    if (countries.length < 4) throw new Error("Not enough countries returned");

    score = 0; round = 0;
    startRound();
    show("game");
  } catch (err) {
    $("error-text").textContent = "Could not load the flags. " + err.message +
      ". Check your connection, and open this file in a normal browser tab if it is inside a preview.";
    show("error");
  }
}

// Sets up a new round: picks a flag and 4 possible answers.
function startRound() {
  round++;
  $("round").textContent = round;
  $("score").textContent = score;
  nextBtn.hidden = true;

  const picks = shuffle(countries).slice(0, 4);   // 4 distinct countries, picked at random
  const answer = picks[0];                        // the first one is the correct answer
  correctName = answer.name;

  flagEl.onerror = () => { round--; startRound(); };  // broken image: skip this round
  flagEl.src = answer.flag;

  // Rebuild the answer buttons, in a shuffled order.
  answersEl.innerHTML = "";
  shuffle(picks).forEach((c) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = c.name;
    b.dataset.name = c.name;
    b.addEventListener("click", () => onAnswer(b));
    answersEl.appendChild(b);
  });
}

// Handles a click on an answer: locks the buttons and shows the result.
function onAnswer(clicked) {
  const buttons = answersEl.querySelectorAll("button");
  buttons.forEach((b) => (b.disabled = true));

  if (clicked.dataset.name === correctName) {
    clicked.classList.add("correct");
    score++;
    $("score").textContent = score;
  } else {
    clicked.classList.add("wrong");
    // Also reveal the correct answer when the player got it wrong.
    buttons.forEach((b) => {
      if (b.dataset.name === correctName) b.classList.add("correct");
    });
  }
  nextBtn.hidden = false;
  nextBtn.focus();
}

nextBtn.addEventListener("click", startRound);
$("retry").addEventListener("click", loadCountries);

loadCountries();   // start the game as soon as the page loads
