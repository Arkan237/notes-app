import { Note } from "./NotesManagement"

// Dialog elements
export const dialogContainer = document.getElementsByClassName("dialog-container")[0]
export const dialogContent = dialogContainer.firstElementChild
export const dialogInputBox = dialogContainer.querySelector("div:last-of-type div input")

// Dialog state enum
export const DialogStateEnum = Object.freeze({DELETION: 0, CREATION: 1})

// Function to validate input
function validateInput(title) {
  // Check if the input box is empty
  if (!title) {
    dialogInputBox.reportValidity()
    return false
  }

  // Also check if the last value hasn't cleared yet
  if (dialogInputBox.dataset.lastSubmittedValue === title) return false

  // If all passed, return true
  return true
}

// Function to add dialog action button
function addDialogBtnAction(dialogState) {
  const dialogBtnContainer = document.getElementsByClassName("btn-container")[dialogState].children

  const addNote = () => {
    // Retrieve the input
    const title = dialogInputBox.value.trim()
    
    // Check if input is valid
    if (validateInput(title)) {
      // Create new Note object
      const note = new Note(title)
      // Close the dialog
      toggleDialog(dialogState, true)
      // Put the title value into the last submitted value prop and empty the value from the input element and then exit the function
      dialogInputBox.dataset.lastSubmittedValue = title
      setTimeout(() => dialogInputBox.value = "", 300)
    } else {
      // Set invalid color for input box and its label
      dialogInputBox.classList.add("focus:invalid:border-error", "dark:focus:invalid:border-error-dark")
      dialogInputBox.nextElementSibling.classList.add("peer-focus:peer-invalid:text-error", "dark:peer-focus:peer-invalid:text-error-dark")
    }
  }

  for (const button of dialogBtnContainer) {
    button.onclick = e => {
      switch (e.target.textContent) {
        case "Cancel":
          toggleDialog(dialogState, true)
          e.target.innerHTML = "Cancel"
          break
        case "Delete":
          Note.deleteNote()
          toggleDialog(dialogState, true)
          e.target.innerHTML = "Delete"
          break
        case "OK":
          addNote()
          e.target.innerHTML = "OK"
          break
      }
    }
  }

  // Add keydown event to input element to automatically add new notes
  dialogContent.getElementsByTagName("input")[0].addEventListener("keydown", e => {
    if(e.key === "Enter") addNote()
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
    // Focus on input box in new note dialog
    if (dialogState === DialogStateEnum.CREATION) dialogInputBox.focus()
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

// Reset last submitted value from the input element when entering a new one
if (dialogInputBox) {
  dialogInputBox.addEventListener("input", () => {
    dialogInputBox.dataset.lastSubmittedValue = ""
  })
}

// Remove invalid input style after lost focus
dialogInputBox.addEventListener("blur", () => {
  if(dialogInputBox.classList.contains("focus:invalid:border-error")) {
      dialogInputBox.classList.remove("focus:invalid:border-error", "dark:focus:invalid:border-error-dark")
      dialogInputBox.nextElementSibling.classList.remove("peer-focus:peer-invalid:text-error", "dark:peer-focus:peer-invalid:text-error-dark")
  }
})