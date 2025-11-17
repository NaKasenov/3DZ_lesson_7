const leftPicker = document.getElementById("leftColorPicker");
const rightPicker = document.getElementById("rightColorPicker");
const leftSide = document.getElementById("left-side");
const rightSide = document.getElementById("right-side");

leftPicker.addEventListener("input", function () {
  leftSide.style.backgroundColor = leftPicker.value;
});

rightPicker.addEventListener("input", function () {
  rightSide.style.backgroundColor = rightPicker.value;
});
