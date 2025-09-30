require('dotenv').config();
const express = require('express');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send('everything is working fine');
});

app.listen(process.env.PORT , () => {
  console.log('Server is running on port 3000');
});