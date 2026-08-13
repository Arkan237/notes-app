import { debounce } from "../utility/debounce"

// Undo & Redo Button
const undoBtn = document.getElementsByClassName("undo")[0]
const redoBtn = document.getElementsByClassName("redo")[0]

// History stack
const historyState = {
    undoStack: [],
    redoStack: [],
    set undo(value) {this.undoStack.push(value)},
    set redo(value) {this.redoStack.push(value)},
}

// History button enum
const HistoryEnum = Object.freeze({UNDO: 0, REDO: 1})

// Function to toggle undo & redo button state
function toggleUndoRedo(type, disable) {
    if (type === HistoryEnum.UNDO) undoBtn.disabled = disable
    else if (type === HistoryEnum.REDO) redoBtn.disabled = disable
}

// Function to push new value into undo stack with debounce
const setUndoStackDebouce = debounce(v => historyState.undo = v, 300)

// Trigger undo/redo event when undo/redo button is pressed or user pressed a keyboard shortcut
undoBtn.addEventListener("click", () => document.dispatchEvent(new Event("undo")))
redoBtn.addEventListener("click", () => document.dispatchEvent(new Event("redo")))
window.addEventListener("keydown", e => {
    // Check if undo or redo button aren't disabled
    if (!undoBtn.disabled || !redoBtn.disabled) {
        // Check what type of key is being pressed
        // For undo (Ctrl + Z)
        if (e.ctrlKey && e.key === "z") {
            e.preventDefault()
            document.dispatchEvent(new Event("undo"))
        // For redo (Ctrl + Y)
        } else if (e.ctrlKey && e.key === "y") {
            e.preventDefault()
            document.dispatchEvent(new Event("redo"))
        }
    }
})

// Export essential stuffs
export { historyState, HistoryEnum, toggleUndoRedo, setUndoStackDebouce }