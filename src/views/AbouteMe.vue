<script setup lang="ts">
import DataTable from '@/components/DataTable.vue'
import MyButton from '@/components/MyButton.vue'
import MyContact from '@/components/MyContact.vue'
import MyHobbies from '@/components/MyHobbies.vue'
import MyProjects from '@/components/MyProjects.vue'
import MySkills from '@/components/MySkills.vue'
import PageSection from '@/components/PageSection.vue'
import { Experiences, Formations } from '@/data/Timeline'
</script>

<template>
  <main>
    <section id="hero">
      <h1>> Hello world ! Je suis Simon.</h1>
      <div class="about">
        <img class="avatar" src="/src/assets/profile.png" alt="Mon avatar" />
        <p>
          Ingénieur logiciel diplômé de CY Tech, je travaille chez NotiPro comme ingénieur R&D IA,
          après y avoir fait mon stage de fin d'études. J'y développe des applications mobiles,
          desktop et cloud, avec une préférence pour le front et l'UI/UX. À côté, je crée de petits
          jeux vidéo.
        </p>
      </div>
      <MyButton class="next" text="En savoir plus ↓" where-to-go="projects"></MyButton>
    </section>

    <PageSection
      id="projects"
      title="Mes projets principaux"
      :next="{ text: 'Voir mes expériences ↓', whereToGo: 'xp' }"
    >
      <MyProjects></MyProjects>
    </PageSection>

    <PageSection
      id="xp"
      title="Mes expériences"
      :next="{ text: 'Voir mes compétences ↓', whereToGo: 'myskills' }"
    >
      <DataTable first-column="Organisme" :entries="Experiences"></DataTable>
    </PageSection>

    <PageSection
      id="myskills"
      title="Mes compétences"
      :next="{ text: 'Voir mes formations ↓', whereToGo: 'classes' }"
    >
      <MySkills></MySkills>
    </PageSection>

    <PageSection
      id="classes"
      title="Mes formations"
      :next="{ text: 'Mes loisirs ↓', whereToGo: 'hobbies' }"
    >
      <DataTable first-column="Formation" :entries="Formations"></DataTable>
    </PageSection>

    <PageSection
      id="hobbies"
      title="Mes loisirs"
      :next="{ text: 'Prendre contact ↓', whereToGo: 'contact' }"
    >
      <MyHobbies></MyHobbies>
    </PageSection>

    <PageSection id="contact" title="Me contacter">
      <MyContact></MyContact>
    </PageSection>
  </main>
</template>

<style scoped>
#hero {
  width: var(--content-width);
  min-height: calc(100dvh - var(--header-height));
  margin: auto;
  padding-top: var(--space-xl);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-l);
}

h1 {
  font-size: var(--font-size-hero);
  text-align: center;
}

.about {
  padding-top: var(--space-xl);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--space-xl);
  border-top: var(--border-width) solid var(--color-white);
}

.avatar {
  width: min(var(--avatar-width), 70%);
  border-radius: var(--radius-round);
}

p {
  max-width: var(--text-width);
  font-size: var(--font-size-text);
  line-height: var(--line-height-text);
}

.next {
  margin-top: auto;
  margin-bottom: var(--space-xl);
}
</style>
