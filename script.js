// DOM Elements
const dialogContainer = document.getElementsByClassName("dialog-container")[0]
const dialogContent = dialogContainer.firstElementChild

// Dialog state enum
const DialogStateEnum = Object.freeze({DELETION: 0, CREATION: 1})

// Function to add dialog action button
function addDialogBtnAction(dialogState) {
  const dialogBtnContainer = document.getElementsByClassName("btn-container")[dialogState].children

  // Iterate through the dialogBtnContainer
  for (const button of dialogBtnContainer) {
    // Add event listener to each button
    button.addEventListener("click", e => {
      // Check the text content inside the button
      switch(e.target.textContent) {
        // Cancel button
        case "Cancel":
          // Close the dialog
          toggleDialog(dialogState, true)
          e.target.innerHTML = "Cancel"
          break
        case "Delete":
          e.target.innerHTML = "Delete"
          break
        case "OK":
          alert("OK")
          e.target.innerHTML = "OK"
        break
      }
    })
  }
}

// Function to show/hide dialog box
function toggleDialog(dialogState, hide=false) {
  // Toggle dialog content
  if (!hide) {
    // Unhide dialog content
    dialogContent.children[dialogState].classList.remove("hidden")
    // Unhide dialog container
    dialogContainer.classList.remove("hidden", "fade-out")
    dialogContainer.classList.add("fade-in")
    dialogContent.classList.remove("ease-emphasized-accelerate", "opacity-0")
    dialogContent.classList.add("ease-emphasized-decelerate", "opacity-100")
    setTimeout(() => dialogContent.classList.add("scale-100"), 0) // Make the scaling asynchronous
    // Add dialog button action
    addDialogBtnAction(dialogState)
  } else {
    // Fade out dialog container
    dialogContainer.classList.remove("fade-in")
    dialogContainer.classList.add("fade-out")
    dialogContent.classList.remove("ease-emphasized-decelerate", "opacity-100")
    dialogContent.classList.add("ease-emphasized-accelerate", "opacity-0")
    dialogContent.classList.remove("scale-100")
    
    // Hide dialog
    dialogContainer.addEventListener("animationend", () => {
      dialogContainer.classList.remove("fade-out")
      dialogContent.children[dialogState].classList.add("hidden")
      dialogContainer.classList.add("hidden")
    }, { once: true })
  }
}

// Add ripple effect to all button elements
document.querySelectorAll("button").forEach(e => e.classList.add("ripple"))

// Ripple animation
document.querySelectorAll(".ripple").forEach((button) => {
  button.addEventListener("pointerdown", (e) => {
    e.stopPropagation();

    const rect = button.getBoundingClientRect();

    const diameter = Math.max(rect.width, rect.height) * 2;
    const radius = diameter / 2;

    const ripple = document.createElement("span");
    ripple.className = "ripple-effect";

    ripple.style.width = `${diameter}px`;
    ripple.style.height = `${diameter}px`;

    ripple.style.left = `${e.clientX - rect.left - radius}px`;
    ripple.style.top = `${e.clientY - rect.top - radius}px`;

    button.appendChild(ripple);

    ripple.addEventListener("animationend", () => {
      ripple.remove();
    });
  });
});


// Delete button action
document.querySelectorAll(".card button").forEach(button => {
  button.addEventListener("click",() => toggleDialog(DialogStateEnum.DELETION))
})

// FAB/Add note button action
document.querySelector(".fab").addEventListener("click", () => toggleDialog(DialogStateEnum.CREATION))
document.querySelector("nav div button").addEventListener("click", () => toggleDialog(DialogStateEnum.CREATION))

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