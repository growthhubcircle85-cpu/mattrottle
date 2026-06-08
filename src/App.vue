<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script setup>
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  /* Light Mode Palette */
  --bg-primary: #FDF8F0;
  --bg-surface: #F5EDE0;
  --bg-glass: rgba(245, 237, 224, 0.8);

  --accent-primary: #C4933F;
  --accent-secondary: #B8725A;
  --accent-tertiary: #7A9E7E;

  --text-primary: #2C2420;
  --text-secondary: #8B7E74;
  --border-color: #E8DDD0;

  /* World Colors */
  --world-roots: #B8725A;
  --world-life: #7A9E7E;
  --world-future: #6B7FA3;
  --world-family: #C4933F;

  /* Night Mode Palette */
  --night-bg: #1A1F2E;
  --night-surface: #252B3A;
  --night-text: #E8E0D8;
  --night-accent: #C4933F;
}

html {
  font-size: 16px;
  -webkit-tap-highlight-color: transparent;
}

body {
  font-family: 'Nunito', 'Quicksand', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  line-height: 1.6;
  min-height: 100vh;
  overflow-x: hidden;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* Glassmorphism */
.glass-panel {
  background: var(--bg-glass);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--border-color);
  border-radius: 16px;
}

/* Typography */
h1, h2, h3, h4, h5, h6 {
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: -0.02em;
}

p {
  font-weight: 400;
}

/* Safe area for mobile */
.safe-top {
  padding-top: env(safe-area-inset-top);
}

.safe-bottom {
  padding-bottom: env(safe-area-inset-bottom);
}

/* Animations */
@keyframes breathe {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.02); opacity: 0.98; }
}

@keyframes glow {
  0%, 100% { box-shadow: 0 0 20px rgba(196, 147, 63, 0.3); }
  50% { box-shadow: 0 0 40px rgba(196, 147, 63, 0.5); }
}

.breathe {
  animation: breathe 4s ease-in-out infinite;
}

.glow {
  animation: glow 3s ease-in-out infinite;
}

/* Fade transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Slide up transition */
.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.slide-up-enter-from,
.slide-up-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>