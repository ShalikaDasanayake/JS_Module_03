'use strict';

const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const operationSelect = document.getElementById('operation');
const startButton = document.getElementById('start');
const resultParagraph = document.getElementById('result');

//Add button
startButton.addEventListener('click', function() {

//Input values
const num1 = parseFloat(num1Input.value);
const num2 = parseFloat(num2Input.value);

//select operations
const operation = operationSelect.value;

let result;

//operations
if (operation === 'add') {
  result = num1 + num2;
} else if (operation === 'sub') {
  result = num1 - num2;
} else if (operation === 'multi') {
  result = num1 * num2;
} else if (operation === 'div') {
  result = num1 / num2;
}

//Show results
resultParagraph.textContent = result;
});