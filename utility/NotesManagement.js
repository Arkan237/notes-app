import { Card } from "./Card"
import { createEmptyStatusElement } from "./emptyState"

export class Note {
    // Note id for deletion
    static deletedNote = {id: 0}

    // Currently opened note
    static currentNote = JSON.parse(localStorage.getItem(sessionStorage.getItem("target")))

    constructor(title) {
        // Add new notes on instance initialization
        this.#addNewNotes(title)
    }

    // Function to get current date and time
    static #getCurrentDateTime() {
        // Get current time and formatted date as DD/MM/YYYY
        const time = Temporal.Now.plainTimeISO().toString({ smallestUnit: "minute" })
        const date = new Intl.DateTimeFormat("en-GB", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        }).format(Temporal.Now.plainDateISO())

        // Return the date and time
        return `${time} - ${date}`
    }

    // Function to add new notes
    #addNewNotes(title) {
        // Create and add new card
        const card = new Card({id: Date.now(), title, time: Note.#getCurrentDateTime()})

        // Save the note data in the local storage
        Note.setNote(card.id, {title: card.title, createTime: card.time, editTime: card.time, content: "", locked: false})
    }

    // Function to set note attributes
    static setNote(id, {title, createTime, editTime, content, locked} = {}) {
        const updated = {
            title: title ?? Note.currentNote.title,
            createTime: createTime ?? Note.currentNote.createTime,
            editTime: editTime ?? Note.currentNote.editTime,
            content: content ?? Note.currentNote.content,
            locked: typeof locked === 'boolean' ? locked : Note.currentNote.locked,
        }

        // Update in-memory state and persist
        Note.currentNote = updated
        localStorage.setItem(id, JSON.stringify(updated))
    }

    // Function to save note
    static saveNote(title, content) {
        // Get current note id
        const currNoteId = sessionStorage.getItem("target")

        // Save the changes to local storage
        Note.setNote(currNoteId, {title, editTime: Note.#getCurrentDateTime(), content})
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