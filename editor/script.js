import "../utility/effectHandler"
import "../utility/darkModeHandler"

const titleBox = document.querySelector("main h1")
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