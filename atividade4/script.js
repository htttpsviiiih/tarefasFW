const tela = document.getElementById('canvas');
const ctx = tela.getContext('2d');

tela.width = window.innerWidth;
tela.height = window.innerHeight;

let estaDesenhando = false;
let mouseX = 0;
let mouseY = 0;

// Coordenadas do Centro da Tela
const centroX = tela.width / 2;
const centroY = tela.height / 2;

const larguraRet = 80;
const alturaRet = 50;

function limparTela() {
    ctx.clearRect(0, 0, tela.width, tela.height);
}

function desenharLinha() {
    ctx.beginPath();
    ctx.moveTo(centroX, centroY);
    ctx.lineTo(mouseX, mouseY);
    ctx.strokeStyle = '#3d0000ff';
    ctx.lineWidth = 3;
    ctx.stroke();
}

function desenharRetangulo() {
    ctx.fillStyle = 'pink';
    ctx.fillRect(mouseX, mouseY, larguraRet, alturaRet);
    ctx.strokeStyle = 'red';
    ctx.lineWidth = 1;
    ctx.strokeRect(mouseX, mouseY, larguraRet, alturaRet);
}

function atualizarPosicaoMouse(event) {
    const retanguloCanvas = tela.getBoundingClientRect();
    mouseX = event.clientX - retanguloCanvas.left;
    mouseY = event.clientY - retanguloCanvas.top;
}

function desenharDinamico() {
    limparTela();
    desenharLinha();
    desenharRetangulo();
}

function lidarMouseDown(event) {
    estaDesenhando = true;
    atualizarPosicaoMouse(event);
    desenharDinamico();
}

function lidarMouseMove(event) {
    if (!estaDesenhando) return;

    atualizarPosicaoMouse(event);
    desenharDinamico();
}

function lidarMouseUp() {
    estaDesenhando = false;
    limparTela();
}

tela.addEventListener('mousedown', lidarMouseDown);
tela.addEventListener('mousemove', lidarMouseMove);
tela.addEventListener('mouseup', lidarMouseUp);

window.addEventListener('resize', () => {
    tela.width = window.innerWidth;
    tela.height = window.innerHeight;
});

limparTela();