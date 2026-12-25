<script setup lang="ts">
import MyButton from './MyButton.vue'

defineProps<{
  id: string
  title: string
  next?: { text: string; whereToGo: string }
}>()
</script>

<template>
  <section :id="id" class="page-section">
    <h2>{{ title }}</h2>
    <slot></slot>
    <MyButton
      v-if="next"
      class="next"
      :text="next.text"
      :where-to-go="next.whereToGo"
    ></MyButton>
  </section>
</template>

<style scoped>
.page-section {
  width: var(--content-width);
  min-height: 100dvh;
  margin: auto;
  padding-top: var(--space-xl);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-l);
}

h2 {
  font-size: var(--font-size-section-title);
}

.next {
  margin-top: auto;
  margin-bottom: var(--space-xl);
}
</style>
