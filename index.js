const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

let users = [];
let id = 1;

// GET semua user
app.get('/users', (req, res) => {
  res.json(users);
});

// POST tambah user
app.post('/users', (req, res) => {
  const { username, email, password } = req.body;
  const user = { id: id++, username, email, password };
  users.push(user);
  res.json(user);
});

// PUT edit user
app.put('/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  user.username = req.body.username;
  user.email = req.body.email;
  user.password = req.body.password;

  res.json(user);
});

// DELETE user
app.delete('/users/:id', (req, res) => {
  users = users.filter(u => u.id !== parseInt(req.params.id));
  res.json({ message: 'User deleted' });
});

app.listen(3000, () => {
  console.log('API running on port 3000');
});
