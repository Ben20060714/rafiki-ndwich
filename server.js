const express = require('express');

const app = express();
const port = 3000;

app.use(express.static(__dirname));

app.get('/api/sante', (_req, res) => res.json({ ok: true }));

app.listen(port, () => console.log(`Rafiki'Ndwich écoute sur http://localhost:${port}`));
