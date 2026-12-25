<script setup lang="ts">
import { scrollToSection } from '@/utils/scroll'

const props = withDefaults(
  defineProps<{
    text: string
    variant?: 'light' | 'accent' | 'tab'
    whereToGo?: string
    href?: string
    type?: 'button' | 'submit'
    active?: boolean
    disabled?: boolean
    small?: boolean
  }>(),
  { variant: 'light', type: 'button' },
)

const emit = defineEmits<{ (e: 'click'): void }>()

function onClick() {
  if (props.whereToGo) {
    scrollToSection(props.whereToGo)
  }
  emit('click')
}
</script>

<template>
  <a
    v-if="href"
    :class="['button', variant, { small }]"
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
  >
    {{ text }}
  </a>
  <button
    v-else
    :class="['button', variant, { active, small }]"
    :type="type"
    :disabled="disabled"
    @click="onClick"
  >
    {{ text }}
  </button>
</template>

<style scoped>
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-s) var(--space-m);
  border: var(--border-width) solid transparent;
  border-radius: var(--radius);
  font-family: var(--font-main);
  font-size: var(--font-size-button);
  text-decoration: none;
  text-align: center;
  cursor: pointer;
}

.small {
  padding: var(--space-xs) var(--space-s);
  font-size: var(--font-size-small);
}

.button:hover:not(:disabled) {
  animation: stretch var(--animation-stretch);
}

.light {
  background-color: var(--color-white);
  color: var(--color-text-dark);
}

.accent {
  background-color: var(--color-accent);
  border-color: var(--color-card);
  color: var(--color-text-dark);
}

.tab {
  flex-grow: 1;
  background-color: var(--color-accent);
  border-color: var(--color-card);
  border-radius: var(--radius) var(--radius) 0 0;
  color: var(--color-text-dark);
}

.tab.active {
  background-color: var(--color-card);
  border-color: var(--color-card-dark);
  color: var(--color-text);
}

.button:disabled {
  background-color: var(--color-disabled);
  cursor: not-allowed;
}

@keyframes stretch {
  0% {
    transform: scale(1, 1);
  }
  40% {
    transform: scale(1.15, 0.85);
  }
  70% {
    transform: scale(0.95, 1.05);
  }
  100% {
    transform: scale(1, 1);
  }
}
</style>
