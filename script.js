const canvas = document.getElementById('glitterCanvas');
const ctx = canvas.getContext('2d');
let drawing = false;
let color = document.getElementById('penColor').value;

// Set initial drawing style
ctx.lineWidth = 6;
ctx.lineCap = 'round';
ctx.strokeStyle = color;

// Drawing events
canvas.addEventListener('mousedown', startDraw);
canvas.addEventListener('mousemove', draw);
canvas.addEventListener('mouseup', () => drawing = false);
canvas.addEventListener('mouseleave', () => drawing = false);

// Touch for mobile
canvas.addEventListener('touchstart', startDrawTouch);
canvas.addEventListener('touchmove', drawTouch);
canvas.addEventListener('touchend', () => drawing = false);

function startDraw(e) {
    drawing = true;
    ctx.beginPath();
    const pos = getMousePos(canvas, e);
    ctx.moveTo(pos.x, pos.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
}

function draw(e) {
    if (!drawing) return;
    const pos = getMousePos(canvas, e);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
}

function getMousePos(canvas, evt) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    let clientX, clientY;

    if (evt.touches) {
        clientX = evt.touches[0].clientX;
        clientY = evt.touches[0].clientY;
    } else {
        clientX = evt.clientX;
        clientY = evt.clientY;
    }

    let x = (clientX - rect.left) * scaleX;
    let y = (clientY - rect.top) * scaleY;
    x = Math.min(Math.max(0, x), canvas.width);
    y = Math.min(Math.max(0, y), canvas.height);
    return { x, y };
}

function startDrawTouch(e) {
    e.preventDefault();
    startDraw(e);
}
function drawTouch(e) {
    e.preventDefault();
    draw(e);
}

// Change color dynamically
document.getElementById('penColor').addEventListener('input', (e) => {
    color = e.target.value;
    ctx.strokeStyle = color;
});

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    document.getElementById('message').innerHTML = '✨ Canvas cleared! ✨';
    setTimeout(() => {
        if (document.getElementById('message').innerHTML === '✨ Canvas cleared! ✨')
            document.getElementById('message').innerHTML = '';
    }, 1500);
}

function saveDrawing() {
    const imageData = canvas.toDataURL('image/png');
    fetch('save_drawing.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'img=' + encodeURIComponent(imageData)
    })
    .then(res => res.text())
    .then(data => {
        document.getElementById('message').innerHTML = '💾 ' + data;
        setTimeout(() => {
            if (document.getElementById('message').innerHTML.includes('💾'))
                document.getElementById('message').innerHTML = '';
        }, 3000);
    })
    .catch(err => {
        document.getElementById('message').innerHTML = '❌ Save failed: ' + err;
    });
}