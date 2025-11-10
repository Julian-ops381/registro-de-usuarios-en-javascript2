
const express = require('express');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const cors = require('cors');

const app = express();
const PORT = 3000;
const USUARIOS_FILE = path.join(__dirname, 'usuarios.json');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname)); // Servir index.html y main.js

// Crear archivo usuarios.json si no existe
if (!fs.existsSync(USUARIOS_FILE)) {
  fs.writeFileSync(USUARIOS_FILE, JSON.stringify([] , null, 2));
}

app.post('/register', async (req, res) => {
  try {
    const { nombre, username, password, correo } = req.body;

    if (!nombre || !username || !password || !correo) {
      return res.status(400).json({ error: 'Faltan campos obligatorios.' });
    }

    const raw = fs.readFileSync(USUARIOS_FILE, 'utf8');
    const usuarios = JSON.parse(raw || '[]');

    const existe = usuarios.find(u => u.username === username || u.correo === correo);
    if (existe) {
      return res.status(409).json({ error: 'Usuario o correo ya registrado.' });
    }

    const hashed = await bcrypt.hash(password, 10);

    const nuevoUsuario = {
      id: Date.now(),
      nombre,
      username,
      correo,
      passwordHash: hashed,
      creadoEn: new Date().toISOString()
    };

    usuarios.push(nuevoUsuario);
    fs.writeFileSync(USUARIOS_FILE, JSON.stringify(usuarios, null, 2), 'utf8');

    return res.status(201).json({ message: 'Usuario registrado correctamente.' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Error del servidor.' });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Servidor escuchando en http://localhost:${PORT}`);
});
