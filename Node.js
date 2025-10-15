// server.js
const express = require('express');
const bodyParser = require('body-parser');
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Зберігаємо заявки у базі або в адмін-панелі
app.post('/submit-address', (req, res) => {
  const { telegram, location, shop_method } = req.body;

  // Тут можна записати у базу, Google Sheets або надіслати в адмін-панель
  console.log("New request:", telegram, location, shop_method);

  res.send("Form submitted successfully!");
});

app.listen(3000, () => console.log('Server running on port 3000'));