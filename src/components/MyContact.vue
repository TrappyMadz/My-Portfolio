<script setup lang="ts">
import { reactive, ref } from 'vue'
import MyButton from './MyButton.vue'

const form = reactive({
  email: '',
  subject: '',
  message: '',
  _gotcha: '',
})

const profiles = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/simon-charrier-ab96072a2/' },
  { name: 'GitHub', url: 'https://github.com/TrappyMadz' },
  { name: 'itch.io', url: 'https://trappymadz.itch.io/' },
  { name: 'ArtStation', url: 'https://www.artstation.com/trappymadz' },
]

const isSubmitting = ref(false)
const statusMessage = ref({ text: '', type: '' })

async function submitForm() {
  isSubmitting.value = true
  statusMessage.value = { text: '', type: '' }

  try {
    const response = await fetch('https://formspree.io/f/xkopvqlq', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(form),
    })

    if (!response.ok) throw new Error('Erreur API')

    statusMessage.value = { text: 'Message envoyé avec succès ! Je vous réponds vite.', type: 'success' }
    form.email = ''
    form.subject = ''
    form.message = ''
  } catch {
    statusMessage.value = { text: "Oups ! Une erreur est survenue lors de l'envoi.", type: 'error' }
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="form-container">
    <p class="subtitle">Une question, une opportunité ou un projet ? N'hésitez pas !</p>

    <form class="contact-form" @submit.prevent="submitForm">
      <label class="input-group">
        Votre email
        <input v-model="form.email" type="email" required placeholder="vous@exemple.com" />
      </label>

      <label class="input-group">
        Objet
        <input v-model="form.subject" type="text" required placeholder="Sujet de votre message" />
      </label>

      <label class="input-group">
        Message
        <textarea
          v-model="form.message"
          required
          rows="5"
          placeholder="Écrivez votre message ici..."
        ></textarea>
      </label>

      <MyButton
        type="submit"
        :disabled="isSubmitting"
        :text="isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'"
      ></MyButton>

      <Transition name="fade">
        <div v-if="statusMessage.text" :class="['status-box', statusMessage.type]">
          {{ statusMessage.text }}
        </div>
      </Transition>
      <input v-model="form._gotcha" type="text" name="_gotcha" hidden />
    </form>

    <p class="subtitle">Vous pouvez aussi me retrouver sur :</p>
    <div class="profiles">
      <MyButton
        v-for="profile in profiles"
        :key="profile.name"
        :text="profile.name"
        :href="profile.url"
      ></MyButton>
    </div>
  </div>
</template>

<style scoped>
.form-container {
  width: min(var(--form-width), 100%);
  margin-bottom: var(--space-xl);
  padding: var(--space-xl);
  display: flex;
  flex-direction: column;
  gap: var(--space-l);
  background: var(--color-glass);
  border: var(--border-thin) solid var(--color-line-soft);
  border-radius: var(--radius);
  box-shadow: var(--shadow-card);
}

.subtitle {
  text-align: center;
  color: var(--color-text-muted);
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-m);
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-s);
  color: var(--color-text-soft);
  font-weight: bold;
}

input,
textarea {
  padding: var(--space-s) var(--space-m);
  background: var(--color-line-soft);
  border: var(--border-thin) solid var(--color-line);
  border-radius: var(--radius);
  color: var(--color-text);
  font-family: var(--font-main);
  font-size: var(--font-size-button);
  transition: border-color var(--transition);
}

input::placeholder,
textarea::placeholder {
  color: var(--color-text-muted);
}

input:focus,
textarea:focus {
  outline: none;
  border-color: var(--color-highlight);
}

textarea {
  resize: vertical;
}

.status-box {
  padding: var(--space-m);
  border: var(--border-thin) solid;
  border-radius: var(--radius);
  text-align: center;
  font-weight: bold;
}

.success {
  color: var(--color-success);
}

.error {
  color: var(--color-error);
}

.profiles {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-m);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity var(--transition);
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 768px) {
  .form-container {
    padding: var(--space-m);
  }
}
</style>
