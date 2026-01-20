<script setup lang="ts">
const { currentLang } = useLanguage()

defineProps<{
  en: string
  zh: string
}>()
</script>

<template>
  <span>{{ currentLang === 'en' ? en : zh }}</span>
</template>
