const container = document.getElementById("container");
const empty = document.getElementById("empty");
const kopi = document.getElementById("kopi");
const teh = document.getElementById("teh");

const btnTeh = document.getElementById("btn-teh");
const btnKopi = document.getElementById("btn-kopi");

btnTeh.addEventListener("click", () => {
  if (teh.nextElementSibling === empty) {
    container.insertBefore(empty, teh);
  } else if (empty.nextElementSibling === teh) {
    container.insertBefore(teh, empty);
  } else {
    container.insertBefore(empty, teh);
  }
  updateButtons();
});

btnKopi.addEventListener("click", () => {
  if (empty.nextElementSibling === teh) {
    container.insertBefore(kopi, empty);
    container.appendChild(empty);
  }
  updateButtons();
});
updateButtons();
