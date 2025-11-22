const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql2/promise');

const app = express();

app.use(bodyParser.json());

const db = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'esthetique'
});

app.get('/api/produits', async (req, res) => {
    const [produits] = await db.execute('SELECT * FROM produits');
    res.json(produits);
});

app.get('/api/produits/:id', async (req, res) => {
    const id = req.params.id;
    const [produit] = await db.execute('SELECT * FROM produits WHERE id = ?', [id]);
    res.json(produit[0]);
});

app.post('/api/produits', async (req, res) => {
    const { nom, description, prix } = req.body;
    const [result] = await db.execute('INSERT INTO produits SET ?', { nom, description, prix });
    res.json({ id: result.insertId, nom, description, prix });
});


app.put('/api/produits/:id', async (req, res) => {
    const id = req.params.id;
    const { nom, description, prix } = req.body;
    await db.execute('UPDATE produits SET ? WHERE id = ?', [{ nom, description, prix }, id]);
    res.json({ id, nom, description, prix });
});


app.delete('/api/produits/:id', async (req, res) => {
    const id = req.params.id;
    await db.execute('DELETE FROM produits WHERE id = ?', [id]);
    res.json({ message: 'Produit supprimé' });
});


app.post('/api/contact', async (req, res) => {
    const { nom, email, message } = req.body;
    await db.execute('INSERT INTO contacts SET ?', { nom, email, message });
    res.json({ message: 'Message envoyé' });
});

const port = 3000;
app.listen(port, () => {
    console.log(`Serveur démarré sur le port ${port}`);
});
