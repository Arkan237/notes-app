import "../utility/effectHandler"
import "../utility/darkModeHandler"

// Return to home screen when back button is pressed
document.querySelector("nav header button").addEventListener("click", () => history.back())

// Change font color icon color into the current color input value
document.querySelector(".formatting-bar label input").addEventListener("change", e => e.target.previousElementSibling.style.color = e.target.value)