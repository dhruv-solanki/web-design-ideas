const container = document.getElementsByTagName("body")[0];
const colorText = document.getElementsByClassName("color-text")[0];
let selectedColor = "#FFFFFF";
colorText.textContent = selectedColor;

const CHARS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B', 'C', 'D', 'E', 'F'];

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomColor() {
    let color = '#';
    for(let i = 0; i < 6; i++) {
        const randomIndex = getRandomInt(0, CHARS.length - 1);
        color += CHARS[randomIndex];
    }

    return color;
}

function changeColor() {
    const randomColor = getRandomColor();
    colorText.textContent = randomColor;
    container.style.backgroundColor = randomColor;
}
