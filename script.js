const moves = {
  rock: { emoji: "✊", beats: "scissors" },
  paper: { emoji: "✋", beats: "rock" },
  scissors: { emoji: "✌️", beats: "paper" },
};

const playerHand = document.querySelector("#player-hand");
const computerHand = document.querySelector("#computer-hand");
const playerChoice = document.querySelector("#player-choice");
const computerChoice = document.querySelector("#computer-choice");
const playerScoreDisplay = document.querySelector("#player-score");
const computerScoreDisplay = document.querySelector("#computer-score");
const roundDisplay = document.querySelector("#round-count");
const resultMessage = document.querySelector("#result-message");
const moveButtons = document.querySelectorAll(".move-button");
const resetButton = document.querySelector("#reset-button");

let playerScore = 0;
let computerScore = 0;
let round = 0;
let isPlaying = false;
let animationTimeout;

function playRound(playerMove) {
  if (isPlaying) return;

  isPlaying = true;
  const computerMove = Object.keys(moves)[Math.floor(Math.random() * 3)];
  const result =
    playerMove === computerMove
      ? "tie"
      : moves[playerMove].beats === computerMove
        ? "win"
        : "lose";

  resultMessage.textContent = "Rock... Paper... Scissors...";
  resultMessage.removeAttribute("data-result");
  playerChoice.textContent = "Ready...";
  computerChoice.textContent = "Ready...";

  [playerHand, computerHand].forEach((hand) => {
    hand.classList.remove("reveal");
    hand.classList.add("counting");
    hand.textContent = "✊";
  });

  animationTimeout = window.setTimeout(() => {
    playerHand.classList.remove("counting");
    computerHand.classList.remove("counting");
    playerHand.textContent = moves[playerMove].emoji;
    computerHand.textContent = moves[computerMove].emoji;
    playerChoice.textContent = playerMove;
    computerChoice.textContent = computerMove;

    [playerHand, computerHand].forEach((hand) => {
      hand.classList.remove("reveal");
      void hand.offsetWidth;
      hand.classList.add("reveal");
    });

    round += 1;
    roundDisplay.textContent = String(round).padStart(2, "0");

    if (result === "win") {
      playerScore += 1;
      resultMessage.textContent = `${capitalize(playerMove)} beats ${computerMove}. You win this round!`;
      resultMessage.dataset.result = "win";
      bumpScore(playerScoreDisplay);
    } else if (result === "lose") {
      computerScore += 1;
      resultMessage.textContent = `${capitalize(computerMove)} beats ${playerMove}. Computer wins this round.`;
      resultMessage.dataset.result = "lose";
      bumpScore(computerScoreDisplay);
    } else {
      resultMessage.textContent = "A perfect tie. Go again!";
      resultMessage.dataset.result = "tie";
    }

    playerScoreDisplay.textContent = playerScore;
    computerScoreDisplay.textContent = computerScore;
    isPlaying = false;
  }, 650);
}

function bumpScore(scoreElement) {
  scoreElement.classList.remove("bump");
  void scoreElement.offsetWidth;
  scoreElement.classList.add("bump");
}

function capitalize(word) {
  return word[0].toUpperCase() + word.slice(1);
}

function resetGame() {
  window.clearTimeout(animationTimeout);
  playerScore = 0;
  computerScore = 0;
  round = 0;
  isPlaying = false;

  playerScoreDisplay.textContent = "0";
  computerScoreDisplay.textContent = "0";
  roundDisplay.textContent = "01";
  playerHand.textContent = "?";
  computerHand.textContent = "?";
  playerHand.classList.add("is-placeholder");
  computerHand.classList.add("is-placeholder");
  playerChoice.textContent = "Make your move";
  computerChoice.textContent = "Waiting for you";
  resultMessage.textContent = "Ready when you are.";
  resultMessage.removeAttribute("data-result");

  [playerHand, computerHand].forEach((hand) => {
    hand.classList.remove("counting", "reveal");
  });
}

moveButtons.forEach((button) => {
  button.addEventListener("click", () => {
    playerHand.classList.remove("is-placeholder");
    computerHand.classList.remove("is-placeholder");
    playRound(button.dataset.choice);
  });
});

resetButton.addEventListener("click", resetGame);

document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;

  const keyMoves = { "1": "rock", "2": "paper", "3": "scissors" };
  if (keyMoves[event.key]) {
    playerHand.classList.remove("is-placeholder");
    computerHand.classList.remove("is-placeholder");
    playRound(keyMoves[event.key]);
  }
});
