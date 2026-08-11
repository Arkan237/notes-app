import { Card } from "./Card"
import { createEmptyStatusElement } from "./emptyState"

export class Note {
    // Note id for deletion
    static deletedNote = {id: 0}

    constructor(title) {
        // Add new notes on instance inisialization
        this.#addNewNotes(title)
    }

    // Function to add new notes
    #addNewNotes(title) {
        // Get current time and formatted date as DD/MM/YYYY
        const time = Temporal.Now.plainTimeISO().toString({ smallestUnit: "minute" })
        const date = new Intl.DateTimeFormat("en-GB", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        }).format(Temporal.Now.plainDateISO())

        // Create and add new card
        const card = new Card({id: Date.now(), title, time: `${time} - ${date}`})

        // Save the note data in the local storage
        localStorage.setItem(card.id, JSON.stringify({title: card.title, time: card.time, content: ""}))
    }

    // Function to save note
    static saveNote(title, content) {
        // Get current note id from the session storage
        const currNoteId = sessionStorage.getItem("target")
        
        // Get note creation time
        const timeCreated = JSON.parse(localStorage.getItem(currNoteId)).time

        // Save it to local storage
        localStorage.setItem(currNoteId, JSON.stringify({id: currNoteId, title, time: timeCreated, content}))
    }

    // Function to delete note
    static deleteNote() {
        // Remove the card
        document.getElementById(Note.deletedNote.id).remove()

        // Delete the data from the local storage
        localStorage.removeItem(Note.deletedNote.id)

        // Delete the data from the session storage if deleted note id === target note id in session storage
        if (sessionStorage.getItem("target") === Note.deletedNote.id) sessionStorage.removeItem("target")

        // Replace card container element and delete the data from session storage if local storage is empty
        if (!localStorage.length) {
            Card.cardsContainer.replaceWith(createEmptyStatusElement())
            sessionStorage.removeItem("target")
        }
    }
}