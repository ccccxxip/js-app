const fs = require('fs');
const path = require('path');

const dataFile = path.join(__dirname, '..', 'data', 'notes.json');

function readNotes() {
  if (!fs.existsSync(dataFile)) {
    fs.mkdirSync(path.dirname(dataFile), { recursive: true });
    fs.writeFileSync(dataFile, '[]', 'utf-8');
  }
  const content = fs.readFileSync(dataFile, 'utf-8');
  return JSON.parse(content || '[]');
}

function writeNotes(notes) {
  fs.writeFileSync(dataFile, JSON.stringify(notes, null, 2), 'utf-8');
}

module.exports = {
  readNotes,
  writeNotes
};
