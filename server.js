const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Password check endpoint
app.post('/api/auth', (req, res) => {
  const { password } = req.body;
  const DEMO_PASSWORD = process.env.DEMO_PASSWORD;
  if (!DEMO_PASSWORD) {
    return res.status(503).json({ ok: false, error: 'Demo access is not configured' });
  }
  if (password === DEMO_PASSWORD) {
    res.json({ ok: true });
  } else {
    res.status(401).json({ ok: false, error: 'Incorrect password' });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname,  'index.html'));
});

app.listen(port, () => {
  console.log(`SkillBridge Arabia Demo on port ${port}`);
});
