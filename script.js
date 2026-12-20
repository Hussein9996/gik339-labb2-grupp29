"use strict";

const styleCheckbox = document.getElementById("divStyle");
const textFields = document.getElementsByClassName("textfield");
const removeButton = document.querySelector("#removeButton");
const box = document.getElementsByTagName("div")[0];

function handleTextInput(event) {
  console.log(event.target);

  if (event.target.id === "content") {
    box.textContent = event.target.value;
  }
}

styleCheckbox.addEventListener("change", function () {
  box.style.backgroundColor = document.getElementById("color").value;
});

for (const field of textFields) {
  field.addEventListener("input", handleTextInput);
}

removeButton.addEventListener("click", function () {
  box.remove();
});
