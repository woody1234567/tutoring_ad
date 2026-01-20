<script setup lang="ts">
const { isDarkMode } = useTheme()

// Watch for theme changes to update background
watch(isDarkMode, () => {
  createGeometricBackground()
})

onMounted(() => {
  createGeometricBackground()
})

function createGeometricBackground() {
  const canvas = document.getElementById('particles-js')
  if (!canvas) return
  
  // Clear any existing content
  canvas.innerHTML = ''
  
  // Set base background
  canvas.style.background = isDarkMode.value ? '#002B44' : '#A2D4E6'
  canvas.style.backgroundSize = 'cover'
  canvas.style.animation = 'none'
  
  // Create floating geometric shapes
  const colors = isDarkMode.value 
      ? ['#A2D4E6', '#083C5A', '#FFA126'] 
      : ['#002B44', '#083C5A', '#FFA126']
  
  // Remove existing shapes
  canvas.querySelectorAll('.floating-shape').forEach(shape => shape.remove())
  
  // Create multiple floating circles
  for (let i = 0; i < 8; i++) {
      const shape = document.createElement('div')
      shape.className = 'floating-shape floating-circle'
      
      // Random properties
      const size = Math.random() * 50 + 15 // 15-65px
      const x = Math.random() * 100 // 0-100%
      const y = Math.random() * 100 // 0-100%
      const color = colors[Math.floor(Math.random() * colors.length)]
      const animationDelay = Math.random() * 8 // 0-8s delay
      const animationDuration = (Math.random() * 10 + 15) // 15-25s duration
      
      // Style the shape
      shape.style.cssText = `
          position: absolute;
          width: ${size}px;
          height: ${size}px;
          left: ${x}%;
          top: ${y}%;
          background: radial-gradient(circle, ${color}40, ${color}10);
          border-radius: 50%;
          animation: floatShape ${animationDuration}s ease-in-out infinite;
          animation-delay: ${animationDelay}s;
          pointer-events: none;
          z-index: 0;
      `
      
      canvas.appendChild(shape)
  }

  // Create floating squares
  for (let i = 0; i < 6; i++) {
      const square = document.createElement('div')
      square.className = 'floating-shape floating-square'
      
      const size = Math.random() * 40 + 20
      const x = Math.random() * 100
      const y = Math.random() * 100
      const color = colors[Math.floor(Math.random() * colors.length)]
      const animationDelay = Math.random() * 6
      const animationDuration = Math.random() * 8 + 12
      
      square.style.cssText = `
          position: absolute;
          width: ${size}px;
          height: ${size}px;
          left: ${x}%;
          top: ${y}%;
          background: linear-gradient(135deg, ${color}35, ${color}15);
          border-radius: 10%;
          animation: rotateSquare ${animationDuration}s ease-in-out infinite;
          animation-delay: ${animationDelay}s;
          pointer-events: none;
          z-index: 0;
      `
      
      canvas.appendChild(square)
  }

  // Create floating diamonds
  for (let i = 0; i < 5; i++) {
      const diamond = document.createElement('div')
      diamond.className = 'floating-shape floating-diamond'
      
      const size = Math.random() * 35 + 20
      const x = Math.random() * 100
      const y = Math.random() * 100
      const color = colors[Math.floor(Math.random() * colors.length)]
      const animationDelay = Math.random() * 7
      const animationDuration = Math.random() * 12 + 18
      
      diamond.style.cssText = `
          position: absolute;
          width: ${size}px;
          height: ${size}px;
          left: ${x}%;
          top: ${y}%;
          background: linear-gradient(45deg, ${color}40, ${color}20);
          transform: rotate(45deg);
          animation: floatDiamond ${animationDuration}s ease-in-out infinite;
          animation-delay: ${animationDelay}s;
          pointer-events: none;
          z-index: 0;
      `
      
      canvas.appendChild(diamond)
  }

  // Create floating hexagons
  for (let i = 0; i < 4; i++) {
      const hexagon = document.createElement('div')
      hexagon.className = 'floating-shape floating-hexagon'
      
      const size = Math.random() * 30 + 25
      const x = Math.random() * 100
      const y = Math.random() * 100
      const color = colors[Math.floor(Math.random() * colors.length)]
      const animationDelay = Math.random() * 5
      const animationDuration = Math.random() * 15 + 20
      
      hexagon.style.cssText = `
          position: absolute;
          width: ${size}px;
          height: ${size * 0.866}px;
          left: ${x}%;
          top: ${y}%;
          background: ${color}30;
          margin: ${size * 0.289}px 0;
          animation: floatHexagon ${animationDuration}s linear infinite;
          animation-delay: ${animationDelay}s;
          pointer-events: none;
          z-index: 0;
      `
      
      // Create hexagon shape using pseudo elements
      hexagon.style.position = 'relative'
      
      const beforeElement = document.createElement('div')
      beforeElement.style.cssText = `
          position: absolute;
          top: -${size * 0.289}px;
          left: 0;
          width: 0;
          height: 0;
          border-left: ${size / 2}px solid transparent;
          border-right: ${size / 2}px solid transparent;
          border-bottom: ${size * 0.289}px solid ${color}30;
      `
      
      const afterElement = document.createElement('div')
      afterElement.style.cssText = `
          position: absolute;
          bottom: -${size * 0.289}px;
          left: 0;
          width: 0;
          height: 0;
          border-left: ${size / 2}px solid transparent;
          border-right: ${size / 2}px solid transparent;
          border-top: ${size * 0.289}px solid ${color}30;
      `
      
      hexagon.appendChild(beforeElement)
      hexagon.appendChild(afterElement)
      canvas.appendChild(hexagon)
  }
  
  // Add some triangular shapes
  for (let i = 0; i < 6; i++) {
      const triangle = document.createElement('div')
      triangle.className = 'floating-triangle'
      
      const size = Math.random() * 40 + 20
      const x = Math.random() * 100
      const y = Math.random() * 100
      const color = colors[Math.floor(Math.random() * colors.length)]
      const animationDelay = Math.random() * 6
      const animationDuration = Math.random() * 8 + 12
      
      triangle.style.cssText = `
          position: absolute;
          width: 0;
          height: 0;
          left: ${x}%;
          top: ${y}%;
          border-left: ${size}px solid transparent;
          border-right: ${size}px solid transparent;
          border-bottom: ${size * 1.5}px solid ${color}30;
          animation: rotateFloat ${animationDuration}s linear infinite;
          animation-delay: ${animationDelay}s;
          pointer-events: none;
          z-index: 0;
      `
      
      canvas.appendChild(triangle)
  }
}
</script>

<template>
  <div id="particles-js"></div>
</template>
