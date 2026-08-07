// DOM Elements
const dialogContainer = document.getElementsByClassName("dialog-container")[0]
const dialogContent = dialogContainer.firstElementChild
const noteInput = dialogContent.querySelector("div:last-of-type div input")

// Reset last submitted value from the input element when entering a new one
if (noteInput) {
  noteInput.addEventListener("input", () => {
    noteInput.dataset.lastSubmittedValue = ""
  })
}

// Dialog state enum
const DialogStateEnum = Object.freeze({DELETION: 0, CREATION: 1})

// Card list
let cards = []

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

  // Insert the data into the card lists
  cards.push({ id: Date.now(), title, time: `${time} - ${date}` })

  // Add Card Elements into the DOM
  document.querySelector("main > div").innerHTML = cards.map(({id,title,time}) => {
    return `<div id=${id} class="card ripple">
      <span>
        <h3>${title}</h3>
        <p>${time}</p>
      </span>
      <button class="overflow-hidden relative text-primary dark:text-primary-dark">
        <i class="material-icons" style="font-size: 2rem;">delete</i>
      </button>
    </div>`
  }).join("")
  
  // Put the title value into the last submitted value prop and empty the value from the input element and then exit the function
  noteInput.dataset.lastSubmittedValue = title
  noteInput.value = ""
  return true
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

// Add ripple effect to all button elements
document.querySelectorAll("button").forEach(button => {
  button.classList.add("ripple")
  addButtonStateLayer(button)
})

// Ripple animation
document.querySelectorAll(".ripple").forEach((button) => {
  button.addEventListener("pointerdown", (e) => {
    e.stopPropagation();

    const rect = button.getBoundingClientRect();

    const diameter = Math.max(rect.width, rect.height) * 2;
    const radius = diameter / 2;

    const ripple = document.createElement("span");
    ripple.className = "ripple-effect";

    ripple.style.width = `${diameter}px`;
    ripple.style.height = `${diameter}px`;

    ripple.style.left = `${e.clientX - rect.left - radius}px`;
    ripple.style.top = `${e.clientY - rect.top - radius}px`;

    button.appendChild(ripple);

    ripple.addEventListener("animationend", () => {
      ripple.remove();
    });
  });
});


// Delete button action
document.querySelectorAll(".card button").forEach(button => {
  button.addEventListener("click",() => toggleDialog(DialogStateEnum.DELETION))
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
