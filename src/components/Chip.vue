<script setup lang="ts">
defineProps<{
  text: string
}>()
</script>

<template>
  <span class="chip">{{ text }}</span>
</template>

<style scoped>
.chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-xs) var(--space-s);
  border-radius: var(--radius-pill);
  background-color: var(--color-white);
  color: var(--color-text-dark);
  font-family: var(--font-main);
  text-align: center;
}
</style>
