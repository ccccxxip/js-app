<template>
  <div
    class="card shadow-sm"
    :class="{ 'border-primary': note.pinned, 'note-card-done': note.done }"
  >
    <div class="card-body">
      <div class="d-flex justify-content-between align-items-start mb-2">
        <div>
          <h5
            class="card-title mb-1"
            :class="{ 'text-decoration-line-through text-muted': note.done }"
          >
            <span v-if="note.pinned" class="me-1">[Закреплено]</span>{{ note.title }}
          </h5>

          <div class="d-flex flex-wrap gap-2 align-items-center">
            <span class="badge bg-secondary">{{ note.category }}</span>
            <span class="badge" :class="priorityBadgeClass">
              Приоритет: {{ note.priority }}
            </span>
            <span
              v-for="tag in note.tags"
              :key="tag"
              class="badge bg-info text-dark"
            >
              #{{ tag }}
            </span>
            <small class="text-muted">{{ note.createdAt }}</small>
          </div>
        </div>
      </div>

      <p
        v-if="note.text"
        class="card-text note-text mt-2 mb-3"
        :class="{ 'text-muted': note.done }"
      >
        {{ note.text }}
      </p>

      <div class="d-flex justify-content-between align-items-center border-top pt-2">
        <div class="form-check mb-0">
          <input
            class="form-check-input"
            type="checkbox"
            :id="'done-check-' + note.id"
            :checked="note.done"
            @change="$emit('toggle-done', note)"
          />
          <label class="form-check-label" :for="'done-check-' + note.id">
            Выполнено
          </label>
        </div>

        <div class="d-flex gap-2">
          <button
            type="button"
            class="btn btn-sm btn-outline-primary"
            @click="$emit('edit', note)"
          >
            Изменить
          </button>
          <button
            type="button"
            class="btn btn-sm btn-outline-danger"
            @click="$emit('delete', note.id)"
          >
            Удалить
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'NoteCard',
  props: {
    note: {
      type: Object,
      required: true
    }
  },
  emits: ['toggle-done', 'edit', 'delete'],
  computed: {
    priorityBadgeClass() {
      if (this.note.priority === 'Высокий') return 'bg-danger';
      if (this.note.priority === 'Средний') return 'bg-warning text-dark';
      return 'bg-success';
    }
  }
};
</script>
