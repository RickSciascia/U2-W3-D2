const key = "secondi";
let seconds;
if (sessionStorage.getItem(key) !== null) {
  seconds = parseInt(sessionStorage.getItem(key));
} else {
  seconds = 0;
}
setInterval(() => {
  seconds += 1;
  const container = document.getElementById("container");
  container.innerHTML = `<h1> Secondi passati: ${seconds}</h1>`;
  sessionStorage.setItem(key, seconds);
}, 1000);
