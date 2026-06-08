<template>
  <div class="family-view safe-top safe-bottom">
    <header class="view-header">
      <button class="back-button" @click="goBack">←</button>
      <h1>FAMILY</h1>
      <div class="placeholder"></div>
    </header>

    <div class="content">
      <p class="subtitle">Who walks beside me?</p>

      <section class="hero-message glass-panel">
        <div class="heart-icon">💛</div>
        <h2>A Story From Home</h2>
        <p>"Someone Left This For You"</p>
      </section>

      <section class="discovery-card" @click="openVoiceMessage">
        <div class="card-icon">🎙️</div>
        <h2>Voice recordings</h2>
        <p>Stories and messages from your family</p>
      </section>

      <section class="discovery-card" @click="openPhotoArchive">
        <div class="card-icon">📷</div>
        <h2>Family memories</h2>
        <p>Photo archives and special moments</p>
      </section>

      <section class="discovery-card" @click="openLetters">
        <div class="card-icon">✉️</div>
        <h2>Letters for you</h2>
        <p>Sealed messages to open when you're ready</p>
      </section>

      <section class="discovery-card" @click="openFamilyTree">
        <div class="card-icon">🌳</div>
        <h2>The Family Tree</h2>
        <p>Your most precious possession</p>
      </section>
    </div>

    <Ijapa :mood="'warm'" :message="ijapaMessage" :age-group="childStore.ageGroup" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useChildStore } from '@/stores/childStore'
import Ijapa from '@/components/Ijapa.vue'

const router = useRouter()
const childStore = useChildStore()
const ijapaMessage = ref("Someone in your family left something for you today.")

const goBack = () => {
  router.back()
}

const openVoiceMessage = () => {
  ijapaMessage.value = "Your grandmother wants you to hear this."
}

const openPhotoArchive = () => {
  ijapaMessage.value = "This happened before you were born."
}

const openLetters = () => {
  ijapaMessage.value = "This letter is for you, when you're ready."
}

const openFamilyTree = () => {
  ijapaMessage.value = "The tree grows with every story your family shares."
}
</script>

<style scoped>
.family-view {
  min-height: 100vh;
  background: linear-gradient(180deg, #FDF8F0 0%, #F5F0E0 100%);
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
  background: var(--world-family);
  color: white;
}

.view-header h1 {
  font-size: 28px;
  color: var(--world-family);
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

.hero-message {
  padding: 32px 24px;
  text-align: center;
  border-color: var(--world-family);
}

.heart-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.hero-message h2 {
  font-size: 20px;
  color: var(--world-family);
  margin-bottom: 8px;
}

.hero-message p {
  font-size: 16px;
  color: var(--text-secondary);
  font-style: italic;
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
  box-shadow: 0 8px 30px rgba(196, 147, 63, 0.2);
  border-color: var(--world-family);
}

.card-icon {
  font-size: 36px;
  margin-bottom: 12px;
}

.discovery-card h2 {
  font-size: 18px;
  color: var(--world-family);
  margin-bottom: 8px;
}

.discovery-card p {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.5;
}
</style>