const { readNotes, writeNotes } = require('../storage/notesStore');

function getAllNotes(req, res) {
  const notes = readNotes();
  res.json(notes);
}

function createNote(req, res) {
  const { title, text, category, priority, tags, pinned, done } = req.body;

  if (!title || !String(title).trim()) {
    return res.status(400).json({ message: 'Заголовок обязателен' });
  }

  const notes = readNotes();
  const newNote = {
    id: Date.now(),
    title: String(title).trim(),
    text: text ? String(text).trim() : '',
    category: category || 'Учеба',
    priority: priority || 'Средний',
    tags: Array.isArray(tags) ? tags : [],
    pinned: Boolean(pinned),
    done: Boolean(done),
    createdAt: new Date().toLocaleDateString('ru-RU')
  };

  notes.unshift(newNote);
  writeNotes(notes);
  res.status(201).json(newNote);
}

function updateNote(req, res) {
  const id = Number(req.params.id);
  const notes = readNotes();
  const index = notes.findIndex(note => note.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Заметка не найдена' });
  }

  const current = notes[index];
  const updated = {
    ...current,
    title: req.body.title !== undefined ? String(req.body.title).trim() : current.title,
    text: req.body.text !== undefined ? String(req.body.text).trim() : current.text,
    category: req.body.category !== undefined ? req.body.category : current.category,
    priority: req.body.priority !== undefined ? req.body.priority : current.priority,
    tags: Array.isArray(req.body.tags) ? req.body.tags : current.tags,
    pinned: req.body.pinned !== undefined ? Boolean(req.body.pinned) : current.pinned,
    done: req.body.done !== undefined ? Boolean(req.body.done) : current.done
  };

  notes[index] = updated;
  writeNotes(notes);
  res.json(updated);
}

function deleteNote(req, res) {
  const id = Number(req.params.id);
  const notes = readNotes();
  const exists = notes.some(note => note.id === id);

  if (!exists) {
    return res.status(404).json({ message: 'Заметка не найдена' });
  }

  const filtered = notes.filter(note => note.id !== id);
  writeNotes(filtered);
  res.json({ success: true });
}

module.exports = {
  getAllNotes,
  createNote,
  updateNote,
  deleteNote
};
