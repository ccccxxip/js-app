const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const notesRoutes = require('./routes/notesRoutes');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use('/api/notes', notesRoutes);

const distPath = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
