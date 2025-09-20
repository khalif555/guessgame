let maxRange;
let minRange = 1;
let attemptsLeft = 10;

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const playAgainBtn = document.getElementById("playAgainBtn");
const feedBack = document.getElementById("feedBack");
const attemptsDisplay = document.getElementById("attempts");
const bestScoreDisplay = document.getElementById("bestScore");
const difficultySelect = document.getElementById("difficulty");

maxRange = parseInt(difficultySelect.value);
let secretNumber = Math.floor(Math.random() * maxRange) + minRange;

function startGame() {
    let guess = parseInt(guessInput.value);
    checkInputValidity(guess);

    checkGuess(guess, secretNumber);
    // feedBack.textContent = "";
    // guessInput.value = "";
    // guessInput.disabled = "";
    // guessBtn.disabled = "";
    // playAgainBtn.style.display = "none";
    // attemptsDisplay.textContent = `Attempts left:${attemptsLeft}`;
    // bestScoreDisplay.textContent = bestScore ? `Best Score: ${bestScore} attempts ` : "Best Score: —";

}

function checkInputValidity(guess) {


    if (isNaN(guess) || guess < 1 || guess > maxRange) {
        feedBack.textContent = `Enter a number between ${minRange} and ${maxRange}`;
        feedBack.className = "wrong";
        return;

    }
}




function checkGuess(guess, secretNumber) {
    if (attemptsLeft <= 0 && guess !== secretNumber) {
        feedBack.textContent = ` Game Over! The number was ${secretNumber}`;
        feedBack.className = "wrong";
        guessInput.disabled = true;
        guessBtn.disabled = true;
        playAgainBtn.style.display = "inline-block";
    }
    attemptsLeft -= 1;//decrease attempts


    if (guess === secretNumber) {
        feedBack.textContent = "correct! You guessed it!";
        feedBack.className = "correct";
        guessInput.disabled = true;
        guessBtn.disabled = true;
        playAgainBtn.style.display = "inline";//show button
        playAgainBtn.addEventListener("click", () => {
            attemptsLeft = 10;
            updateCounter();
        });
        // playAgainBtn.addEventListener("click", () => {
        //  attempts = 10;
        // message.textContent = "";
        //guessInput.value = "";
        //randomNumber = Math.floor(Math.random() * 100) + 1; // reset number
        //playAgainBtn.style.display = "none"; // hide button again
        //});

        // if (!bestScore || score > bestScore) {
        //     bestScore = score;
        //     localStorage.setItem("bestScore", bestScore);
        // }

        // bestScoreDisplay.textContent = `Best Score: ${bestScore} attempts`;


    } else if (guess > secretNumber) {
        feedBack.textContent = " Too high!";
        feedBack.className = "wrong";

    } else {
        feedBack.textContent = "Too low!";
        feedBack.className = "wrong";
    }


    attemptsDisplay.textContent = `Attempts left ${attemptsLeft}`;
}
// Event Listeners
guessBtn.addEventListener("click", startGame);
playAgainBtn.addEventListener("click", startGame);
// Start the game 







