// Function to create an empty status element
export function createEmptyStatusElement() {
  const statusElement = document.createElement("div")
  statusElement.textContent = "Notes is empty"
  statusElement.className = "w-full text-center text-gray-500"
  return statusElement
}
