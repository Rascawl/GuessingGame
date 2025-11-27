const MIN = 1;
const MAX = 100;

let answer = Math.floor(Math.random() * (MAX - MIN + 1)) + MIN;

let attempts = 0;
let guess;

document.getElementById("guessBtn").onclick = function () {
  guess = document.getElementById("guessNumber").value;
  guess = Number(guess);
  if (guess < MIN || guess > MAX) {
    window.alert("Number can only range from 1 - 100");
  } else {
    attempts++;
    if (guess < answer) {
      document.getElementById("status").style.color = "blue";
      document.getElementById(
        "status"
      ).textContent = `Number is higher than ${guess}`;
    } else if (guess > answer) {
      document.getElementById("status").style.color = "red";
      document.getElementById(
        "status"
      ).textContent = `Number is lower than ${guess}`;
    } else {
      document.getElementById(
        "status"
      ).textContent = `Correct, the answer is ${guess}`;
      document.getElementById("status").style.color = "green";
      document.getElementById("hiddenNumber").textContent = `${guess}`;
      document.getElementById("title").textContent = `Congratulations`;
      document.getElementById(
        "attempt"
      ).textContent = `It took you ${attempts} attempts`;
    }
  }
};

document.getElementById("resetBtn").onclick = function () {
  answer = Math.floor(Math.random() * (MAX - MIN + 1)) + MIN;
  attempts = 0;
  document.getElementById("status").textContent = "";
  document.getElementById("guessNumber").value = "";
  document.getElementById("hiddenNumber").textContent = "??";
  document.getElementById("title").textContent = `Guess the hidden number`;
  document.getElementById("attempt").textContent = "";
};
