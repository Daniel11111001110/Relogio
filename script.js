const atualizarTemp = () => {
  let dat, hoursNow, minutesNow, secondsNow, clock;

  dat = new Date();
  hoursNow = dat.getHours();
  minutesNow = dat.getMinutes();
  secondsNow = dat.getSeconds();

  clock = document.querySelector("#hours");
  clock.innerHTML = `${corrigirHours(hoursNow)}:${corrigirHours(minutesNow)}:${corrigirHours(secondsNow)}`;
};
const corrigirHours = (numero) => {
  if (numero < 10) {
    numero = "0" + numero;
  }
  return numero;
};
atualizarTemp();
setInterval(atualizarTemp, 1000);
