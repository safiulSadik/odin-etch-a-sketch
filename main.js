const box = document.querySelector(".btn__box");
const reset = document.querySelector(".btn__reset");
const container = document.querySelector(".container");
const color = document.querySelector("btn__color");
const mood = document.querySelector("btn__mood");

function userInput() {
  const input = prompt("Enter grid size (1-100)");

  // User clicked Cancel
  if (input === null) {
    alert("Input cancelled.");
    return;
  }

  // User entered only spaces or nothing
  if (input.trim() === "") {
    alert("Please enter a value.");
    return;
  }

  const numOfBox = Number(input);

  // Not a number
  if (Number.isNaN(numOfBox)) {
    alert("Please enter a number.");
    return;
  }

  // Decimal number
  if (!Number.isInteger(numOfBox)) {
    alert("Please enter a whole number.");
    return;
  }

  // Out of range
  if (numOfBox < 1 || numOfBox > 100) {
    alert("Number must be between 1 and 100.");
    return;
  }

  return numOfBox;
}

let boxList = [];
function createBox(numOfBox) {
  container.style.gridTemplateColumns = `repeat(${numOfBox}, 1fr)`;
  container.style.gridTemplateRows = `repeat(${numOfBox}, 1fr)`;

  for (let i = 0; i < numOfBox * numOfBox; i++) {
    const box = document.createElement("div");
    box.classList.add("box");
    container.append(box);
    boxList.push(box);
  }
  return boxList;
}

function removeBox() {
  while (container.firstChild) {
    container.lastChild.remove();
  }
}

box.addEventListener("click", () => {
  removeBox();

  const numOfBox = userInput();

  const boxes = createBox(numOfBox);

  console.log(boxes);
});

reset.addEventListener("click", () => {
  removeBox();

  createBox(1);
});

container.addEventListener("mouseover", (event) => {
  console.log(event.target);
  event.target.style.backgroundColor = "black";
});
