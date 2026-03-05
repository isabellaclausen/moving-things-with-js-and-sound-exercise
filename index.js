"use strict";

const dodger = document.getElementById("dodger");

dodger.style.backgroundColor ="#ff69B4";

dodger.style.bottom = "140px";
dodger.style.left = "180px";




document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowLeft") {
  
    const leftNumbers = dodger.style.left.replace("px", "");
    const left = parseInt(leftNumbers, 10);

    dodger.style.left = `${left - 10}px`;
  }

  if (e.key === "ArrowRight") {
    const leftNumbers = dodger.style.left.replace("px", "");
    const left = parseInt(leftNumbers, 10);

    dodger.style.left = `${left + 10}px`;
  }

  if (e.key === "ArrowUp") {
    const leftNumbers = dodger.style.bottom.replace("px", "");
    const left = parseInt(leftNumbers, 10);

    dodger.style.bottom = `${left + 10}px`;
  
  }

  if (e.key === "ArrowDown") {
    const leftNumbers = dodger.style.bottom.replace("px", "");
    const left = parseInt(leftNumbers, 10);

    dodger.style.bottom = `${left - 10}px`;}

  });

  function moveDodgerDown (){
  const bottomNumbers = dodger.style.bottom.replace("px", ""); // unchanged
  const bottom = parseInt(bottomNumbers); // unchanged
  
  if (bottom > 0) {
    dodger.style.bottom = `${left + 10}px`; // Move dodger down by -1px
  }

  const movementSound = document.getElementById("movementSound");

function playSoundOnMovement() {
    movementSound.play();
}

}




