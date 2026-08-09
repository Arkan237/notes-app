// Dark mode toggler
document.querySelector("nav div button:last-of-type").addEventListener("click", e => {
  const parent = e.target.parentElement
  parent.classList.add("rotate-180", "opacity-0")
  parent.addEventListener("transitionend", () => {
    if (e.target.innerHTML === "brightness_2") {
      e.target.innerHTML = "wb_sunny"
      document.querySelector("html").className = "dark"
    } else {
      e.target.innerHTML = "brightness_2"
      document.querySelector("html").className = ""
    }
    parent.classList.remove("rotate-180","opacity-0")
  }, {once:true})
})