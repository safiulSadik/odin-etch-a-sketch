const box = document.querySelector(".box");
const reset = document.querySelector(".reset");
const container = document.querySelector(".container");
const color = document.querySelector("color");
const mood = document.querySelector("mood");

function userInput() {
  numOfBox = prompt("Enter number ( <= 100)");

  if (!parseInt(numOfBox)) {
    alert("Invalid input!\nPlease input number between 1 to 100.");
  } else if (numOfBox <= 0 || numOfBox > 100) {
    alert("Invalid input\nPlease input number between 1 to 100");
  } else {
    return numOfBox;
  }
}

box.addEventListener("click", () => {
  while (container.firstChild) {
    container.lastChild.remove();
  }

  const numOfBox = userInput();

  container.style.gridTemplateColumns = `repeat(${numOfBox}, 1fr)`;
  container.style.gridTemplateRows = `repeat(${numOfBox}, 1fr)`;

  for (let i = 0; i < numOfBox * numOfBox; i++) {
    const box = document.createElement("div");
    box.classList.add("box");
    box.textContent = `${i}`;
    container.append(box);
  }
});

reset.addEventListener("click", () => {
  console.log(reset);
  console.log(container);
  while (container.firstChild) {
    container.lastChild.remove();
  }
});
