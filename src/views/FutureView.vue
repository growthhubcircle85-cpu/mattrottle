<template>
  <div class="future-view safe-top safe-bottom">
    <header class="view-header">
      <button class="back-button" @click="goBack">←</button>
      <h1>FUTURE</h1>
      <div class="placeholder"></div>
    </header>

    <div class="content">
      <p class="subtitle">How do I create opportunities?</p>

      <section class="discovery-card">
        <div class="card-icon">🤖</div>
        <h2>AI Literacy</h2>
        <p>Understanding artificial intelligence</p>
      </section>

      <section class="discovery-card">
        <div class="card-icon">💻</div>
        <h2>Technology & digital citizenship</h2>
        <p>Navigating the digital world safely</p>
      </section>

      <section class="discovery-card">
        <div class="card-icon">🔍</div>
        <h2>Critical thinking</h2>
        <p>Media literacy and research skills</p>
      </section>

      <section class="discovery-card">
        <div class="card-icon">🎨</div>
        <h2>Creativity</h2>
        <p>Learning how to learn</p>
      </section>
    </div>

    <Ijapa :mood="'curious'" :message="ijapaMessage" :age-group="childStore.ageGroup" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useChildStore } from '@/stores/childStore'
import Ijapa from '@/components/Ijapa.vue'

const router = useRouter()
const childStore = useChildStore()
const ijapaMessage = ref("I found something about the future. Want to explore together?")

const goBack = () => {
  router.back()
}
</script>

<style scoped>
.future-view {
  min-height: 100vh;
  background: linear-gradient(180deg, #FDF8F0 0%, #E8ECF0 100%);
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
  background: var(--world-future);
  color: white;
}

.view-header h1 {
  font-size: 28px;
  color: var(--world-future);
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
  box-shadow: 0 8px 30px rgba(107, 127, 163, 0.2);
  border-color: var(--world-future);
}

.card-icon {
  font-size: 36px;
  margin-bottom: 12px;
}

.discovery-card h2 {
  font-size: 18px;
  color: var(--world-future);
  margin-bottom: 8px;
}

.discovery-card p {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.5;
}
</style>