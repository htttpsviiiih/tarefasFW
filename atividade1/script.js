const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

ctx.beginPath();
ctx.arc(150,100,50,0, Math.PI * 2, false);
ctx.fillStyle = 'pink';
ctx.fill();
ctx.strokeStyle = 'black';
ctx.lineWidth = 2;
ctx.stroke();
ctx.closePath();

ctx.beginPath();
ctx.rect(50, 200, 200, 100);
ctx.fillStyle = 'blue';
ctx.fill();
ctx.strokeStyle = 'black';
ctx.lineWidth = 2;
ctx.stroke();
ctx.closePath();

ctx.beginPath();    
ctx.moveTo(50,350);
ctx.lineTo(250,350);
ctx.strokeStyle = "red";
ctx.lineWidth = 5;
ctx.stroke();
ctx.closePath();5