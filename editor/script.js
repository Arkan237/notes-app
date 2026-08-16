import "../utility/darkModeHandler"
import { Note } from "../utility/NotesManagement"
import { saveBtn, titleBox, handleSave, inputHandler, markToSave } from "../utility/saveHandler"
import { HistoryEnum, historyState, toggleUndoRedo } from "../utility/historyHandler"
import { detectCursorChanged, getCursorPosition, setCursorPosition } from "../utility/cursorHander"
import "../utility/devMode"
import { lockBtn, toggleContentEditable, toggleEditLock } from "../utility/lockHander"

const formattingBar = document.getElementsByClassName("formatting-bar")[0]
const currentNote = Note.currentNote

// Function to re-placing formatting bar in mobile device when keyboard appear
function moveFormattingBar() {
    // Get the visible viewport to user
    const viewport = window.visualViewport

    // Fallback if browser doesn't support visualViewport
    if (!viewport) return

    // Calculate the keyboard height
    const keyboardHeight = window.innerHeight - viewport.height - viewport.offsetTop

    // Move the formatting bar on top of the keyboard
    formattingBar.style.bottom = `${Math.max(0, keyboardHeight)}px`
}

// Lock the note when lock button is clicked
lockBtn.addEventListener("click", toggleEditLock)

// Detect any change from the editor area
titleBox.addEventListener("input",inputHandler)
titleBox.nextElementSibling.addEventListener("input",inputHandler)

// Save the note when save button is clicked or user pressed Ctrl + S shortcut
saveBtn.addEventListener("click",handleSave)
window.addEventListener("keydown", e => {
    if (e.ctrlKey && e.key === "s") {
        // Prevent default browser action
        e.preventDefault()

        // Trigger note saving
        handleSave()
    }
})

// Set current cursor position into undo stack if undo stack is only has one element
function handleFocus(e) {
    detectCursorChanged(e.target, cursorPos => {
        if (historyState.undoStack.length === 1) historyState.undoStack[0].cursor = cursorPos
    }) 
}
titleBox.addEventListener("focus", handleFocus)
titleBox.nextElementSibling.addEventListener("focus", handleFocus)

// Undo change when undo effect triggered
document.addEventListener("undo", () => {
    // Undo action function
    const undoAction = value => {
        // Restore last change from undo stack
        if (Object.keys(value)[0] === "title") {
            // Set title box value
            titleBox.innerHTML = value.title
            // Move the cursor from the last position
            setCursorPosition(titleBox, value.cursor)
        } else {
            // Set content value
            titleBox.nextElementSibling.innerHTML = value.content
            // Move the cursor from the last position
            // if (value.cursor) setCursorPosition(titleBox.nextElementSibling, value.cursor)
            setCursorPosition(titleBox.nextElementSibling, value.cursor)
        }

        // Move the last change into redo stack 
        historyState.redo = historyState.undoStack.pop()
    }

    // Check if undo stack has only two element
    // If yes, refer the key from the last element
    // If not, refer the key from one element behind last
    if (historyState.undoStack.length === 2) {
        const type = Object.keys(historyState.undoStack.at(-1))[0]
        const firstElement = historyState.undoStack.at(-2)
        undoAction({[type] : (type === "title" ? firstElement.title : firstElement.content), cursor: firstElement.cursor})
    } else undoAction(historyState.undoStack.at(-2))
    
    // Toggle redo button
    toggleUndoRedo(HistoryEnum.REDO, false)

    // Mark note for saving after undo
    markToSave()
    
    // Disable undo button if undo stack only have one element
    if (historyState.undoStack.length === 1) toggleUndoRedo(HistoryEnum.UNDO, true)
})

// Redo change when undo effect triggered
document.addEventListener("redo", () => {
    // Restore the last change from the redo stack
    const value = historyState.redoStack.at(-1)
    if (Object.keys(value)[0] === "title") {
        // Set title box value
        titleBox.innerHTML = value.title
        
        // Move the cursor from the last position
        setCursorPosition(titleBox, value.cursor)
    } else {
        // Set content value
        titleBox.nextElementSibling.innerHTML = value.content
        
        // Move the cursor from the last position
        if (value.cursor) setCursorPosition(titleBox.nextElementSibling, value.cursor)
    }
    
    // Move the last change into undo stack
    historyState.undo = historyState.redoStack.pop()

    // Toggle undo button
    toggleUndoRedo(HistoryEnum.UNDO, false)

    // Disable redo button if redo stack is empty
    if (!historyState.redoStack.length) toggleUndoRedo(HistoryEnum.REDO, true)
})

// Return to home screen when back button is pressed
document.querySelector("nav header button").addEventListener("click", () => history.back())

// Change font color icon color into the current color input value
document.querySelector(".formatting-bar label input").addEventListener("change", e => e.target.previousElementSibling.style.color = e.target.value)

// Change locked button icon based on the locked status and toggle content editable based on the locked status
document.addEventListener("DOMContentLoaded", () => {
    if (Note.currentNote.locked) {
        lockBtn.firstElementChild.innerHTML = "lock_open_right"
        toggleContentEditable(false)   
    } else {
        lockBtn.firstElementChild.innerHTML = "lock"
        toggleContentEditable(true)   
    }
})

// Change the title box based on the actual note title
titleBox.innerHTML = currentNote.title

// Fill the content box based on the data from the local storage
titleBox.nextElementSibling.innerHTML = currentNote.content

// Put current title and content into undo stack
historyState.undo = {title: currentNote.title, content: currentNote.content}

// Move the formattingBar when the visual viewport changes size or when moved/scrolled in tablet or mobile screen
if (window.innerWidth < 1024) {
    window.visualViewport?.addEventListener("resize",moveFormattingBar)
    window.visualViewport?.addEventListener("scroll",moveFormattingBar)
}