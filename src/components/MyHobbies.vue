<script setup lang="ts">
import { ref } from 'vue'

interface HobbyCard {
  id: number
  title: string
  desc: string
  x: number
  y: number
  z: number
}

const isMobile = window.matchMedia('(max-width: 768px)').matches

const mobilePositions = [
  { x: 0.1, y: 0.02 },
  { x: 0.9, y: 0.5 },
  { x: 0.3, y: 0.98 },
]

const defaultCards: HobbyCard[] = [
  { id: 1, title: 'Jeux de société', desc: 'En équipe', x: 0.05, y: 0.15, z: 1 },
  { id: 2, title: 'Jeux vidéo', desc: 'Stratégie et réflexion', x: 0.5, y: 0.3, z: 2 },
  {
    id: 3,
    title: 'Jeux de cartes',
    desc: 'Première place dans un tournoi local du jeu de cartes « Pokémon » en 2023, participation aux régionaux 2022 de « Yu-Gi-Oh! »',
    x: 0.25,
    y: 0.95,
    z: 3,
  },
]

const cards = ref(
  defaultCards.map((card, index) => (isMobile ? { ...card, ...mobilePositions[index] } : card)),
)

const playmatRef = ref<HTMLElement | null>(null)
const draggedCard = ref<HobbyCard | null>(null)
const topZIndex = ref(cards.value.length)
const dragOffset = { x: 0, y: 0 }

function clamp(value: number) {
  return Math.min(Math.max(value, 0), 1)
}

function startDrag(event: PointerEvent, card: HobbyCard) {
  const target = event.currentTarget as HTMLElement
  const rect = target.getBoundingClientRect()
  target.setPointerCapture(event.pointerId)
  dragOffset.x = event.clientX - rect.left
  dragOffset.y = event.clientY - rect.top
  topZIndex.value++
  card.z = topZIndex.value
  draggedCard.value = card
}

function onDrag(event: PointerEvent) {
  if (!draggedCard.value || !playmatRef.value) return
  const mat = playmatRef.value.getBoundingClientRect()
  const cardRect = (event.currentTarget as HTMLElement).getBoundingClientRect()
  const freeWidth = mat.width - cardRect.width
  const freeHeight = mat.height - cardRect.height
  draggedCard.value.x = clamp((event.clientX - mat.left - dragOffset.x) / freeWidth)
  draggedCard.value.y = clamp((event.clientY - mat.top - dragOffset.y) / freeHeight)
}

function stopDrag() {
  draggedCard.value = null
}
</script>

<template>
  <div ref="playmatRef" class="playmat">
    <div
      v-for="card in cards"
      :key="card.id"
      :class="['hobby-card', { dragging: draggedCard === card }]"
      :style="{
        left: `calc((100% - var(--hobby-card-width)) * ${card.x})`,
        top: `calc((100% - var(--hobby-card-height)) * ${card.y})`,
        zIndex: card.z,
      }"
      @pointerdown="startDrag($event, card)"
      @pointermove="onDrag"
      @pointerup="stopDrag"
      @pointercancel="stopDrag"
    >
      <div class="card-inner">
        <h3 class="card-title">{{ card.title }}</h3>
        <p class="card-desc">{{ card.desc }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.playmat {
  --hobby-card-width: min(300px, 75%);
  --hobby-card-height: 350px;
  --playmat-height: 600px;

  position: relative;
  width: 100%;
  height: var(--playmat-height);
  overflow: hidden;
  background: radial-gradient(
    circle at center,
    var(--color-playmat-light),
    var(--color-playmat-dark)
  );
  border: var(--border-width) dashed var(--color-highlight);
  border-radius: var(--radius);
}

.hobby-card {
  position: absolute;
  width: var(--hobby-card-width);
  height: var(--hobby-card-height);
  padding: var(--space-s);
  background-color: var(--color-frame);
  border-radius: var(--radius);
  box-shadow: var(--shadow-card);
  cursor: grab;
  user-select: none;
  touch-action: none;
  transition: transform var(--transition);
}

.hobby-card.dragging {
  cursor: grabbing;
  transform: var(--transform-drag);
  box-shadow: var(--shadow-card-hover);
}

.card-inner {
  height: 100%;
  padding: var(--space-m);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  background-color: var(--color-card);
  border: var(--border-width) solid var(--color-background-dark);
}

.card-title {
  width: 100%;
  margin-bottom: var(--space-m);
  padding-bottom: var(--space-xs);
  border-bottom: var(--border-width) solid var(--color-background-dark);
  color: var(--color-text-dark);
  font-size: var(--font-size-card-title);
}

@media (max-width: 768px) {
  .playmat {
    --hobby-card-width: min(300px, 80%);
    --hobby-card-height: 240px;
    --playmat-height: 800px;
  }

  .card-inner {
    padding: var(--space-s);
  }
}

.card-desc {
  color: var(--color-text-dark);
  font-size: var(--font-size-small);
  line-height: var(--line-height-text);
}
</style>
