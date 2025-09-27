// ...existing code...
// Remove or comment out the line below if you don't want to overwrite the whole page
// document.body.innerHTML = 'hello ';

// Example: Add a button and show a greeting when clicked
const button = document.createElement('button');
button.textContent = 'Say Hello';
document.body.appendChild(button);

button.addEventListener('click', () => {
    alert('Hello, welcome to my site!');
});
// ...existing code...