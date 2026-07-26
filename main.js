const box = document.querySelector(".box");
const reset = document.querySelector(".reset");
const container = document.querySelector(".container");
const color = document.querySelector("color");
const mood = document.querySelector("mood");

box.addEventListener("click", () => {
  while (container.firstChild) {
    container.lastChild.remove();
  }

  const numOfBox = prompt("How may box?");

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
