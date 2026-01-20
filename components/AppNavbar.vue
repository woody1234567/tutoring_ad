<script setup lang="ts">
const { currentLang, toggleLanguage } = useLanguage()
const { isDarkMode, toggleTheme } = useTheme()
const { isPlaying, toggleMusic } = useMusic()

const langTouchHandled = ref(false)
const musicTouchHandled = ref(false)
const darkModeTouchHandled = ref(false)

const handleLanguage = (e: Event) => {
  e.preventDefault()
  if (e.type === 'touchstart') {
    langTouchHandled.value = true
  } else if (e.type === 'click' && langTouchHandled.value) {
    langTouchHandled.value = false
    return
  }
  toggleLanguage()
}

const handleMusic = (e: Event) => {
  e.preventDefault()
  if (e.type === 'touchstart') {
    musicTouchHandled.value = true
  } else if (e.type === 'click' && musicTouchHandled.value) {
    musicTouchHandled.value = false
    return
  }
  toggleMusic()
}

const handleTheme = (e: Event) => {
  e.preventDefault()
  if (e.type === 'touchstart') {
    darkModeTouchHandled.value = true
  } else if (e.type === 'click' && darkModeTouchHandled.value) {
    darkModeTouchHandled.value = false
    return
  }
  toggleTheme()
}
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
    <div class="container">
      <a class="navbar-brand d-flex align-items-center" href="#">
        <img src="/figures/Icon_trans_circle.png" alt="Icon" class="navbar-icon me-2">
        StudyWithWoody
      </a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
        aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item">
            <a class="nav-link active" href="#about">
              <LangText en="About me" zh="關於我" />
            </a>
          </li>
          <li class="nav-item">
            <a class="nav-link active" href="#expertise">
              <LangText en="Expertise" zh="專長" />
            </a>
          </li>
          <li class="nav-item">
            <a class="nav-link active" href="#Teaching Experience">
              <LangText en="Experience" zh="經驗" />
            </a>
          </li>
          <li class="nav-item">
            <a class="nav-link active" href="#courses">
              <LangText en="Courses" zh="課程" />
            </a>
          </li>
          <li class="nav-item">
            <a class="nav-link active" href="#contact">
              <LangText en="Contact" zh="聯絡" />
            </a>
          </li>
        </ul>
      </div>

      <!-- Navbar buttons -->
      <div class="d-flex align-items-center ms-2">
        <button id="language-toggle" class="btn btn-outline-primary me-2" @click="handleLanguage" @touchstart.passive="handleLanguage">
          {{ currentLang === 'en' ? 'English' : '中文' }}
        </button>

        <button id="music-toggle" class="btn btn-outline-primary me-2" @click="handleMusic" @touchstart.passive="handleMusic">
          <i class="fas" :class="isPlaying ? 'fa-pause' : 'fa-play'"></i>
          music
        </button>

        <button id="dark-mode-toggle" class="btn btn-outline-primary" @click="handleTheme" @touchstart.passive="handleTheme">
          <i class="fas" :class="isDarkMode ? 'fa-sun' : 'fa-moon'"></i>
        </button>
      </div>
    </div>
  </nav>
</template>
