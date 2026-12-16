<template>
  <nav class="navbar navbar-dark bg-primary mb-4 shadow-sm">
    <div class="container d-flex justify-content-between align-items-center">
      <span class="navbar-brand mb-0 h1">Мои заметки</span>
      <div class="d-flex gap-2">
        <span class="badge bg-light text-dark">Всего: {{ totalCount }}</span>
        <span class="badge bg-warning text-dark">Активных: {{ activeCount }}</span>
        <span class="badge bg-success">Выполнено: {{ doneCount }}</span>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'AppNavbar',
  props: {
    totalCount: {
      type: Number,
      default: 0
    },
    activeCount: {
      type: Number,
      default: 0
    },
    doneCount: {
      type: Number,
      default: 0
    }
  }
};
</script>
