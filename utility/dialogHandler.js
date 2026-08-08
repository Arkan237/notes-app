import { addNewNotes, deleteNote } from "../script"

// Dialog elements
export const dialogContainer = document.getElementsByClassName("dialog-container")[0]
export const dialogContent = dialogContainer.firstElementChild

// Dialog state enum
export const DialogStateEnum = Object.freeze({DELETION: 0, CREATION: 1})

// Function to add dialog action button
function addDialogBtnAction(dialogState) {
  const dialogBtnContainer = document.getElementsByClassName("btn-container")[dialogState].children

  for (const button of dialogBtnContainer) {
    button.onclick = e => {
      switch (e.target.textContent) {
        case "Cancel":
          toggleDialog(dialogState, true)
          e.target.innerHTML = "Cancel"
          break
        case "Delete":
          deleteNote()
          toggleDialog(dialogState, true)
          e.target.innerHTML = "Delete"
          break
        case "OK":
          if (addNewNotes()) toggleDialog(dialogState, true)
          e.target.innerHTML = "OK"
          break
      }
    }
  }

  // Add keydown event to input element to automatically add new notes
  dialogContent.getElementsByTagName("input")[0].addEventListener("keydown", e => {
    if(e.key === "Enter") if (addNewNotes()) toggleDialog(dialogState, true)
  })
}

// Function to show/hide dialog box
export function toggleDialog(dialogState, hide=false) {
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