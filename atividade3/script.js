const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

let circle = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    radius: 30,
    color: 'red',
    speed: 10
};

function drawCircle() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctx.arc(circle.x, circle.y, circle.radius, 0, Math.PI * 2, false);
    ctx.fillStyle = circle.color;
    ctx.fill();
    ctx.closePath();
}

function moveCircle(event) {
    const key = event.key;
    const step = circle.speed; 
    const maxX = canvas.width - circle.radius;
    const maxY = canvas.height - circle.radius;
    const minX = circle.radius;
    const minY = circle.radius;

    let moved = false;

    if (key === 'ArrowUp') {
        if (circle.y - step >= minY) {
            circle.y -= step;
            moved = true;
        } else {
            circle.y = minY;
        }
    } 
    else if (key === 'ArrowDown') {
        if (circle.y + step <= maxY) {
            circle.y += step;
            moved = true;
        } else {
            circle.y = maxY;
        }
    } 
    else if (key === 'ArrowLeft') {
        if (circle.x - step >= minX) {
            circle.x -= step;
            moved = true;
        } else {
            circle.x = minX;
        }
    } 
    else if (key === 'ArrowRight') {
        if (circle.x + step <= maxX) {
            circle.x += step;
            moved = true;
        } else {
            circle.x = maxX;
        }
    }

    if (moved) {
        event.preventDefault(); 
        drawCircle(); 
    }
}

window.addEventListener('keydown', moveCircle);
drawCircle();
