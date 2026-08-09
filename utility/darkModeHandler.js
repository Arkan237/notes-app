// DOM Elements
const html = document.querySelector("html")
const button = document.querySelector("nav div button:last-of-type")

// Load the theme from the session storage
const currentTheme = sessionStorage.getItem("theme") || ""
if (currentTheme) {
  button.firstElementChild.innerHTML = (currentTheme === "light") ? "dark_mode" : "light_mode"
  html.className = currentTheme
}

// Dark mode toggler
button.addEventListener("click", e => {
  const parent = e.target.parentElement
  parent.classList.add("rotate-180", "opacity-0")
  parent.addEventListener("transitionend", () => {
    if (e.target.innerHTML === "dark_mode") {
      e.target.innerHTML = "light_mode"
      html.className = "dark"
    } else {
      e.target.innerHTML = "dark_mode"
      html.className = "light"
    }
    parent.classList.remove("rotate-180","opacity-0")
    sessionStorage.setItem("theme",html.className)
  }, {once:true})
})