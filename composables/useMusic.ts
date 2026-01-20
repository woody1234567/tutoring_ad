export const useMusic = () => {
  const isPlaying = useState('isPlaying', () => false)
  const audioRef = useState<HTMLAudioElement | null>('audioRef', () => null)

  const toggleMusic = () => {
    if (!audioRef.value) return

    if (isPlaying.value) {
      audioRef.value.pause()
      isPlaying.value = false
    } else {
      audioRef.value.play().then(() => {
        isPlaying.value = true
      }).catch(e => {
        console.error("Audio play failed", e)
      })
    }
  }

  const setAudioRef = (el: HTMLAudioElement) => {
    audioRef.value = el
  }

  return {
    isPlaying,
    toggleMusic,
    setAudioRef
  }
}
