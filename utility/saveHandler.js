import { addButtonStateLayer, removeButtonStateLayer, handleRipple } from "../utility/effectHandler"
import { Note } from "../utility/NotesManagement"
import { getCursorPosition } from "./cursorHander";
import { HistoryEnum, historyState, setUndoStackDebouce, toggleUndoRedo } from "./historyHandler";
import { SnackBar } from "./SnackBar";

// DOM Elements
const saveBtn = document.getElementsByClassName("save")[0]
const titleBox = document.querySelector("main h1")

// Saved state
let isNotSaved = false;

// Function to toggle save button
function toggleSaveBtn() {
    if (isNotSaved) {
        // Make the action only run once
        if (saveBtn.hasAttribute("disabled")) {
            // Remove disabled atrribute
            saveBtn.removeAttribute("disabled")
            // Add ripple and hover state effect to save button
            saveBtn.addEventListener("pointerdown",handleRipple) 
            addButtonStateLayer(saveBtn)
            // Add blinking save badge into the save button
            saveBtn.firstElementChild.innerHTML = 'save <div class="size-2.5 rounded-full bg-primary absolute right-0 bottom-0 dark:bg-primary-dark"><div class="w-full h-full bg-primary rounded-full opacity-80 animate-ping dark:bg-primary-dark"></div></div>'
        }
    } else {
        // Add disabled atrribute
        saveBtn.setAttribute("disabled","")
        // Remove ripple and hover state effect to save button
        saveBtn.removeEventListener("pointerdown",handleRipple) 
        removeButtonStateLayer(saveBtn)
        // Remove blinking save badge from the save button
        saveBtn.firstElementChild.innerHTML = "save"
    }
}

// Function to trigger note saving
function handleSave() {
    // Only run when save button is enabled
    if (!saveBtn.disabled) {
        // Check if the title isn't empty
        if (titleBox.innerHTML !== "<br>") {
            // Change back isNotSaved state to false
            isNotSaved = false
    
            // Save to local storage
            Note.saveNote(titleBox.innerHTML, titleBox.nextElementSibling.innerHTML)
    
            // Return the save button state to disabled
            toggleSaveBtn()
    
            // Disable redo button also
            toggleUndoRedo(HistoryEnum.REDO, true)
    
            // Clear redo stack
            historyState.redoStack.length = 0
    
            // Show the snack bar
            new SnackBar("Note saved successfully")
    
            // Remove beforeUnload event
            window.onbeforeunload = null
        } else {
            // Show warning to user
            new SnackBar("Unable to save note")
    
            // Return the focus back to the titleBox component
            titleBox.focus()
        }
    }
}

// Function to mark the note for saving
function markToSave() {
    // Change isNotSaved state to true
    isNotSaved = true
    
    // Call toggleSaveBtn() function
    toggleSaveBtn()
    
    // Prevent user from leaving editor page before save
    window.onbeforeunload = e => e.preventDefault()
}

// inputHandler function
function inputHandler(e) {
    // Push changes into undo stack with debounce
    setUndoStackDebouce({[(e.target.tagName === "H1" ? "title" : "content")]: e.target.innerHTML, cursor: getCursorPosition(e.target)})

    // Clear redo stack
    historyState.redoStack.length = 0
    
    // Toggle undo & redo button
    toggleUndoRedo(HistoryEnum.UNDO, false)
    toggleUndoRedo(HistoryEnum.REDO, true)
    
    // Mark note for saving
    markToSave()
}

// Export all required stuffs
export {saveBtn, titleBox, handleSave, inputHandler, markToSave}