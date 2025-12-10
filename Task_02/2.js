`use strict`

const target = document.getElementById('target');

// Set 1st list item
const li_1 = document.createElement('li');
li_1.textContent = 'First item';

// Set 2nd list item
const li_2 = document.createElement('li');
li_2.textContent = 'Second item';
li_2.classList.add('my-item');

// Set 3rd list item
const li_3 = document.createElement('li');
li_3.textContent = 'Third item';

// Append list items to target element
target.appendChild(li_1);
target.appendChild(li_2);
target.appendChild(li_3);