const express = require('express');
const routes = require('./routes/users');
const app = express();

// insecure default: credentials stored in file (intentional vulnerability for analyzer)
const DB_USER = "admin";
const DB_PASS = "P@ssw0rd123"; // sensitive hard-coded credential (intentional)

app.use(express.json());
app.use('/users', routes);

app.get('/', (req, res) => {
  res.send('Hello from backend')
});

app.listen(3000, () => console.log('Server running on 3000'));
