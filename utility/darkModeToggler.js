// Dark mode toggler
document.querySelector("nav div button:last-of-type").addEventListener("click", e => {
  const parent = e.target.parentElement
  parent.classList.add("rotate-180", "opacity-0")
  parent.addEventListener("transitionend", () => {
    if (e.target.innerHTML === "dark_mode") {
      e.target.innerHTML = "light_mode"
      document.querySelector("html").className = "dark"
    } else {
      e.target.innerHTML = "dark_mode"
      document.querySelector("html").className = ""
    }
    parent.classList.remove("rotate-180","opacity-0")
  }, {once:true})
})