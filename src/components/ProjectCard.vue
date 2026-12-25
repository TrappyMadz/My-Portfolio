<script setup lang="ts">
import { MAIN_SKILLS_COUNT, type Project } from '@/data/Projects'
import Chip from './Chip.vue'
import MyButton from './MyButton.vue'

defineProps<{
  project: Project
}>()
</script>

<template>
  <article class="card">
    <h3 class="title block">{{ project.name }}</h3>
    <div class="preview">
      <img v-if="project.image" :src="project.image" :alt="project.name" loading="lazy" />
      <span v-else class="placeholder">> {{ project.skills[0]?.name }}</span>
    </div>
    <p class="summary block">{{ project.summary }}</p>
    <div class="skills">
      <p>Compétences principales :</p>
      <div class="chips">
        <Chip
          v-for="skill in project.skills.slice(0, MAIN_SKILLS_COUNT)"
          :key="skill.name"
          :text="skill.name"
        ></Chip>
      </div>
    </div>
    <div v-if="project.code || project.demo" class="links">
      <MyButton v-if="project.code" text="Code" :href="project.code"></MyButton>
      <MyButton v-if="project.demo" text="Voir le projet" :href="project.demo"></MyButton>
    </div>
  </article>
</template>

<style scoped>
.card {
  width: var(--card-width);
  height: var(--card-height);
  padding-bottom: var(--space-s);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-m);
  background-color: var(--color-card);
  border: var(--card-frame-width) outset var(--color-frame);
  border-radius: var(--radius);
  box-shadow: var(--shadow-card);
  color: var(--color-text);
  transition: transform var(--transition-fast);
}

.card:hover {
  transform: var(--transform-hover);
  box-shadow: var(--shadow-card-hover);
}

.block {
  width: var(--card-inner-width);
  padding: var(--space-xs);
  background-color: var(--color-card-light);
  border-radius: var(--radius-small);
  color: var(--color-text-dark);
}

.title {
  min-height: calc(var(--title-lines) * var(--line-height-title) * 1em + 2 * var(--space-xs));
  margin-top: var(--space-m);
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-size: var(--font-size-card-title);
  line-height: var(--line-height-title);
}

.preview {
  width: var(--card-inner-width);
  aspect-ratio: var(--preview-ratio);
  display: flex;
  align-items: center;
  justify-content: center;
  border: var(--space-xs) solid var(--color-frame);
  border-radius: var(--radius-small);
  background-color: var(--color-background-dark);
  overflow: hidden;
}

.preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.placeholder {
  color: var(--color-accent);
  font-size: var(--font-size-card-title);
}

.summary {
  height: calc(var(--summary-lines) * var(--line-height-text) * 1em + 2 * var(--space-xs));
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: var(--summary-lines);
  line-clamp: var(--summary-lines);
  overflow: hidden;
  line-height: var(--line-height-text);
}

.skills {
  text-align: center;
}

.chips {
  margin-top: var(--space-xs);
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-s);
}
.links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-s);
}
</style>
