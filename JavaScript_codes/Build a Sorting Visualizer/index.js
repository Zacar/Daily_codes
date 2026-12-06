const generateElement = () => {
  return Math.ceil(Math.random() * 100);
};

function generateArray() {
  return [
    generateElement(),
    generateElement(),
    generateElement(),
    generateElement(),
    generateElement(),
  ];
}

function generateContainer() {
  return document.createElement("div");
}

function fillArrContainer(element, array) {
  element.innerHTML = "";
  array.forEach((num) => {
    const span = document.createElement("span");
    span.textContent = num;
    element.appendChild(span);
  });
}

function isOrdered(int1, int2) {
  return int1 <= int2;
}

function swapElements(array, index) {
  if (!isOrdered(array[index], array[index + 1])) {
    [array[index], array[index + 1]] = [array[index + 1], array[index]];
    return true;
  }
  return false;
}

function highlightCurrentEls(element, index) {
  const firstEl = element.children[index];
  const secondEl = element.children[index + 1];

  if (firstEl) {
    firstEl.style.border = "2px dashed red";
  }
  if (secondEl) {
    secondEl.style.border = "2px dashed red";
  }
}

const generateBtn = document.getElementById("generate-btn");
const startingArray = document.getElementById("starting-array");
const arrayContainer = document.getElementById("array-container");

generateBtn.addEventListener("click", () => {
  [...arrayContainer.children].forEach((child) => {
    if (child !== startingArray) {
      child.remove();
    }
  });
  fillArrContainer(startingArray, generateArray());
});

const sortBtn = document.getElementById("sort-btn");

sortBtn.addEventListener("click", () => {
  [...arrayContainer.children].forEach((child) => {
    if (child !== startingArray) child.remove();
  });

  highlightCurrentEls(startingArray, 0);

  const arr = [...startingArray.children].map((span) =>
    Number(span.textContent)
  );
  const last = arr.length - 1;
  let swapped = true;

  while (swapped) {
    swapped = false;

    for (let i = 0; i < last; i++) {
      if (swapElements(arr, i)) swapped = true;

      const div = generateContainer();
      fillArrContainer(div, arr);

      const isLastStep = !swapped && i === last - 1;
      if (!isLastStep) highlightCurrentEls(div, (i + 1) % last);

      arrayContainer.appendChild(div);
    }
  }
});
