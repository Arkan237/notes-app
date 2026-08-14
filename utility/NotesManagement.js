import { Card } from "./Card"
import { createEmptyStatusElement } from "./emptyState"

export class Note {
    // Note id for deletion
    static deletedNote = {id: 0}

    // Currently opened note
    static currentNote = JSON.parse(localStorage.getItem(sessionStorage.getItem("target")))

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

    // Function to set note attributes
    static setNote({title, content, editTime, locked} = {}) {
        const updated = {
            id: Note.currentNote.id,
            title: title ?? Note.currentNote.title,
            time: editTime ?? Note.currentNote.time,
            content: content ?? Note.currentNote.content,
            locked: typeof locked === 'boolean' ? locked : Note.currentNote.locked,
        }

        // Update in-memory state and persist
        Note.currentNote = updated
        localStorage.setItem(updated.id, JSON.stringify(updated))
    }

    // Function to save note
    static saveNote(title, content) {
        // Get note creation time
        const timeCreated = Note.currentNote.time

        // Save it to local storage
        localStorage.setItem(Note.currentNote.id, JSON.stringify({id: Note.currentNote.id, title, time: timeCreated, content}))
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