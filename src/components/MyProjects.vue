<script setup lang="ts">
import { Projects } from '@/data/Projects'
import { ref } from 'vue'
import MyButton from './MyButton.vue'
import ProjectCard from './ProjectCard.vue'

const isExpanded = ref(false)
const featuredProjects = Projects.filter((project) => project.featured)
const otherProjects = Projects.filter((project) => !project.featured)
</script>

<template>
  <div class="cards">
    <ProjectCard
      v-for="project in featuredProjects"
      :key="project.name"
      :project="project"
    ></ProjectCard>
  </div>

  <MyButton
    class="toggle"
    variant="accent"
    :text="isExpanded ? 'Fermer les projets' : `Afficher tous les projets (${Projects.length})`"
    :aria-expanded="isExpanded"
    @click="isExpanded = !isExpanded"
  ></MyButton>

  <div :class="['drawer', { open: isExpanded }]" :inert="!isExpanded">
    <div class="drawer-content">
      <div class="cards">
        <ProjectCard
          v-for="project in otherProjects"
          :key="project.name"
          :project="project"
        ></ProjectCard>
      </div>
    </div>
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

.toggle {
  width: min(var(--wide-button-width), 100%);
}

.drawer {
  width: 100%;
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows var(--transition);
}

.drawer.open {
  grid-template-rows: 1fr;
}

.drawer-content {
  overflow: hidden;
}

.drawer.open .drawer-content {
  padding: var(--space-m) 0;
}
</style>
