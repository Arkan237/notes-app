import "../utility/darkModeHandler"
import { saveBtn, titleBox, handleSave, inputHandler } from "../utility/saveHandler"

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

// Return to home screen when back button is pressed
document.querySelector("nav header button").addEventListener("click", () => history.back())

// Change font color icon color into the current color input value
document.querySelector(".formatting-bar label input").addEventListener("change", e => e.target.previousElementSibling.style.color = e.target.value)

// Change the title box based on the actual note title
titleBox.innerHTML = currentNote.title

// Fill the content box based on the data from the local storage
titleBox.nextElementSibling.innerHTML = currentNote.content

// Move the formattingBar when the visual viewport changes size or when moved/scrolled in tablet or mobile screen
if (window.innerWidth < 1024) {
    window.visualViewport?.addEventListener("resize",moveFormattingBar)
    window.visualViewport?.addEventListener("scroll",moveFormattingBar)
}