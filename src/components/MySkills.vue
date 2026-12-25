<script setup lang="ts">
import { Projects } from '@/data/Projects'
import { Skills, Type, type Skill } from '@/data/Skills'
import { scrollToSection } from '@/utils/scroll'
import { computed, nextTick, ref, shallowRef } from 'vue'
import Chip from './Chip.vue'
import MyButton from './MyButton.vue'
import ProjectList from './ProjectList.vue'

const selectedType = ref(Type.FRONTEND)
const selectedSkill = shallowRef<Skill | null>(null)

function projectsWith(skill: Skill) {
  return Projects.filter((project) => project.skills.includes(skill))
}

const filteredSkills = computed(() =>
  Object.values(Skills)
    .filter((skill) => skill.type === selectedType.value)
    .map((skill) => ({ skill, count: projectsWith(skill).length })),
)

const skillProjects = computed(() => (selectedSkill.value ? projectsWith(selectedSkill.value) : []))

function selectType(type: string) {
  selectedType.value = type
  selectedSkill.value = null
}

async function showSkill(skill: Skill | null) {
  selectedSkill.value = skill
  await nextTick()
  scrollToSection('myskills')
}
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
        @click="selectType(label)"
      ></MyButton>
    </nav>
    <div v-if="selectedSkill" class="panel results">
      <MyButton text="Retour aux compétences" small @click="showSkill(null)"></MyButton>
      <h3>Projets avec {{ selectedSkill.name }} ({{ skillProjects.length }})</h3>
      <ProjectList :projects="skillProjects"></ProjectList>
    </div>
    <div v-else class="panel chips">
      <template v-for="{ skill, count } in filteredSkills" :key="skill.name">
        <Chip
          v-if="count"
          :text="`${skill.name} (${count})`"
          clickable
          @click="showSkill(skill)"
        ></Chip>
        <Chip v-else :text="skill.name"></Chip>
      </template>
    </div>
    <p v-if="!selectedSkill" class="hint">Clique sur une compétence pour voir ses projets.</p>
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

.panel {
  padding: var(--space-m);
  border: var(--border-thin) solid var(--color-accent);
}

.chips {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(var(--chip-min-width), 1fr));
  gap: var(--space-m);
}

.chips .chip {
  padding: var(--space-s);
}

.results {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-m);
  text-align: center;
}

.hint {
  margin-top: var(--space-s);
  color: var(--color-text-soft);
  text-align: center;
}

@media (max-width: 768px) {
  .results {
    padding: var(--space-m) 0;
  }
}
</style>
