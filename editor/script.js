import "../utility/darkModeHandler"
import { addButtonStateLayer, removeButtonStateLayer, handleRipple } from "../utility/effectHandler"

const titleBox = document.querySelector("main h1")
const formattingBar = document.getElementsByClassName("formatting-bar")[0]
const saveBtn = document.getElementsByClassName("save")[0]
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

// Function to toggle save button
function toggleSaveBtn() {
    if (saveBtn.hasAttribute("disabled")) {
        // Remove disabled atrribute
        saveBtn.removeAttribute("disabled")
        // Add ripple and hover state effect to save button
        saveBtn.addEventListener("pointerdown",handleRipple) 
        addButtonStateLayer(saveBtn)
        // Add blinking save badge into the save button
        saveBtn.firstElementChild.innerHTML = 'save <div class="size-2.5 rounded-full bg-primary absolute right-0 bottom-0 dark:bg-primary-dark"><div class="w-full h-full bg-primary rounded-full opacity-80 animate-ping dark:bg-primary-dark"></div></div>'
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

// Return to home screen when back button is pressed
document.querySelector("nav header button").addEventListener("click", () => history.back())

// Change font color icon color into the current color input value
document.querySelector(".formatting-bar label input").addEventListener("change", e => e.target.previousElementSibling.style.color = e.target.value)

// Change the title box based on the actual note title
titleBox.innerHTML = currentNote.title

// Move the formattingBar when the visual viewport changes size or when moved/scrolled in tablet or mobile screen
if (window.innerWidth < 1024) {
    window.visualViewport?.addEventListener("resize",moveFormattingBar)
    window.visualViewport?.addEventListener("scroll",moveFormattingBar)
}