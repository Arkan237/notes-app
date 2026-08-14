// Snack Bar component class
export class SnackBar {
    // Set a shared timer property
    static #timer = null;

    constructor(msg) {
        // Check if the timer is still running from another instances
        if (SnackBar.#timer) {
            // Clear the timer
            clearTimeout(SnackBar.#timer)

            // Hide and remove the existing snack bar
            this.#toggleSnackBar(true)
        }
        
        // Snack bar message property
        this.msg = msg

        // Display the snack bar
        this.#toggleSnackBar(false)

        // Hide after 3 seconds
        SnackBar.#timer = setTimeout(() => {
            this.#toggleSnackBar(true)
            SnackBar.#timer = null
        }, 3000)
    }

    // Method to create a new SnackBar element
    #createSnackBar() {
        // Create the element and the text node
        const snackBar = document.createElement("div")
        const message = document.createTextNode(this.msg)
        
        // Append the text node into the snack bar element
        snackBar.appendChild(message)

        // Set the class for the snack bar element
        snackBar.className = "snack-bar"

        // Append the snack bar element to body
        document.body.appendChild(snackBar)

        // Return the snack bar element
        return snackBar
    }

    // Method to toggle the snack bar
    #toggleSnackBar(hidden) {
        // Check if not hidden
        if (!hidden) {
            // Create new snack bar element
            const snackBar = this.#createSnackBar()

            // Run the animation immediately before next render
            requestAnimationFrame(() => snackBar.classList.add("scale-y-100"))
        }
        else {
            // Get the current snack bar element
            const currSnackBar = document.getElementsByClassName("snack-bar")[0]

            // Hide the snack bar 
            currSnackBar.classList.remove("scale-y-100")

            // Remove the snack bar element
            currSnackBar.addEventListener("transitionend", () => currSnackBar.remove(), {once: true})
        }
    }
}