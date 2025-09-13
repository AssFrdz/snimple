const express = require('express');
const fs = require("fs/promises")
const path = require('path');
const app = express();
const port = 3000;

app.use(express.json());

app.use(express.static('src'));


app.get('/api/data', async (req, res) => {
  try {
    const data = await fs.readFile('src/data.json', 'utf8');
    res.json(JSON.parse(data));
  } catch (error) {
    res.status(500).send('Erreur lors de la lecture des données');
  }
});

app.post('/api/data', async (req, res) => {
  try {
    await fs.writeFile('src/data.json', JSON.stringify(req.body, null, 2));
    res.send('Données mises à jour');
  } catch (error) {
    res.status(500).send('Erreur lors de l’écriture des données');
  }
});


app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'src/index.html'));
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});

