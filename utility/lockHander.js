import { Note } from "./NotesManagement"
import { titleBox } from "./saveHandler"

// DOM Elements
const lockBtn = document.getElementsByClassName("editing-lock")[0]

// Function to toggle contenteditable attribute on title box and content box
function toggleContentEditable(state) {
    titleBox.setAttribute("contenteditable", state)
    titleBox.nextElementSibling.setAttribute("contenteditable", state)
}

// Function toggle note editing lock
function toggleEditLock() {
    const locked = Note.currentNote.locked

    // Check if not locked
    if (!locked) {
        // Set locked state
        Note.setNote({...Note.currentNote, locked: true})

        // Change the locked icon into unlocked icon
        lockBtn.firstElementChild.innerHTML = "lock_open_right"

        // Set the message tooltip on the lock button
        lockBtn.setAttribute("title","Unlock this note")

        // Toggle contenteditable attribute inside title box and content box
        toggleContentEditable(false)
    } else {
        // Set locked state
        Note.setNote({...Note.currentNote, locked: false})
        
        // Change the unlocked icon into locked icon
        lockBtn.firstElementChild.innerHTML = "lock"
        
        // Set the message tooltip on the lock button
        lockBtn.setAttribute("title","Lock this note")

        // Toggle contenteditable attribute inside title box and content box
        toggleContentEditable(true)
    }
}

// Export all required stuffs
export { lockBtn, toggleEditLock, toggleContentEditable }