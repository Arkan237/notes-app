function parseRgbColor(color) {
  const rgbRegex = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/i
  const match = rgbRegex.exec(color)
  return match
    ? { r: Number(match[1]), g: Number(match[2]), b: Number(match[3]), a: match[4] !== undefined ? Number(match[4]) : 1 }
    : null
}

function getStateLayerColor(button) {
  const computedColor = getComputedStyle(button).color
  const rgb = parseRgbColor(computedColor)
  if (!rgb) return 'rgba(0, 0, 0, 0.08)'
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.08)`
}

function handlePointerEnter(e) {
  const button = e.target
  if (button.querySelector('.button-state-layer')) return
  
  if (getComputedStyle(button).position === 'static') {
    button.style.position = 'relative'
  }
  if (getComputedStyle(button).overflow !== 'hidden') {
    button.style.overflow = 'hidden'
  }
  
  const stateLayer = document.createElement('span')
  stateLayer.className = 'button-state-layer'
  stateLayer.style.position = 'absolute'
  stateLayer.style.inset = '0'
  stateLayer.style.borderRadius = 'inherit'
  stateLayer.style.pointerEvents = 'none'
  stateLayer.style.backgroundColor = getStateLayerColor(button)
  button.appendChild(stateLayer)
}

function handlePointerLeave(e) {
  const button = e.target || e
  try {
    button.querySelector('.button-state-layer').remove()
  } catch (error) {return}
}

export function addButtonStateLayer(button) {
  button.addEventListener('pointerenter', handlePointerEnter)
  button.addEventListener('pointerleave', handlePointerLeave)
}

export function removeButtonStateLayer(button) {
  button.removeEventListener('pointerenter', handlePointerEnter)
  button.removeEventListener('pointerleave', handlePointerLeave)
  handlePointerLeave(button)
}

export function handleRipple(e) {
  e.stopPropagation()

  const button = e.currentTarget
  const rect = button.getBoundingClientRect()
  const diameter = Math.max(rect.width, rect.height) * 2
  const radius = diameter / 2

  const ripple = document.createElement('span')
  ripple.className = 'ripple-effect'
  ripple.style.width = `${diameter}px`
  ripple.style.height = `${diameter}px`
  ripple.style.left = `${e.clientX - rect.left - radius}px`
  ripple.style.top = `${e.clientY - rect.top - radius}px`

  button.appendChild(ripple)
  ripple.addEventListener('animationend', () => ripple.remove())
}

// Attach state layer and ripple behavior to all static buttons except for the disabled one
const initialButtons = document.querySelectorAll("button:not([disabled])")
initialButtons.forEach(button => {
  button.classList.add("ripple")
  addButtonStateLayer(button)
})

initialButtons.forEach(button => {
  button.addEventListener("pointerdown", handleRipple)
})