const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
	host: 'localhost',
	user: 'root',
	password: '',
	database: 'agence_voyage'
});

// Verify connection on startup
db.connect(err => {
	if (err) {
		console.error("DATABASE CONNECTION FAILED:", err.message);
	} else {
		console.log("CONNECTED TO MYSQL");
	}
});

// GET all packages
app.get('/api/forfaits', (req, res) => {
	db.query('SELECT * FROM forfaits', (err, results) => {
		if (err) {
			console.error("GET ERROR:", err.message);
			return res.status(500).send(err);
		}
		res.json(results);
	});
});

// POST a new package
app.post('/api/forfaits', (req, res) => {
//	console.log("Incoming POST data:", req.body);
	const { nom, description, prix, image, categorie } = req.body;
	const sql = 'INSERT INTO forfaits (nom, description, prix, image, categorie) VALUES (?, ?, ?, ?, ?)';
	
	db.query(sql, [nom, description, prix, image, categorie], (err, result) => {
		if (err) {
			console.error("POST ERROR:", err.message);
			return res.status(500).send(err);
		}
		res.json({ id: result.insertId, ...req.body });
	});
});

// DELETE a package
app.delete('/api/forfaits/:id', (req, res) => {
	db.query('DELETE FROM forfaits WHERE id = ?', [req.params.id], (err, result) => {
		if (err) {
			console.error("DELETE ERROR:", err.message);
			return res.status(500).send(err);
		}
		res.json({ message: 'Deleted' });
	});
});

// UPDATE a package
app.post('/api/forfaits/update/:id', (req, res) => {
	const { nom, description, prix, image, categorie } = req.body;
	const sql = 'UPDATE forfaits SET nom = ?, description = ?, prix = ?, image = ?, categorie = ? WHERE id = ?';
	
	db.query(sql, [nom, description, prix, image, categorie, req.params.id], (err, result) => {
		if (err) {
			console.error("UPDATE ERROR:", err.message);
			return res.status(500).send(err);
		}
		res.json({ message: 'Updated successfully' });
	});
});

app.listen(3000, () => console.log('Server active on http://localhost:3000'));