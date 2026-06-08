<template>
  <div class="roots-view safe-top safe-bottom">
    <header class="view-header">
      <button class="back-button" @click="goBack">←</button>
      <h1>ROOTS</h1>
      <div class="placeholder"></div>
    </header>

    <div class="content">
      <p class="subtitle">Where your story begins</p>

      <section class="discovery-card" @click="startLanguageSession">
        <div class="card-icon">🗣️</div>
        <h2>Discover your names</h2>
        <p>Your names, your stories, and the people who came before you</p>
      </section>

      <section class="discovery-card" @click="startProverbSession">
        <div class="card-icon">📜</div>
        <h2>Family stories</h2>
        <p>Learn one proverb from a grandparent this week</p>
      </section>

      <section class="discovery-card" @click="startCultureSession">
        <div class="card-icon">🌍</div>
        <h2>African culture</h2>
        <p>Proverbs, traditions, and heritage</p>
      </section>

      <section class="discovery-card" @click="startJourneySession">
        <div class="card-icon">✈️</div>
        <h2>The migrant journey</h2>
        <p>Told with warmth and honesty</p>
      </section>
    </div>

    <Ijapa :mood="curious" :message="ijapaMessage" :age-group="childStore.ageGroup" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useChildStore } from '@/stores/childStore'
import Ijapa from '@/components/Ijapa.vue'

const router = useRouter()
const childStore = useChildStore()
const ijapaMessage = ref("I found a story about your grandfather. Want to hear it together?")

const goBack = () => {
  router.back()
}

const startLanguageSession = () => {
  ijapaMessage.value = "How body? Come make we waka together!"
}

const startProverbSession = () => {
  ijapaMessage.value = "Hmm. I wonder what this proverb means. What do you think?"
}

const startCultureSession = () => {
  ijapaMessage.value = "Look at this. I've never seen it before."
}

const startJourneySession = () => {
  ijapaMessage.value = "This is about the journey your family took. Ready to discover?"
}
</script>

<style scoped>
.roots-view {
  min-height: 100vh;
  background: linear-gradient(180deg, #FDF8F0 0%, #F5EDE0 100%);
  padding: 20px;
  padding-bottom: 120px;
}

.view-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0 20px;
}

.back-button {
  width: 44px;
  height: 44px;
  border: none;
  background: var(--bg-surface);
  border-radius: 50%;
  font-size: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.back-button:hover {
  background: var(--world-roots);
  color: white;
}

.view-header h1 {
  font-size: 28px;
  color: var(--world-roots);
  font-weight: 500;
}

.placeholder {
  width: 44px;
}

.subtitle {
  font-size: 16px;
  color: var(--text-secondary);
  margin-bottom: 24px;
  text-align: center;
}

.content {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.discovery-card {
  background: var(--bg-glass);
  backdrop-filter: blur(12px);
  border: 1px solid var(--border-color);
  border-radius: 16px;
  padding: 24px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.discovery-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(184, 114, 90, 0.2);
  border-color: var(--world-roots);
}

.card-icon {
  font-size: 36px;
  margin-bottom: 12px;
}

.discovery-card h2 {
  font-size: 18px;
  color: var(--world-roots);
  margin-bottom: 8px;
}

.discovery-card p {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.5;
}
</style>