<template>
  <div class="card shadow-sm">
    <div class="card-body">
      <h5 class="card-title mb-3">
        {{ editingNote ? 'Редактирование заметки' : 'Новая заметка' }}
      </h5>

      <form @submit.prevent="handleSubmit">
        <div class="mb-3">
          <label class="form-label">Заголовок</label>
          <input
            type="text"
            class="form-control"
            v-model.trim="form.title"
            placeholder="Введите заголовок заметки"
            required
          />
        </div>

        <div class="mb-3">
          <label class="form-label">Текст заметки</label>
          <textarea
            class="form-control"
            rows="3"
            v-model.trim="form.text"
            placeholder="Введите описание"
          ></textarea>
        </div>

        <div class="mb-3">
          <label class="form-label">Категория</label>
          <select class="form-select" v-model="form.category">
            <option v-for="cat in categories" :key="cat" :value="cat">
              {{ cat }}
            </option>
          </select>
        </div>

        <div class="mb-3">
          <label class="form-label d-block">Приоритет</label>
          <div
            class="form-check form-check-inline"
            v-for="item in priorities"
            :key="item"
          >
            <input
              class="form-check-input"
              type="radio"
              name="notePriority"
              :id="'priority-' + item"
              :value="item"
              v-model="form.priority"
            />
            <label class="form-check-label" :for="'priority-' + item">
              {{ item }}
            </label>
          </div>
        </div>

        <div class="mb-3">
          <label class="form-label d-block">Теги</label>
          <div
            class="form-check form-check-inline"
            v-for="tag in availableTags"
            :key="tag"
          >
            <input
              class="form-check-input"
              type="checkbox"
              :id="'tag-' + tag"
              :value="tag"
              v-model="form.tags"
            />
            <label class="form-check-label" :for="'tag-' + tag">
              {{ tag }}
            </label>
          </div>
        </div>

        <div class="mb-3 border-top pt-2">
          <div class="form-check">
            <input
              class="form-check-input"
              type="checkbox"
              id="pinnedInput"
              v-model="form.pinned"
            />
            <label class="form-check-label" for="pinnedInput">
              Закрепить заметку наверху
            </label>
          </div>

          <div class="form-check mt-1">
            <input
              class="form-check-input"
              type="checkbox"
              id="doneInput"
              v-model="form.done"
            />
            <label class="form-check-label" for="doneInput">
              Отметить как выполненную
            </label>
          </div>
        </div>

        <div class="d-flex gap-2">
          <button type="submit" class="btn btn-primary w-100">
            {{ editingNote ? 'Сохранить' : 'Добавить заметку' }}
          </button>
          <button
            v-if="editingNote"
            type="button"
            class="btn btn-outline-secondary"
            @click="handleCancel"
          >
            Отмена
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: 'NoteForm',
  props: {
    categories: {
      type: Array,
      required: true
    },
    editingNote: {
      type: Object,
      default: null
    }
  },
  emits: ['save', 'cancel'],
  data() {
    return {
      priorities: ['Низкий', 'Средний', 'Высокий'],
      availableTags: ['Важное', 'Срочно', 'Идея', 'Дом'],
      form: this.getEmptyForm()
    };
  },
  watch: {
    editingNote: {
      immediate: true,
      handler(note) {
        if (note) {
          this.form = {
            title: note.title,
            text: note.text,
            category: note.category,
            priority: note.priority,
            tags: Array.isArray(note.tags) ? [...note.tags] : [],
            pinned: Boolean(note.pinned),
            done: Boolean(note.done)
          };
        } else {
          this.form = this.getEmptyForm();
        }
      }
    }
  },
  methods: {
    getEmptyForm() {
      return {
        title: '',
        text: '',
        category: 'Учеба',
        priority: 'Средний',
        tags: [],
        pinned: false,
        done: false
      };
    },
    handleSubmit() {
      if (!this.form.title) return;
      this.$emit('save', { ...this.form, tags: [...this.form.tags] });
      if (!this.editingNote) {
        this.form = this.getEmptyForm();
      }
    },
    handleCancel() {
      this.form = this.getEmptyForm();
      this.$emit('cancel');
    }
  }
};
</script>
