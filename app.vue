<script setup lang="ts">
const { initTheme } = useTheme()
const { setAudioRef } = useMusic()
const audioElement = ref<HTMLAudioElement | null>(null)

onMounted(() => {
  initTheme()
  if (audioElement.value) {
    setAudioRef(audioElement.value)
  }
})
</script>

<template>
  <div>
    <BackgroundAnimation />
    <AppNavbar />
    
    <!-- Audio element hidden -->
    <audio ref="audioElement" src="/music/The Girl from Saint-Anne-des-Plaines - The Mini Vandals.mp3" loop></audio>

    <SectionAbout />
    
    <hr />
    
    <SectionExpertise />
    
    <hr />
    
    <SectionExperience />
    
    <hr />
    
    <SectionResults />
    <hr />
    <SectionPhilosophy />
    
    <hr />
    
    <SectionCourses />
    <hr />
    <SectionStages />
    
    <hr />
    
    <SectionContact />
    
    <AppFooter />
  </div>
</template>
