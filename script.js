setTimeout(() => {
    ocument.getElementById('text').textContent = 'Время прошло!'}, 2000);

setTimeout(() => {
    document.getElementById('color').style.color = 'red'}, 3000);

let counter = 0; 
setInterval(() => {
counter++
document.getElementById('counter').textContent = counter
}, 1000);


const colors = ['red', 'green', 'blue', 'yellow', 'purple', 'orange']
setInterval(() => {
const randomColor = colors[Math.floor(Math.random() * colors.length)]
document.getElementById('box').style.background = randomColor
}, 2000);

setTimeout(() => {
const newP = document.createElement('p')
newP.textContent = 'Новый параграф'
document.getElementById('container').appendChild(newP);
}, 2000);