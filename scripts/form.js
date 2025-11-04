/// chiave che utilizzerò per localStorage
const key = "name";
// prendo elemento btn dal DOM
const btnSubmit = document.getElementById("submitBtn");
const btnClear = document.getElementById("clearBtn");
const btnShow = document.getElementById("showBtn");
// prendo l inputFieldText dove verrà scritto il nome ma non il valore solo il campo,
// il valore lo recupero in seguito.
const inputFieldText = document.getElementById("text");
// aggiungo event Listener con funzione al onclick
btnSubmit.addEventListener("click", (e) => {
  e.preventDefault();
  // prendo il value del input field recuperato nel DOM precedentemente
  const textValue = inputFieldText.value;
  // lo metto nel localStorage con il metodo setItem key è la chiave "name"
  // textValue invece è il valore
  localStorage.setItem(key, textValue);
});

btnClear.addEventListener("click", (e) => {
  e.preventDefault();
  localStorage.removeItem(key);
});

btnShow.addEventListener("click", (e) => {
  e.preventDefault();
  //prendo il valore da localStorage
  const name = localStorage.getItem(key);
  const newElement = document.createElement("div");
  newElement.innerHTML = `<h3>Nome memorizzato in localStorage:${name}</h3>`;
  const main = document.querySelector("main");
  main.appendChild(newElement);
});
