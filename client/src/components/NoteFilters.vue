<template>
  <div class="card shadow-sm mb-3">
    <div class="card-body">
      <div class="row g-2">
        <div class="col-md-5">
          <input
            type="text"
            class="form-control"
            :value="filters.search"
            @input="updateField('search', $event.target.value)"
            placeholder="Поиск по заголовку и тексту..."
          />
        </div>

        <div class="col-md-4">
          <select
            class="form-select"
            :value="filters.category"
            @change="updateField('category', $event.target.value)"
          >
            <option value="Все">Все категории</option>
            <option v-for="cat in categories" :key="cat" :value="cat">
              {{ cat }}
            </option>
          </select>
        </div>

        <div class="col-md-3">
          <select
            class="form-select"
            :value="filters.sortBy"
            @change="updateField('sortBy', $event.target.value)"
          >
            <option value="newest">Сначала новые</option>
            <option value="priority">По приоритету</option>
            <option value="title">По алфавиту</option>
          </select>
        </div>
      </div>

      <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mt-3">
        <div class="d-flex flex-wrap gap-3 align-items-center">
          <div>
            <div
              class="form-check form-check-inline"
              v-for="opt in statusOptions"
              :key="opt.value"
            >
              <input
                class="form-check-input"
                type="radio"
                name="statusFilter"
                :id="'status-' + opt.value"
                :value="opt.value"
                :checked="filters.status === opt.value"
                @change="updateField('status', opt.value)"
              />
              <label class="form-check-label" :for="'status-' + opt.value">
                {{ opt.label }}
              </label>
            </div>
          </div>

          <div class="form-check mb-0">
            <input
              class="form-check-input"
              type="checkbox"
              id="onlyPinnedFilter"
              :checked="filters.onlyPinned"
              @change="updateField('onlyPinned', $event.target.checked)"
            />
            <label class="form-check-label" for="onlyPinnedFilter">
              Только закрепленные
            </label>
          </div>
        </div>

        <button
          type="button"
          class="btn btn-sm btn-outline-secondary"
          @click="$emit('reset')"
        >
          Сбросить
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'NoteFilters',
  props: {
    filters: {
      type: Object,
      required: true
    },
    categories: {
      type: Array,
      required: true
    }
  },
  emits: ['update:filters', 'reset'],
  data() {
    return {
      statusOptions: [
        { value: 'all', label: 'Все' },
        { value: 'active', label: 'Активные' },
        { value: 'done', label: 'Выполненные' }
      ]
    };
  },
  methods: {
    updateField(key, value) {
      this.$emit('update:filters', {
        ...this.filters,
        [key]: value
      });
    }
  }
};
</script>
