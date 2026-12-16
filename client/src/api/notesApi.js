const API_URL = '/api/notes';

export async function fetchNotes() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error('Ошибка загрузки заметок');
  }
  return response.json();
}

export async function createNote(noteData) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(noteData)
  });
  if (!response.ok) {
    throw new Error('Ошибка создания заметки');
  }
  return response.json();
}

export async function updateNote(id, noteData) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(noteData)
  });
  if (!response.ok) {
    throw new Error('Ошибка обновления заметки');
  }
  return response.json();
}

export async function deleteNote(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  });
  if (!response.ok) {
    throw new Error('Ошибка удаления заметки');
  }
  return response.json();
}
