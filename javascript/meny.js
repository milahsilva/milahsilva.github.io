const bilde = document.getElementById("bilde");
let diamanter = 0;
let antallMakeup = 0;
let antallOutfit = 0;
let antallNails = 0;
let makeupPoints = 20;
let outfitPoints = 15;
let nailPoints = 10;
let totalPoints = 0;
let timer = 0;

function upgradeDiamant() {
  setInterval(() => {
    diamanter++;
    document.getElementById("diamant").textContent = diamanter;
  }, 2000);
}
function diamant() {
  if (diamanter >= 100) {
    diamanter = diamanter - 100;
    setInterval(() => {
      diamanter = diamanter + 1;
      document.getElementById("diamant").textContent = diamanter;
    }, 2000);
    updateDisplay();
  } else {
    alert("You don't have enough diamonds!🥺");
  }
}

function makeup() {
  bilde.src = "../images/Lips.jpg";
  console.log("makeup");
  if (diamanter > 14) {
    diamanter = diamanter - 15;
    antallMakeup = antallMakeup + 1;
  } else {
    alert("You don't have enough diamonds!🥺");
  }
  updateDisplay();
}

function outfit() {
  bilde.src = "../images/Outfit.jpg";
  console.log("outfit");
  if (diamanter > 9) {
    diamanter = diamanter - 10;
    antallOutfit = antallOutfit + 1;
  } else {
    alert("You don't have enough diamonds!🥺");
  }
  updateDisplay();
}

function nails() {
  bilde.src = "../images/Nails.jpg";
  console.log("nails");
  if (diamanter > 4) {
    diamanter = diamanter - 5;
    antallNails = antallNails + 1;
  } else {
    alert("You don't have enough diamonds!🥺");
  }
  updateDisplay();
}

function clickme() {
  diamanter = diamanter + 1;
  updateDisplay();
}

function sellPro() {
  let points =
    antallMakeup * makeupPoints +
    antallNails * nailPoints +
    antallOutfit * outfitPoints;
  totalPoints = totalPoints + points;
  antallMakeup = 0;
  antallNails = 0;
  antallOutfit = 0;
  updateDisplay();
}

function updateDisplay() {
  document.getElementById("klikkmakeup").textContent = antallMakeup;
  document.getElementById("klikkoutfit").textContent = antallOutfit;
  document.getElementById("klikknails").textContent = antallNails;
  document.getElementById("diamant").textContent = diamanter;
  document.getElementById("totalPoints").textContent = totalPoints;
}
