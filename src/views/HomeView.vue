<template>
  <div class="home-view safe-top safe-bottom" :class="{ 'night-mode': timeStore.isNightMode }">
    <!-- Welcome Section -->
    <header class="welcome-section">
      <p class="greeting">{{ timeStore.greeting }}, {{ childStore.childName || 'Explorer' }}</p>
      <h1 class="title">One discovery today is enough to keep the path alive.</h1>
    </header>

    <!-- Ijapa Section -->
    <section class="ijapa-section">
      <Ijapa
        ref="ijapaRef"
        :mood="currentMood"
        :message="ijapaMessage"
        :age-group="childStore.ageGroup"
      />
    </section>

    <!-- Primary Action -->
    <section class="primary-action">
      <button class="action-button glow" @click="startAdventure">
        <span class="button-icon">🌿</span>
        <span>See What Ijapa Found</span>
      </button>
    </section>

    <!-- Today's Quest -->
    <section class="quest-section glass-panel">
      <div class="quest-header">
        <span class="quest-icon">✨</span>
        <h2>Today's Quest</h2>
      </div>
      <p class="quest-description">Help Ijapa solve this mystery</p>
      <div class="quest-progress">
        <div class="progress-bar">
          <div class="progress-fill" style="width: 30%"></div>
        </div>
        <span class="progress-text">1 of 3</span>
      </div>
    </section>

    <!-- Metrics -->
    <section class="metrics-section">
      <div class="metric glass-panel">
        <span class="metric-icon">🔥</span>
        <span class="metric-value">{{ childStore.streak }}</span>
        <span class="metric-label">Streak</span>
      </div>
      <div class="metric glass-panel">
        <span class="metric-icon">✨</span>
        <span class="metric-value">{{ childStore.sparks }}</span>
        <span class="metric-label">Sparks</span>
      </div>
      <div class="metric glass-panel">
        <span class="metric-icon">💛</span>
        <span class="metric-value">{{ childStore.familyBond }}</span>
        <span class="metric-label">Family Bond</span>
      </div>
    </section>

    <!-- World Cards -->
    <section class="world-cards">
      <div
        class="world-card glass-panel"
        :style="{ '--world-color': 'var(--world-roots)' }"
        @click="navigateTo('roots')"
      >
        <div class="world-icon">🌱</div>
        <h3>ROOTS</h3>
        <p>Where your story begins</p>
      </div>
    </section>

    <!-- Family Message -->
    <section class="family-message glass-panel">
      <p class="message-text">Someone in your family left something for you today.</p>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useChildStore } from '@/stores/childStore'
import { useTimeStore } from '@/stores/timeStore'
import Ijapa from '@/components/Ijapa.vue'

const router = useRouter()
const childStore = useChildStore()
const timeStore = useTimeStore()
const ijapaRef = ref(null)

// Mock data for demo
onMounted(() => {
  childStore.setChildInfo('Child', 8)
  childStore.streak = 5
  childStore.sparks = 120
  childStore.familyBond = 3
})

const currentMood = computed(() => {
  const hour = timeStore.currentTime.getHours()
  if (hour >= 21 || hour < 6) return 'sleepy'
  if (hour >= 17 && hour < 21) return 'warm'
  return 'curious'
})

const ijapaMessage = ref("I found a little path. Shall we see where it goes?")

const startAdventure = () => {
  ijapaMessage.value = "My shell feels warm. That means we found something good."
  setTimeout(() => {
    router.push('/roots')
  }, 1500)
}

const navigateTo = (route) => {
  router.push(`/${route}`)
}
</script>

<style scoped>
.home-view {
  min-height: 100vh;
  padding: 20px;
  padding-bottom: 100px;
  background: var(--bg-primary);
  transition: background 0.5s ease;
}

.home-view.night-mode {
  background: var(--night-bg);
  color: var(--night-text);
}

.welcome-section {
  text-align: center;
  padding: 20px 0;
}

.greeting {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.title {
  font-size: 20px;
  font-weight: 500;
  color: var(--text-primary);
  line-height: 1.4;
}

.ijapa-section {
  padding: 30px 0;
}

.primary-action {
  padding: 20px 0;
}

.action-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: 100%;
  padding: 18px 32px;
  font-size: 18px;
  font-weight: 500;
  color: var(--text-primary);
  background: linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%);
  border: none;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 20px rgba(196, 147, 63, 0.3);
}

.action-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 30px rgba(196, 147, 63, 0.4);
}

.action-button .button-icon {
  font-size: 24px;
}

.quest-section {
  padding: 24px;
  margin: 20px 0;
}

.quest-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.quest-header h2 {
  font-size: 18px;
  color: var(--text-primary);
}

.quest-icon {
  font-size: 20px;
}

.quest-description {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 16px;
}

.quest-progress {
  display: flex;
  align-items: center;
  gap: 12px;
}

.progress-bar {
  flex: 1;
  height: 8px;
  background: var(--border-color);
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: var(--accent-primary);
  border-radius: 4px;
  transition: width 0.5s ease;
}

.progress-text {
  font-size: 12px;
  color: var(--text-secondary);
  white-space: nowrap;
}

.metrics-section {
  display: flex;
  gap: 12px;
  padding: 20px 0;
}

.metric {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px;
  text-align: center;
}

.metric-icon {
  font-size: 24px;
  margin-bottom: 4px;
}

.metric-value {
  font-size: 18px;
  font-weight: 500;
  color: var(--text-primary);
}

.metric-label {
  font-size: 12px;
  color: var(--text-secondary);
}

.world-cards {
  padding: 20px 0;
}

.world-card {
  padding: 24px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.world-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 30px var(--world-color);
}

.world-icon {
  font-size: 48px;
  margin-bottom: 12px;
}

.world-card h3 {
  font-size: 18px;
  color: var(--world-color);
  margin-bottom: 8px;
}

.world-card p {
  font-size: 14px;
  color: var(--text-secondary);
}

.family-message {
  padding: 20px;
  margin-top: 20px;
  text-align: center;
}

.message-text {
  font-size: 14px;
  color: var(--text-secondary);
  font-style: italic;
}
</style>