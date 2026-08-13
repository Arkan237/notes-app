import "../utility/darkModeHandler"
import { saveBtn, titleBox, handleSave, inputHandler } from "../utility/saveHandler"
import { HistoryEnum, historyState, toggleUndoRedo } from "../utility/historyHandler"

const formattingBar = document.getElementsByClassName("formatting-bar")[0]
const currentNote = JSON.parse(localStorage.getItem(sessionStorage.getItem("target")))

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

/* TODO: Fix the undo and redo bug 
Idea: See what happened into the undo and redo stack before undo and redo. Use external button to do it and bind it with some function to log the stack into console and see how the mechanism work
*/
// Undo change when undo effect triggered
document.addEventListener("undo", () => {
    // Copy last element of undo stack into redo stack
    historyState.redo = historyState.undoStack.at(-1)
    
    // Toggle redo button
    toggleUndoRedo(HistoryEnum.REDO, false)
    
    // Undo action function
    const undoAction = value => {
        // Restore last change from undo stack
        if (Object.keys(value)[0] === "title") titleBox.innerHTML = value.title
        else {
            titleBox.nextElementSibling.innerHTML = value.content
            console.log(value.content)
        }
        // Remove the last change from the stack
        historyState.undoStack.pop()
        console.log("Undo stack after")
        console.log(historyState.undoStack)
        console.log("Redo stack after")
        console.log(historyState.redoStack)
    }

    // Check if undo stack has only two element
    // If yes, refer to the first element
    if (historyState.undoStack.length === 2) {
        const type = Object.keys(historyState.undoStack.at(-1))[0]
        const firstElement = historyState.undoStack.at(-2)
        undoAction({[type] : (type === "title" ? firstElement.title : firstElement.content)})
    // If not, refer to the last element
    } else undoAction(historyState.undoStack.at(-1))
    
    // Disable undo button if undo stack only have one element
    if (historyState.undoStack.length === 1) toggleUndoRedo(HistoryEnum.UNDO, true)
})

// Redo change when undo effect triggered
document.addEventListener("redo", () => {
    // Copy last element of redo stack into undo stack
    historyState.undo = historyState.redoStack.at(-1)

    // Toggle undo button
    toggleUndoRedo(HistoryEnum.UNDO, false)
    
    // Restore the last change from the redo stack
    const value = historyState.redoStack.at(-1)
    if (Object.keys(value)[0] === "title") titleBox.innerHTML = value.title
    else titleBox.nextElementSibling.innerHTML = value.content

    // Remove the last change from the stack
    historyState.redoStack.pop()
    console.log("Undo stack after")
    console.log(historyState.undoStack)
    console.log("Redo stack after")
    console.log(historyState.redoStack)

    // Disable redo button if redo stack is empty
    if (!historyState.redoStack.length) toggleUndoRedo(HistoryEnum.REDO, true)
})

// Return to home screen when back button is pressed
document.querySelector("nav header button").addEventListener("click", () => history.back())

// Change font color icon color into the current color input value
document.querySelector(".formatting-bar label input").addEventListener("change", e => e.target.previousElementSibling.style.color = e.target.value)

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