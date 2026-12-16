<template>
  <div>
    <AppNavbar
      :total-count="notes.length"
      :active-count="activeCount"
      :done-count="doneCount"
    />

    <div class="container pb-5">
      <div v-if="errorMessage" class="alert alert-danger">
        {{ errorMessage }}
      </div>

      <div class="row g-4">
        <div class="col-lg-4">
          <NoteForm
            :categories="categories"
            :editing-note="editingNote"
            @save="handleSaveNote"
            @cancel="editingNote = null"
          />
        </div>

        <div class="col-lg-8">
          <NoteFilters
            v-model:filters="filters"
            :categories="categories"
            @reset="resetFilters"
          />

          <div v-if="loading" class="text-center text-muted py-4">
            Загрузка заметок...
          </div>

          <div
            v-else-if="filteredNotes.length === 0"
            class="alert alert-secondary text-center"
          >
            Заметки не найдены
          </div>

          <div v-else class="d-flex flex-column gap-3">
            <NoteCard
              v-for="note in filteredNotes"
              :key="note.id"
              :note="note"
              @toggle-done="handleToggleDone"
              @edit="editingNote = $event"
              @delete="handleDeleteNote"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import AppNavbar from './components/AppNavbar.vue';
import NoteForm from './components/NoteForm.vue';
import NoteFilters from './components/NoteFilters.vue';
import NoteCard from './components/NoteCard.vue';
import {
  fetchNotes,
  createNote,
  updateNote,
  deleteNote
} from './api/notesApi';

export default {
  name: 'App',
  components: {
    AppNavbar,
    NoteForm,
    NoteFilters,
    NoteCard
  },
  data() {
    return {
      notes: [],
      loading: false,
      errorMessage: '',
      editingNote: null,
      categories: ['Учеба', 'Работа', 'Личное', 'Покупки', 'Идеи'],
      filters: this.getDefaultFilters()
    };
  },
  computed: {
    doneCount() {
      return this.notes.filter(n => n.done).length;
    },
    activeCount() {
      return this.notes.length - this.doneCount;
    },
    filteredNotes() {
      const priorityWeight = {
        'Высокий': 3,
        'Средний': 2,
        'Низкий': 1
      };

      const query = this.filters.search.trim().toLowerCase();

      return this.notes
        .filter(note => {
          const matchesSearch =
            !query ||
            note.title.toLowerCase().includes(query) ||
            note.text.toLowerCase().includes(query);

          const matchesCategory =
            this.filters.category === 'Все' ||
            note.category === this.filters.category;

          const matchesStatus =
            this.filters.status === 'all' ||
            (this.filters.status === 'active' && !note.done) ||
            (this.filters.status === 'done' && note.done);

          const matchesPinned = !this.filters.onlyPinned || note.pinned;

          return matchesSearch && matchesCategory && matchesStatus && matchesPinned;
        })
        .sort((a, b) => {
          if (a.pinned !== b.pinned) {
            return Number(b.pinned) - Number(a.pinned);
          }
          if (this.filters.sortBy === 'priority') {
            return (priorityWeight[b.priority] || 0) - (priorityWeight[a.priority] || 0);
          }
          if (this.filters.sortBy === 'title') {
            return a.title.localeCompare(b.title, 'ru');
          }
          return b.id - a.id;
        });
    }
  },
  methods: {
    getDefaultFilters() {
      return {
        search: '',
        category: 'Все',
        sortBy: 'newest',
        status: 'all',
        onlyPinned: false
      };
    },
    resetFilters() {
      this.filters = this.getDefaultFilters();
    },
    async loadAllNotes() {
      this.loading = true;
      this.errorMessage = '';
      try {
        this.notes = await fetchNotes();
      } catch (err) {
        this.errorMessage = 'Не удалось загрузить заметки с сервера';
      } finally {
        this.loading = false;
      }
    },
    async handleSaveNote(formData) {
      this.errorMessage = '';
      try {
        if (this.editingNote) {
          const updated = await updateNote(this.editingNote.id, formData);
          const index = this.notes.findIndex(n => n.id === updated.id);
          if (index !== -1) {
            this.notes.splice(index, 1, updated);
          }
          this.editingNote = null;
        } else {
          const created = await createNote(formData);
          this.notes.unshift(created);
        }
      } catch (err) {
        this.errorMessage = 'Не удалось сохранить заметку на сервере';
      }
    },
    async handleToggleDone(note) {
      this.errorMessage = '';
      try {
        const updated = await updateNote(note.id, { done: !note.done });
        const index = this.notes.findIndex(n => n.id === updated.id);
        if (index !== -1) {
          this.notes.splice(index, 1, updated);
        }
      } catch (err) {
        this.errorMessage = 'Не удалось обновить статус заметки';
      }
    },
    async handleDeleteNote(id) {
      this.errorMessage = '';
      try {
        await deleteNote(id);
        this.notes = this.notes.filter(n => n.id !== id);
        if (this.editingNote && this.editingNote.id === id) {
          this.editingNote = null;
        }
      } catch (err) {
        this.errorMessage = 'Не удалось удалить заметку';
      }
    }
  },
  mounted() {
    this.loadAllNotes();
  }
};
</script>
