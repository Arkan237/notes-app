import { Card } from "./utility/Card.js"
import { dialogContent, DialogStateEnum, toggleDialog } from "./utility/dialogHandler.js"

// Function to create empty status element
export function createEmptyStatusElement() {
  const statusElement = document.createElement("div")
  statusElement.textContent = "Notes is empty"
  statusElement.className = "w-full text-center text-gray-500"
  return statusElement
}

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