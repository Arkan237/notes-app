import { Note } from "./NotesManagement"

// DOM Elements
const lockBtn = document.getElementsByClassName("editing-lock")[0]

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
    } else {
        // Set locked state
        Note.setNote({...Note.currentNote, locked: false})

        // Change the unlocked icon into locked icon
        lockBtn.firstElementChild.innerHTML = "lock"

        // Set the message tooltip on the lock button
        lockBtn.setAttribute("title","Lock this note")
    }
}

// Export all required stuffs
export { lockBtn, toggleEditLock }