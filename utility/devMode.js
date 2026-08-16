// NOTE: ONLY USED IN DEVELOPMENT PROCESS

import { getCursorPosition } from "./cursorHander"
import { historyState } from "./historyHandler"
import { titleBox } from "./saveHandler"
import { Note } from "./NotesManagement"

let devMode = false
function toggleDevMode() {
    const handleClick = () => alert("You're in developer mode!\nOnly intended for development purpose.\nOption: \nAlt + 1: Log all\nAlt + 2: Log undo stack\nAlt + 3: Log redo stack\nAlt + 4: Log cursor position\nAlt + 5: Log current note object")
    if (!devMode) {
        const element = document.createElement("div")
        element.textContent = "⚠️ Dev Mode"
        element.className = "dev-mode fixed bottom-5 left-5 px-5 py-2 font-bold bg-amber-400 cursor-pointer"
        document.body.appendChild(element)
        element.addEventListener("click", handleClick)
        window.addEventListener("keydown",handleKeydown)
        sessionStorage.setItem("devMode", true)
    } else {
        const element = document.querySelector(".dev-mode")
        element.removeEventListener("click",handleClick)
        element.remove()
        window.removeEventListener("keydown",handleKeydown)
        sessionStorage.setItem("devMode", false)
    }
    devMode = !devMode
}

function logUndoStack() {
    console.log("Undo stack")
    console.log(historyState.undoStack)
}

function logRedoStack() {
    console.log("Redo stack")
    console.log(historyState.redoStack)
}

function logCursorPos() {
    console.log(`Cursor position (title area): ${getCursorPosition(titleBox)}`)
    console.log(`Cursor position (content area): ${getCursorPosition(titleBox.nextElementSibling)}`)
}

function logCurrentNote() {
    console.log("Current note object:")
    console.log(Note.currentNote)
}

function handleKeydown(e) {
    if (e.altKey && e.key === "1") {
        e.preventDefault()
        logUndoStack()
        logRedoStack()
        logCursorPos()
        logCurrentNote()
    } else if (e.altKey && e.key === "2") {
        e.preventDefault()
        logUndoStack()
    } else if (e.altKey && e.key === "3") {
        e.preventDefault()
        logRedoStack()
    } else if (e.altKey && e.key === "4") {
        e.preventDefault()
        logCursorPos()

    } else if (e.altKey && e.key === "5") {
        e.preventDefault()
        logCurrentNote()
    }
}

window.addEventListener("keydown", e => {
    if (e.key === "F3") {
        e.preventDefault()
        toggleDevMode()
    }
})

if (sessionStorage.getItem("devMode") === "true") toggleDevMode()