// DOM Elements
const dialogContainer = document.getElementsByClassName("dialog-container")[0]
const dialogContent = dialogContainer.firstElementChild
const noteInput = dialogContent.querySelector("div:last-of-type div input")
const cardsContainer = document.querySelector("main > div")

// Reset last submitted value from the input element when entering a new one
if (noteInput) {
  noteInput.addEventListener("input", () => {
    noteInput.dataset.lastSubmittedValue = ""
  })
}

// Dialog state enum
const DialogStateEnum = Object.freeze({DELETION: 0, CREATION: 1})

// Note id for deletion
let deletedNoteId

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

function addButtonStateLayer(button) {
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

function handleRipple(e) {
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

// Function to create a new card element
function createCardElement({ id, title, time }) {
  if (!localStorage.length) document.getElementsByTagName("main")[0].firstElementChild.replaceWith(cardsContainer)

  const card = document.createElement('div')
  card.id = id
  card.className = 'card ripple'

  const content = document.createElement('span')
  const heading = document.createElement('h3')
  heading.textContent = title
  const paragraph = document.createElement('p')
  paragraph.textContent = time
  content.appendChild(heading)
  content.appendChild(paragraph)

  const button = document.createElement('button')
  button.className = 'overflow-hidden relative text-primary dark:text-primary-dark'
  const icon = document.createElement('i')
  icon.className = 'material-icons'
  icon.style.fontSize = '2rem'
  icon.textContent = 'delete'
  button.appendChild(icon)

  button.addEventListener('click', e => {
    deletedNoteId = e.target.parentElement.parentElement.id
    toggleDialog(DialogStateEnum.DELETION)
  })
  button.classList.add('ripple')
  addButtonStateLayer(button)
  button.addEventListener('pointerdown', handleRipple)

  card.appendChild(content)
  card.appendChild(button)
  card.addEventListener("pointerdown", handleRipple)
  addButtonStateLayer(card)
  return card
}

// Function to append the card
function appendCard(cardData) {
  cardsContainer.appendChild(createCardElement(cardData))
}

// Function to add new notes
function addNewNotes() {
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

  // Create an object from the data
  const cardData = { id: Date.now(), title, time: `${time} - ${date}`, content: "" }

  // Add Card Elements into the DOM
  appendCard(cardData)

  // Save the note data in the local storage
  localStorage.setItem(cardData.id, JSON.stringify({title: cardData.title, time: cardData.time, content: cardData.content}))

  // Put the title value into the last submitted value prop and empty the value from the input element and then exit the function
  noteInput.dataset.lastSubmittedValue = title
  noteInput.value = ""
  return true
}

// Function to delete note
function deleteNote() {
  // Remove the card
  document.getElementById(deletedNoteId).remove()

  // Delete the data from the local storage
  localStorage.removeItem(deletedNoteId)

  // Replace card container element if local storage is empty
  if (!localStorage.length) cardsContainer.replaceWith(createEmptyStatusElement())
}

// Function to add dialog action button
function addDialogBtnAction(dialogState) {
  const dialogBtnContainer = document.getElementsByClassName("btn-container")[dialogState].children

  for (const button of dialogBtnContainer) {
    button.onclick = e => {
      switch (e.target.textContent) {
        case "Cancel":
          toggleDialog(dialogState, true)
          e.target.innerHTML = "Cancel"
          break
        case "Delete":
          deleteNote()
          toggleDialog(dialogState, true)
          e.target.innerHTML = "Delete"
          break
        case "OK":
          if (addNewNotes()) toggleDialog(dialogState, true)
          e.target.innerHTML = "OK"
          break
      }
    }
  }
}

// Function to show/hide dialog box
function toggleDialog(dialogState, hide=false) {
  // Toggle dialog content
  if (!hide) {
    // Unhide dialog content
    dialogContent.children[dialogState].classList.remove("hidden")
    // Unhide dialog container
    dialogContainer.classList.remove("hidden", "fade-out")
    dialogContainer.classList.add("fade-in")
    dialogContent.classList.remove("ease-emphasized-accelerate", "opacity-0")
    dialogContent.classList.add("ease-emphasized-decelerate", "opacity-100")
    setTimeout(() => dialogContent.classList.add("scale-100"), 0) // Make the scaling asynchronous
    // Add dialog button action
    addDialogBtnAction(dialogState)
  } else {
    // Fade out dialog container
    dialogContainer.classList.remove("fade-in")
    dialogContainer.classList.add("fade-out")
    dialogContent.classList.remove("ease-emphasized-decelerate", "opacity-100")
    dialogContent.classList.add("ease-emphasized-accelerate", "opacity-0")
    dialogContent.classList.remove("scale-100")
    
    // Hide dialog
    dialogContainer.addEventListener("animationend", () => {
      dialogContainer.classList.remove("fade-out")
      dialogContent.children[dialogState].classList.add("hidden")
      dialogContainer.classList.add("hidden")
    }, { once: true })
  }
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
  cardsContainer.replaceWith(createEmptyStatusElement())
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
  noteData.forEach(v => appendCard(v))
}