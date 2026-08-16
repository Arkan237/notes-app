import { Card } from "./utility/Card.js"
import { dialogContent, DialogStateEnum, toggleDialog } from "./utility/dialogHandler.js"
import { Note } from "./utility/NotesManagement.js"
import { createEmptyStatusElement } from "./utility/emptyState.js"
import "./utility/darkModeHandler.js"

// FAB/Add note button action
document.querySelector(".fab").addEventListener("click", () => toggleDialog(DialogStateEnum.CREATION))
document.querySelector("nav div button").addEventListener("click", () => toggleDialog(DialogStateEnum.CREATION))

// Listen to custom event and set the deleted note id inside Note class and toggle deletion dialog
window.addEventListener("note:delete-request", event => {
  Note.deletedNote.id = event.detail.id
  toggleDialog(DialogStateEnum.DELETION)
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
    noteData.push({id: localStorage.key(i), ...data, time: data.createTime})
  }
  // Sort the array based on id
  noteData.sort((a, b) => a.id - b.id);
  // Create and append the note data into card elements
  noteData.forEach(v => new Card(v))
}