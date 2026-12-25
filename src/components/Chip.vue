<script setup lang="ts">
defineProps<{
  text: string
  clickable?: boolean
  active?: boolean
}>()

const emit = defineEmits<{ (e: 'click'): void }>()
</script>

<template>
  <button
    v-if="clickable"
    type="button"
    :class="['chip', 'clickable', { active }]"
    :aria-pressed="active"
    @click="emit('click')"
  >
    {{ text }}
  </button>
  <span v-else class="chip">{{ text }}</span>
</template>

<style scoped>
.chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-xs) var(--space-s);
  border: var(--border-width) solid transparent;
  border-radius: var(--radius-pill);
  background-color: var(--color-white);
  color: var(--color-text-dark);
  font-family: var(--font-main);
  font-size: inherit;
  text-align: center;
}

.clickable {
  cursor: pointer;
  transition:
    background-color var(--transition-fast),
    transform var(--transition-fast);
}

.clickable:hover {
  transform: var(--transform-chip-hover);
  background-color: var(--color-accent);
}

.clickable.active {
  border-color: var(--color-white);
  background-color: var(--color-highlight);
  color: var(--color-text);
}
</style>
