<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>✨ Glitter Drawing Pad ✨</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>💖 Glitter Pad 💖</h1>
        <p class="subtitle">Draw something magical ✨</p>

        <canvas id="glitterCanvas" width="600" height="400"></canvas>

        <div class="toolbar">
            <button onclick="clearCanvas()">🧽 Clear</button>
            <button onclick="saveDrawing()">💾 Save to Server</button>
            <button id="colorPickerBtn">🌈 Change Glitter Color</button>
            <input type="color" id="penColor" value="#ff69b4">
        </div>

        <div id="message"></div>

        <div class="github-lesson">
            <h3>📘 GitHub Learning Task</h3>
            <p>1. Upload this project to GitHub.<br>
            2. Two people clone the repo.<br>
            3. Edit <code>save_drawing.php</code> at the SAME LINE.<br>
            4. Commit & push — see merge conflict!<br>
            5. Understand how GitHub prevents errors.</p>
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>