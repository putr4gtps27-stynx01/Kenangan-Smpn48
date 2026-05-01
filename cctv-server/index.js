const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CCTV Live</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      background-color: #000;
      color: #fff;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      font-family: Arial, sans-serif;
    }

    h1 {
      font-size: 28px;
      margin-bottom: 20px;
      letter-spacing: 2px;
      text-transform: uppercase;
    }

    .stream-container {
      border: 2px solid #fff;
      padding: 4px;
    }

    img {
      display: block;
      width: 640px;
      max-width: 100%;
    }

    p.status {
      margin-top: 12px;
      font-size: 13px;
      color: #aaa;
    }
  </style>
</head>
<body>
  <h1>CCTV Live</h1>
  <div class="stream-container">
    <img src="http://192.168.0.100:8080/video" alt="CCTV Stream" />
  </div>
  <p class="status">Sumber: http://192.168.0.100:8080/video</p>
</body>
</html>
  `);
});

app.listen(PORT, () => {
  console.log('Server CCTV berjalan di http://localhost:' + PORT);
});
