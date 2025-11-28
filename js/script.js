let ptitle = document.querySelector(".ptitle");
let player1input = document.querySelector(".player1input");
let player1btn = document.querySelector(".player1btn");
let player2input = document.querySelector(".player2input");
let player2btn = document.querySelector(".player2btn");
let error = document.querySelector(".error");
let ctitle = document.querySelector(".ctitle");
let chance = document.querySelector(".chance");
let resetBtn = document.querySelector(".resetBtn");
let count = 5;

player1btn.addEventListener("click", function () {
  if (player1input.value == "") {
    error.innerHTML = "Please Enter a Number";
  } else {
    if (isNaN(player1input.value)) {
      error.innerHTML = "Please Enter Only Number";
    } else {
      error.innerHTML = "";
      if (player1input.value > 10 || player1input.value < 1) {
        error.innerHTML = "Please input between 1-10";
      } else {
        ptitle.innerHTML = "PLAYER 2";
        ctitle.style.color = "orange";
        chance.innerHTML = count;
        player1input.style.display = "none";
        player1btn.style.display = "none";
        player2input.style.display = "inline-block";
        player2btn.style.display = "inline-block";
      }
    }
  }
});

player2btn.addEventListener("click", function () {
  if (player2input.value == "") {
    error.innerHTML = "Please Enter a Number";
  } else {
    if (isNaN(player2input.value)) {
      error.innerHTML = "Please Enter Only Number";
    } else {
      error.innerHTML = "";
      if (player2input.value > 10 || player2input.value < 1) {
        error.innerHTML = "Please input between 1-10";
      } else {
        if (count > 1) {
          count--;
          chance.innerText = count;

          if (player2input.value == player1input.value) {
            ptitle.innerHTML = "PLAYER 2 WINNER";
            ctitle.style.color = "transparent";
            chance.innerHTML = "";
            player1input.style.display = "none";
            player1btn.style.display = "none";
            player2input.style.display = "none";
            player2btn.style.display = "none";
            resetBtn.style.display = "inline-block";
          }
        } else {
          ptitle.innerHTML = "PLAYER 1 WINNER";
          ctitle.style.color = "transparent";
          chance.innerHTML = "";
          player1input.style.display = "none";
          player1btn.style.display = "none";
          player2input.style.display = "none";
          player2btn.style.display = "none";
          resetBtn.style.display = "inline-block";
        }
      }
    }
  }
});
resetBtn.addEventListener("click", function () {
  count = 5;

  ptitle.innerHTML = "PLAYER 1";
  ctitle.style.color = "transparent";
  chance.innerHTML = "";

  player1input.value = "";
  player2input.value = "";

  player1input.style.display = "inline-block";
  player1btn.style.display = "inline-block";
  player2input.style.display = "none";
  player2btn.style.display = "none";

  error.innerHTML = "";
  resetBtn.style.display = "none";
});
