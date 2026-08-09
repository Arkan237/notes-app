import "../utility/effectHandler"
import "../utility/darkModeHandler"

const titleBox = document.querySelector("main h1")
const currentNote = JSON.parse(localStorage.getItem(sessionStorage.getItem("target")))

// Return to home screen when back button is pressed
document.querySelector("nav header button").addEventListener("click", () => history.back())

// Change font color icon color into the current color input value
document.querySelector(".formatting-bar label input").addEventListener("change", e => e.target.previousElementSibling.style.color = e.target.value)

// Change the title box based on the actual note title
titleBox.innerHTML = currentNote.title