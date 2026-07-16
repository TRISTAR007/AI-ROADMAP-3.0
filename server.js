const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const dataPath = path.join(__dirname, 'users.json');

// In-memory user storage for Vercel (since Vercel filesystem is read-only)
let memoryUsers = {};
try {
  const raw = fs.readFileSync(dataPath, 'utf8');
  memoryUsers = JSON.parse(raw || '{}');
} catch (error) {
  console.log('No users.json found, starting with empty memory');
}

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

function readUsers() {
  return memoryUsers;
}

function writeUsers(users) {
  memoryUsers = users;
  // Note: On Vercel, this won't persist across restarts
  try {
    fs.writeFileSync(dataPath, JSON.stringify(users, null, 2), 'utf8');
  } catch (e) {
    console.log('Filesystem is read-only, skipping persistence');
  }
}

app.post('/api/signup', (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required.' });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const users = readUsers();
  if (users[normalizedEmail]) {
    return res.status(409).json({ error: 'User already exists.' });
  }

  const user = {
    displayName: name,
    email: normalizedEmail,
    password,
    xp: 0,
    progress: 0,
    coursesCompleted: '0/6',
    dailyGoal: 0,
    streakCount: 0,
    notes: '',
    settings: {
      theme: 'dark',
      fontSize: 'medium',
      language: 'en'
    },
    quizResults: [],
    certificates: [],
    enrolledCourses: [],
    completedLessons: []
  };

  users[normalizedEmail] = user;
  writeUsers(users);

  return res.json({ user });
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const users = readUsers();
  const user = users[normalizedEmail];
  if (!user || user.password !== password) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  return res.json({ user });
});

app.get('/api/user', (req, res) => {
  const email = (req.query.email || '').trim().toLowerCase();
  if (!email) {
    return res.status(400).json({ error: 'Email is required.' });
  }

  const users = readUsers();
  const user = users[email];
  if (!user) {
    return res.status(404).json({ error: 'User not found.' });
  }

  return res.json({ user });
});

app.put('/api/user', (req, res) => {
  const user = req.body;
  if (!user || !user.email) {
    return res.status(400).json({ error: 'User email is required.' });
  }

  const normalizedEmail = user.email.trim().toLowerCase();
  const users = readUsers();
  const existing = users[normalizedEmail];
  if (!existing) {
    return res.status(404).json({ error: 'User not found.' });
  }

  users[normalizedEmail] = {
    ...existing,
    ...user,
    email: normalizedEmail
  };
  writeUsers(users);
  return res.json({ user: users[normalizedEmail] });
});

// Catch-all route for SPA support
app.get('*', (req, res) => {
  if (!req.path.startsWith('/api/')) {
    res.sendFile(path.join(__dirname, 'index.html'));
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
