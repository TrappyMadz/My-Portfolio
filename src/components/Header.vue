<script setup lang="ts">
import { scrollToSection } from '@/utils/scroll'
import MyButton from './MyButton.vue'

const links = [
  { id: 'projects', label: 'Projets' },
  { id: 'xp', label: 'Expériences' },
  { id: 'classes', label: 'Formations' },
  { id: 'hobbies', label: 'Loisirs' },
]
</script>

<template>
  <header class="main-header">
    <nav class="nav-container">
      <ul class="nav-links">
        <li v-for="link in links" :key="link.id">
          <a :href="`#${link.id}`" class="link" @click.prevent="scrollToSection(link.id)">{{
            link.label
          }}</a>
        </li>
      </ul>
      <MyButton text="Contact" where-to-go="contact"></MyButton>
    </nav>
  </header>
</template>

<style scoped>
.main-header {
  position: sticky;
  top: 0;
  z-index: 1000;
  min-height: var(--header-height);
  padding: var(--space-s) var(--space-m);
  display: flex;
  align-items: center;
  background: var(--color-glass);
  backdrop-filter: blur(var(--space-s));
  border-bottom: var(--border-thin) solid var(--color-line-soft);
}

.nav-container {
  width: var(--content-width);
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-s);
}

.nav-links {
  display: flex;
  flex-wrap: wrap;
  list-style: none;
  gap: var(--space-s) var(--space-l);
}

@media (max-width: 768px) {
  .main-header {
    position: static;
  }

  .nav-container {
    justify-content: center;
  }

  .nav-links {
    width: 100%;
    flex-wrap: nowrap;
    justify-content: space-evenly;
    gap: var(--space-xs);
    font-size: var(--font-size-nav-mobile);
  }
}

.link {
  position: relative;
  color: var(--color-text-soft);
  text-decoration: none;
  transition: color var(--transition);
}

.link::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: calc(-1 * var(--space-xs));
  width: 0;
  height: var(--border-width);
  background-color: var(--color-highlight);
  transition: width var(--transition);
}

.link:hover {
  color: var(--color-text);
}

.link:hover::after {
  width: 100%;
}
</style>
