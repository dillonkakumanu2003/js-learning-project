const body = document.getElementsByTagName("body")[0];

let setColor = (color) => {
  body.style.backgroundColor = color;
};

let randomColor = () => {
  const red = Math.round(Math.random() * 255);
  const green = Math.round(Math.random() * 255);
  const blue = Math.round(Math.random() * 255);

  const color = `rgb(${red}, ${green}, ${blue})`;

  body.style.backgroundColor = color;
  document.getElementById("color-value").textContent = `Random Value: ${color}`;
};

let reset = () => {
  body.style.backgroundColor = "white";
  document.getElementById("color-value").textContent = "";
};
