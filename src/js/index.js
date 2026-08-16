import Notify from "simple-notify";
import "simple-notify/dist/simple-notify.css";

const countEl = document.querySelector("[data-count]");
let count = 0;

const intervalId = setInterval(() => {
    count++;


    if (count === 5) {
        clearInterval(intervalId);
        new Notify({
            status: "success",
            title: `Interval stopped (${count})`,
            autoclose: true,
            autotimeout: 1000
        })
        return;
    }

    new Notify({
        status: "success",
        title: "New message",
        text: `Message ${count}`,
        autoclose: true,
        autotimeout: 1000
    });

}, 1000);

let size = 50;
let position = 0;

const box = document.querySelector(`#box`);

setInterval(() => {
    size += 5;
    position += 10;
    box.style.width = `${size}px`;
    box.style.height = `${size}px`;
    box.style.left = `${position}px`
}, 500)

let score = 0;
const scoreDisplay = document.querySelector(`[data-score]`);
const gameArea = document.querySelector(`[data-gamearea]`);

function spawnTarget() {
  const target = document.createElement("div");
  target.style.width = "40px";
  target.style.height = "40px";
  target.style.background = "blue";
  target.style.position = "absolute";
  target.style.top = Math.random() * 300 + "px";
  target.style.left = Math.random() * 300 + "px";

  target.addEventListener("click", () => {
    score++;
    scoreDisplay.textContent = score;
    target.remove();
  });

  gameArea.appendChild(target);

  setTimeout(() => target.remove(), 2000);
}

const gameInterval = setInterval(spawnTarget, 1000);

setTimeout(() => {
  clearInterval(gameInterval);
  alert("Game ended! Your score: " + score);
}, 10000);

document.querySelector(`[data-btn]`).addEventListener("click", () => {
  const seconds = parseInt(document.querySelector(`[data-input]`).value);
  setTimeout(() => {
    alert(`${seconds} seconds have passed!`);
  }, seconds * 1000);
});
