<script setup lang="ts">
import { Projects } from '@/data/Projects'
import { ref } from 'vue'
import MyButton from './MyButton.vue'
import ProjectList from './ProjectList.vue'

const isExpanded = ref(false)
const featuredProjects = Projects.filter((project) => project.featured)
const otherProjects = Projects.filter((project) => !project.featured)
</script>

<template>
  <ProjectList :projects="featuredProjects"></ProjectList>

  <MyButton
    class="toggle"
    variant="accent"
    :text="isExpanded ? 'Fermer les projets' : `Afficher tous les projets (${Projects.length})`"
    :aria-expanded="isExpanded"
    @click="isExpanded = !isExpanded"
  ></MyButton>

  <div :class="['drawer', { open: isExpanded }]" :inert="!isExpanded">
    <div class="drawer-content">
      <ProjectList :projects="otherProjects"></ProjectList>
    </div>
  </div>
</template>

<style scoped>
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
