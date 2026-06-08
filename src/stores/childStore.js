import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useChildStore = defineStore('child', () => {
  // State
  const childName = ref('')
  const age = ref(8)
  const ageGroup = computed(() => {
    if (age.value <= 8) return '4-8'
    if (age.value <= 12) return '9-12'
    if (age.value <= 16) return '13-16'
    return '17+'
  })

  // Metrics
  const streak = ref(0)
  const sparks = ref(0)
  const familyBond = ref(0)

  // Progress
  const discoveredItems = ref([])
  const unlockedWorlds = ref(['roots'])

  // Actions
  const setChildInfo = (name, childAge) => {
    childName.value = name
    age.value = childAge
  }

  const addSparks = (amount) => {
    sparks.value += amount
  }

  const addFamilyBond = () => {
    familyBond.value += 1
  }

  const incrementStreak = () => {
    streak.value += 1
  }

  const addDiscovery = (item) => {
    discoveredItems.value.push({
      ...item,
      discoveredAt: Date.now()
    })
  }

  const unlockWorld = (worldName) => {
    if (!unlockedWorlds.value.includes(worldName)) {
      unlockedWorlds.value.push(worldName)
    }
  }

  return {
    childName,
    age,
    ageGroup,
    streak,
    sparks,
    familyBond,
    discoveredItems,
    unlockedWorlds,
    setChildInfo,
    addSparks,
    addFamilyBond,
    incrementStreak,
    addDiscovery,
    unlockWorld
  }
})