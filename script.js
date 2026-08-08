import { Card } from "./utility/Card.js"
import { dialogContent, DialogStateEnum, toggleDialog } from "./utility/dialogHandler.js"

// DOM Elements
const noteInput = dialogContent.querySelector("div:last-of-type div input")

// Reset last submitted value from the input element when entering a new one
if (noteInput) {
  noteInput.addEventListener("input", () => {
    noteInput.dataset.lastSubmittedValue = ""
  })
}

// Note id for deletion
export const deletedNote = {id: 0}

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

export function addButtonStateLayer(button) {
  button.addEventListener('pointerenter', () => {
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
  })

  button.addEventListener('pointerleave', () => {
    const stateLayer = button.querySelector('.button-state-layer')
    if (stateLayer) stateLayer.remove()
  })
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

// Function to create empty status element
function createEmptyStatusElement() {
  const statusElement = document.createElement("div")
  statusElement.textContent = "Notes is empty"
  statusElement.className = "w-full text-center text-gray-500"
  return statusElement
}

// Function to add new notes
export function addNewNotes() {
  // Get the input title
  const title = noteInput.value.trim()

  // Check if the input is empty
  if (!title) {
    noteInput.reportValidity()
    return false
  }

  // Also check if the last value hasn't cleared yet
  if (noteInput.dataset.lastSubmittedValue === title) return false

  // Get current time and formatted date as DD/MM/YYYY
  const time = Temporal.Now.plainTimeISO().toString({ smallestUnit: "minute" })
  const date = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(Temporal.Now.plainDateISO())

  // Create and add new card
  const card = new Card({id: Date.now(), title, time: `${time} - ${date}`})

  // Save the note data in the local storage
  localStorage.setItem(card.id, JSON.stringify({title: card.title, time: card.time, content: ""}))

  // Put the title value into the last submitted value prop and empty the value from the input element and then exit the function
  noteInput.dataset.lastSubmittedValue = title
  setTimeout(() => noteInput.value = "", 300)
  return true
}

// Function to delete note
export function deleteNote() {
  // Remove the card
  document.getElementById(deletedNote.id).remove()

  // Delete the data from the local storage
  localStorage.removeItem(deletedNote.id)

  // Replace card container element if local storage is empty
  if (!localStorage.length) Card.cardsContainer.replaceWith(createEmptyStatusElement())
}


// Attach state layer and ripple behavior to all static buttons
const initialButtons = document.querySelectorAll("button")
initialButtons.forEach(button => {
  button.classList.add("ripple")
  addButtonStateLayer(button)
})

initialButtons.forEach(button => {
  button.addEventListener("pointerdown", handleRipple)
})

// FAB/Add note button action
document.querySelector(".fab").addEventListener("click", () => toggleDialog(DialogStateEnum.CREATION))
document.querySelector("nav div button").addEventListener("click", () => toggleDialog(DialogStateEnum.CREATION))

// Dark mode toggler
document.querySelector("nav div button:last-of-type").addEventListener("click", e => {
  const parent = e.target.parentElement
  parent.classList.add("rotate-180", "opacity-0")
  parent.addEventListener("transitionend", () => {
    if (e.target.innerHTML === "brightness_2") {
      e.target.innerHTML = "wb_sunny"
      document.querySelector("html").className = "dark"
    } else {
      e.target.innerHTML = "brightness_2"
      document.querySelector("html").className = ""
    }
    parent.classList.remove("rotate-180","opacity-0")
  }, {once:true})
})

// Load all notes data from the browser local storage
let noteData = []
// Check if browser local storage is empty
if (!localStorage.length) {
  // Replace card container with empty status element
  Card.cardsContainer.replaceWith(createEmptyStatusElement())
} else {
  // If not, load all the notes
  for (let i = 0; i < localStorage.length; i++) {
    // Retrieve note data
    const data = JSON.parse(localStorage.getItem(localStorage.key(i)))
    noteData.push({id: localStorage.key(i), ...data})
  }
  // Sort the array based on id
  noteData.sort((a, b) => a.id - b.id);
  // Create and append the note data into card elements
  noteData.forEach(v => new Card(v))
}