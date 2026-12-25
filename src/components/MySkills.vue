<script setup lang="ts">
import { Skills, Type } from '@/data/Skills'
import { computed, ref } from 'vue'
import Chip from './Chip.vue'
import MyButton from './MyButton.vue'

const selectedType = ref(Type.FRONTEND)

const filteredSkills = computed(() =>
  Object.values(Skills).filter((skill) => skill.type === selectedType.value),
)
</script>

<template>
  <div class="skills">
    <nav class="tabs">
      <MyButton
        v-for="label in Type"
        :key="label"
        variant="tab"
        :text="label"
        :active="selectedType === label"
        @click="selectedType = label"
      ></MyButton>
    </nav>
    <div class="content">
      <Chip v-for="skill in filteredSkills" :key="skill.name" :text="skill.name"></Chip>
    </div>
  </div>
</template>

<style scoped>
.skills {
  width: min(var(--text-width), 100%);
}

.tabs {
  display: flex;
  flex-wrap: wrap;
}

.content {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(var(--chip-min-width), 1fr));
  gap: var(--space-m);
  padding: var(--space-m);
  border: var(--border-thin) solid var(--color-accent);
}

.content .chip {
  padding: var(--space-s);
}
</style>
