import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useTimeStore = defineStore('time', () => {
  const currentTime = ref(new Date())
  const timeOfDay = computed(() => {
    const hour = currentTime.value.getHours()
    if (hour >= 6 && hour < 12) return 'morning'
    if (hour >= 12 && hour < 17) return 'afternoon'
    if (hour >= 17 && hour < 21) return 'evening'
    return 'night'
  })

  const isNightMode = computed(() => {
    const hour = currentTime.value.getHours()
    return hour >= 21 || hour < 6
  })

  const greeting = computed(() => {
    const hour = currentTime.value.getHours()
    if (hour >= 5 && hour < 12) return 'Good morning'
    if (hour >= 12 && hour < 17) return 'Good afternoon'
    if (hour >= 17 && hour < 21) return 'Good evening'
    return 'Good night'
  })

  const updateCurrentTime = () => {
    currentTime.value = new Date()
  }

  return {
    currentTime,
    timeOfDay,
    isNightMode,
    greeting,
    updateCurrentTime
  }
})