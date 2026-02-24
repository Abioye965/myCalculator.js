const displayInput = document.getElementById("display");
displayInput.style.fontSize = "24px"
function clearAll() {
  displayInput.value = "";
}
function remove() {
  displayInput.value = displayInput.value.slice(
    0,
    displayInput.value.length - 1,
  );
}
function percent() {
  // displayInput.value = displayInput.value / 100;
   displayInput.value += "%";
}
function divide() {
  displayInput.value += " / ";
}

function seven() {
  displayInput.value += 7;
}
function eight() {
  displayInput.value += 8;
}
function nine() {
  displayInput.value += 9;
}
function cross() {
  displayInput.value += " * ";
}

function four() {
  displayInput.value += 4;
}
function five() {
  displayInput.value += 5;
}
function six() {
  displayInput.value += 6;
}
function plus() {
  displayInput.value += " + ";
}

function one() {
  displayInput.value += 1;
}
function two() {
  displayInput.value += 2;
}
function three() {
  displayInput.value += 3;
}
function minus() {
  displayInput.value += " - ";
}

function zero() {
  displayInput.value += 0;
}
function double() {
  displayInput.value += "00";
}
function dot() {
  displayInput.value += ".";
}
function equal() {
  let displayValue = displayInput.value;
  displayInput.value = eval(displayValue);
}




// const equalTo = document.getElementById('equal-to');

// numberText1 = 8;
// numberText2 = 5;
// document.getElementById('number1-text').innerHTML = numberText1;
// document.getElementById('number2-text').innerHTML = numberText2;

// function add() {
//     equalTo.textContent = "Sum: " + (numberText1 + numberText2);
// };
// function substract() {
//     equalTo.textContent = "Sum: " + (numberText1 - numberText2);
// };
// function divide() {
//     equalTo.textContent = "Sum: " + (numberText1 / numberText2);
// };
// function multiply() {
//     equalTo.textContent = "Sum: " + (numberText1 * numberText2);

// };
