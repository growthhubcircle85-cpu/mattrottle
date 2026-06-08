<template>
  <div class="ijapa-container" :class="mood">
    <div class="ijapa" role="img" aria-label="Ijapa, your wise companion">
      <!-- Shell -->
      <div class="shell" :style="shellStyle">
        <div class="shell-patterns">
          <div v-for="pattern in patterns" :key="pattern.id"
               class="pattern"
               :class="pattern.type"
               :style="pattern.style">
          </div>
        </div>
      </div>

      <!-- Head -->
      <div class="head" :style="headStyle">
        <div class="eyes">
          <div class="eye left" :style="leftEyeStyle">
            <div class="pupil"></div>
          </div>
          <div class="eye right" :style="rightEyeStyle">
            <div class="pupil"></div>
          </div>
        </div>
        <div class="smile" :style="smileStyle"></div>
      </div>

      <!-- Limbs -->
      <div class="limbs">
        <div class="limb front-left" :style="limbAnimation"></div>
        <div class="limb front-right" :style="limbAnimation"></div>
        <div class="limb back-left"></div>
        <div class="limb back-right"></div>
      </div>

      <!-- Message bubble -->
      <transition name="fade">
        <div v-if="message" class="message-bubble glass-panel">
          <p>{{ message }}</p>
        </div>
      </transition>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const props = defineProps({
  mood: {
    type: String,
    default: 'curious', // curious, warm, sleepy, proud, playful
  },
  message: {
    type: String,
    default: ''
  },
  ageGroup: {
    type: String,
    default: '9-12' // 4-8, 9-12, 13-16, 17+
  }
})

const patterns = ref([])

const shellStyle = computed(() => {
  const baseSize = ageGroup === '4-8' ? '120px' : ageGroup === '9-12' ? '140px' : '160px'
  return {
    width: baseSize,
    height: baseSize,
  }
})

const headStyle = computed(() => {
  let tilt = 0
  if (props.mood === 'curious') tilt = -5
  if (props.mood === 'warm') tilt = 3
  return {
    transform: `rotate(${tilt}deg)`
  }
})

const leftEyeStyle = computed(() => {
  if (props.mood === 'sleepy') {
    return { height: '4px', borderRadius: '2px' }
  }
  if (props.mood === 'warm') {
    return { transform: 'scale(0.9)' }
  }
  return {}
})

const rightEyeStyle = computed(() => {
  if (props.mood === 'sleepy') {
    return { height: '4px', borderRadius: '2px' }
  }
  if (props.mood === 'curious') {
    return { transform: 'scale(1.1)' }
  }
  return {}
})

const smileStyle = computed(() => {
  if (props.mood === 'sleepy' || props.mood === 'warm') {
    return { width: '12px', height: '6px' }
  }
  if (props.mood === 'proud') {
    return { width: '16px', height: '8px' }
  }
  return { width: '14px', height: '7px' }
})

const limbAnimation = computed(() => {
  if (props.mood === 'playful') {
    return { animation: 'limbWave 0.5s ease-in-out infinite' }
  }
  return {}
})

// Add patterns based on discoveries
const addPattern = (type, world) => {
  const colors = {
    roots: '#B8725A',
    life: '#7A9E7E',
    future: '#6B7FA3',
    family: '#C4933F'
  }

  patterns.value.push({
    id: Date.now(),
    type: world,
    style: {
      backgroundColor: colors[world] || '#C4933F',
      opacity: 0.7
    }
  })
}

defineExpose({ addPattern })

onMounted(() => {
  // Initial subtle breathing animation
})
</script>

<style scoped>
.ijapa-container {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

.ijapa {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  animation: breathe 4s ease-in-out infinite;
}

.shell {
  position: relative;
  background: linear-gradient(135deg, #B8725A 0%, #8B5A3A 100%);
  border-radius: 50%;
  border: 4px solid #C4933F;
  box-shadow:
    0 4px 20px rgba(184, 114, 90, 0.4),
    inset 0 0 30px rgba(196, 147, 63, 0.3);
  overflow: hidden;
  transition: all 0.5s ease;
}

.shell::after {
  content: '';
  position: absolute;
  top: 10%;
  left: 15%;
  width: 30%;
  height: 20%;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 50%;
}

.shell-patterns {
  position: absolute;
  inset: 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 4px;
  padding: 10px;
}

.pattern {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  transition: all 0.5s ease;
}

.pattern.roots {
  border-radius: 2px;
  transform: rotate(45deg);
}

.pattern.life {
  border-radius: 50% 0 50% 0;
}

.pattern.future {
  clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
}

.pattern.family {
  border-radius: 0 50% 50% 50%;
  transform: rotate(45deg);
}

.head {
  position: relative;
  width: 70px;
  height: 60px;
  background: linear-gradient(180deg, #B8725A 0%, #8B5A3A 100%);
  border-radius: 50% 50% 45% 45%;
  margin-top: -20px;
  z-index: 10;
  transition: transform 0.5s ease;
}

.eyes {
  display: flex;
  justify-content: center;
  gap: 20px;
  padding-top: 15px;
}

.eye {
  width: 14px;
  height: 14px;
  background: #2C2420;
  border-radius: 50%;
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
}

.pupil {
  width: 6px;
  height: 6px;
  background: #FDF8F0;
  border-radius: 50%;
  position: absolute;
  top: 3px;
  left: 4px;
}

.pupil::after {
  content: '';
  width: 3px;
  height: 3px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 50%;
  position: absolute;
  top: 1px;
  left: 1px;
}

.smile {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  width: 14px;
  height: 7px;
  border: 2px solid #2C2420;
  border-color: transparent transparent #2C2420 #2C2420;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.limbs {
  position: absolute;
  bottom: -10px;
  width: 100%;
  display: flex;
  justify-content: space-between;
  padding: 0 10px;
}

.limb {
  width: 20px;
  height: 25px;
  background: linear-gradient(180deg, #B8725A 0%, #8B5A3A 100%);
  border-radius: 50%;
}

.limb.front-left,
.limb.front-right {
  position: absolute;
  bottom: 5px;
}

.limb.front-left {
  left: 20px;
}

.limb.front-right {
  right: 20px;
}

.limb.back-left {
  position: absolute;
  bottom: 5px;
  left: 10px;
}

.limb.back-right {
  position: absolute;
  bottom: 5px;
  right: 10px;
}

.message-bubble {
  position: absolute;
  bottom: -80px;
  left: 50%;
  transform: translateX(-50%);
  padding: 12px 16px;
  min-width: 150px;
  text-align: center;
  font-size: 14px;
  color: var(--text-primary);
  white-space: nowrap;
}

.message-bubble p {
  font-weight: 400;
}

.message-bubble::after {
  content: '';
  position: absolute;
  top: -6px;
  left: 50%;
  transform: translateX(-50%);
  width: 12px;
  height: 12px;
  background: var(--bg-glass);
  border: 1px solid var(--border-color);
  border-right: none;
  border-bottom: none;
  transform: translateX(-50%) rotate(45deg);
}

@keyframes limbWave {
  0%, 100% {
    transform: rotate(-5deg);
  }
  50% {
    transform: rotate(5deg);
  }
}

@keyframes breathe {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.02);
  }
}
</style>