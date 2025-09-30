'use strict';
const message = document.querySelector('.message');
const num = document.querySelector('.number');
const scoreEle = document.querySelector('.score');
const guess = document.querySelector('.guess');
const checkBtn = document.querySelector('.check');
const againBtn = document.querySelector('.again');
const body = document.querySelector('body');
const highscoreEle = document.querySelector('.highscore');

let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
scoreEle.textContent = score;
let highscore = 0;

const displayMessage = message => {
  message.textContent = message;
};

checkBtn.addEventListener('click', function () {
  const guessValue = Number(guess.value);
  if (!guessValue) {
    displayMessage('⛔ No Number!');
  } else {
    if (score > 1) {
      if (guessValue === secretNumber) {
        body.style.backgroundColor = '#60b347';
        num.style.width = '30rem';
        num.textContent = secretNumber;
        if (score > highscore) {
          highscore = score;
        }
        highscoreEle.textContent = highscore;
        displayMessage('🎉 Correct Number!');
      } else if (guess !== secretNumber) {
        guess > secretNumber
          ? displayMessage('📈 Too High!')
          : displayMessage('📉 Too Low!');
        score--;
        scoreEle.textContent = score;
      }
    } else {
      scoreEle.textContent = 0;
      message.textContent = '💥 You lost the game';
    }
  }
});

againBtn.addEventListener('click', function () {
  secretNumber = Math.trunc(Math.random() * 20) + 1;
  score = 20;
  scoreEle.textContent = score;
  num.style.width = '15rem';
  body.style.backgroundColor = '#222';
  num.textContent = '?';
  guess.value = '';
  displayMessage('Start guessing...');
});
