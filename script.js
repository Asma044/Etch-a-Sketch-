const container = document.getElementById("container");

function createGrid(size) {
  container.innerHTML = "";

  container.style.gridTemplateColumns = `repeat(${size}, 1fr)`;

  for (let i = 0; i < size * size; i++) {
    const div = document.createElement("div");
    div.classList.add("square");

    div.addEventListener("mouseover", () => {
      div.style.backgroundColor = `rgb(${rand()}, ${rand()}, ${rand()})`;
    });

    container.appendChild(div);
  }
}

createGrid(16);