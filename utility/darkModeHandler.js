// DOM Elements
const html = document.querySelector("html")
const button = document.querySelector("nav div button:last-of-type")
const colorInput = document.querySelector(".formatting-bar label input")

// Function to change the default color input value when the content is empty
function changeDefaultInputColor() {
  // Retrieve the content inside local storage
  const content = JSON.parse(localStorage.getItem(sessionStorage.getItem("target"))).content

  // Check if the content is empty
  if (!content) {
    // Check current theme and change the value based on the theme
    if (html.className === "dark") colorInput.value = "#FFFFFF"
    else colorInput.value = "#000000"

    // Change icon color
    colorInput.previousElementSibling.style.color = colorInput.value
  }
}

// Load the theme from the session storage
const currentTheme = sessionStorage.getItem("theme") || ""
if (currentTheme) {
  if (currentTheme === "light") {
    button.firstElementChild.innerHTML = "dark_mode"
    button.setAttribute("title","Switch to dark mode")
  } else {
    button.firstElementChild.innerHTML = "light_mode"
    button.setAttribute("title","Switch to light mode")
  }
  html.className = currentTheme
}

// Dark mode toggler
button.addEventListener("click", e => {
  const parent = e.target.parentElement
  parent.classList.add("rotate-180", "opacity-0")
  parent.addEventListener("transitionend", () => {
    if (e.target.innerHTML === "dark_mode") {
      e.target.innerHTML = "light_mode"
      e.target.setAttribute("title","Switch to light mode")
      html.className = "dark"
    } else {
      e.target.innerHTML = "dark_mode"
      e.target.setAttribute("title","Switch to dark mode")
      html.className = "light"
    }
    parent.classList.remove("rotate-180","opacity-0")
    sessionStorage.setItem("theme",html.className)
    changeDefaultInputColor()
  }, {once:true})
})

// Change the default color on load too
if (colorInput) window.addEventListener("load", changeDefaultInputColor)