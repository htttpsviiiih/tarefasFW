const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');


let triangulo = {

    x: canvas.width / 2, 
    y: canvas.height / 2,
    
    base: 100,
    altura: 86.6, //peguei os dados de um triangulo equilatero
    
    //velocidade
    dx: 2, 
    dy: 3, 
    color: 'purple',
    strokeColor: 'black',
    lineWidth: 2
};



function desenharTriangulo() {

    let p1x = triangulo.x;                         
    let p1y = triangulo.y;

    let p2x = triangulo.x - triangulo.base / 2;    
    let p2y = triangulo.y + triangulo.altura;

    let p3x = triangulo.x + triangulo.base / 2;
    let p3y = triangulo.y + triangulo.altura;

    ctx.beginPath();
    ctx.moveTo(p1x, p1y);
    ctx.lineTo(p2x, p2y);
    ctx.lineTo(p3x, p3y);
    ctx.closePath();


    ctx.fillStyle = triangulo.color;
    ctx.fill();
    ctx.strokeStyle = triangulo.strokeColor;
    ctx.lineWidth = triangulo.lineWidth;
    ctx.stroke();
}

function atualizarPosicaoTriangulo() {

    triangulo.x += triangulo.dx;
    triangulo.y += triangulo.dy;

    let minX = triangulo.x - triangulo.base / 2; 
    let maxX = triangulo.x + triangulo.base / 2; 

    if (maxX > canvas.width || minX < 0) {
        triangulo.dx = -triangulo.dx; 
    }
    let minY = triangulo.y;                         
    let maxY = triangulo.y + triangulo.altura;   
    
    if (maxY > canvas.height || minY < 0) {
        triangulo.dy = -triangulo.dy; 
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height); 
    desenharTriangulo();
    atualizarPosicaoTriangulo();
    requestAnimationFrame(animate); 
}
animate();