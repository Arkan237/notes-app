import { debounce } from "../utility/debounce"
import { addButtonStateLayer, handleRipple, removeButtonStateLayer } from "./effectHandler"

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
    // Effect toggler
    const toggleEffect = (button, remove) => {
        if (!remove) {
            button.addEventListener("pointerdown", handleRipple)
            addButtonStateLayer(button)
        } else {
            button.removeEventListener("pointerdown", handleRipple)
            removeButtonStateLayer(button)
        }
    }

    // Check type of button
    if (type === HistoryEnum.UNDO) {
        undoBtn.disabled = disable
        toggleEffect(undoBtn, disable)
    } else if (type === HistoryEnum.REDO) {
        redoBtn.disabled = disable
        toggleEffect(redoBtn, disable)
    }
}

// Function to push new value into undo stack with debounce
const setUndoStackDebouce = debounce(v => historyState.undo = v, 300)

// Trigger undo/redo event when undo/redo button is pressed or user pressed a keyboard shortcut
undoBtn.addEventListener("click", () => document.dispatchEvent(new Event("undo")))
redoBtn.addEventListener("click", () => document.dispatchEvent(new Event("redo")))
window.addEventListener("keydown", e => {
        // Check what type of key is being pressed and the button doesn't disabled
        // For undo (Ctrl + Z)
        if (e.ctrlKey && e.key === "z" && !undoBtn.disabled) {
            e.preventDefault()
            document.dispatchEvent(new Event("undo"))
        // For redo (Ctrl + Y)
        } else if (e.ctrlKey && e.key === "y" && !redoBtn.disabled) {
            e.preventDefault()
            document.dispatchEvent(new Event("redo"))
        }
})

// Export essential stuffs
export { historyState, HistoryEnum, toggleUndoRedo, setUndoStackDebouce }