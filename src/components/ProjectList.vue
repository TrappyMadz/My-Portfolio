<script setup lang="ts">
import type { Project } from '@/data/Projects'
import ProjectCard from './ProjectCard.vue'

defineProps<{
  projects: Project[]
}>()
</script>

<template>
  <div class="cards">
    <ProjectCard v-for="project in projects" :key="project.name" :project="project"></ProjectCard>
  </div>
</template>

<style scoped>
.cards {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
  gap: var(--space-xl);
}
</style>
