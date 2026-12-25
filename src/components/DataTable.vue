<script setup lang="ts">
import type { TimelineEntry } from '@/data/Timeline'

defineProps<{
  firstColumn: string
  entries: TimelineEntry[]
}>()
</script>

<template>
  <table class="data-table">
    <thead>
      <tr>
        <th>{{ firstColumn }}</th>
        <th>Description</th>
        <th>Date</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="entry in entries" :key="entry.title">
        <td class="title">
          {{ entry.title }}
          <span v-if="entry.place" class="place">({{ entry.place }})</span>
        </td>
        <td>{{ entry.description }}</td>
        <td class="date">{{ entry.date }}</td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
.data-table {
  width: 100%;
  border: var(--border-width) solid var(--color-white);
  border-collapse: collapse;
  text-align: left;
}

th {
  padding: var(--space-xs);
  background: var(--color-white);
  color: var(--color-table-header);
  text-align: center;
  border-left: var(--border-width) solid var(--color-table-header);
}

th:first-child {
  border-left: none;
}

td {
  padding: var(--space-m);
  border-bottom: var(--border-width) solid var(--color-white);
  font-size: var(--font-size-small);
  line-height: var(--line-height-text);
}

.title {
  font-weight: bold;
}

.place {
  display: block;
  font-weight: normal;
  color: var(--color-text-soft);
}

.date {
  white-space: nowrap;
}

@media (max-width: 768px) {
  thead {
    display: none;
  }

  tr,
  td {
    display: block;
  }

  tr {
    padding: var(--space-m);
    border-bottom: var(--border-width) solid var(--color-white);
  }

  td {
    padding: 0 0 var(--space-s);
    border: none;
  }

  .date {
    white-space: normal;
    color: var(--color-accent);
  }
}
</style>
