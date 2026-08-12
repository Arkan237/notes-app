import { addButtonStateLayer, handleRipple } from "./effectHandler"

// Card component class
export class Card {
  static cardsContainer = document.querySelector("main > div")
  
  constructor({ id, title, time }) {
    this.id = id
    this.title = title
    this.time = time
    this.appendCard({id, title, time})
  }
  // Method to create a new card element
  createCardElement({ id, title, time }) {
    if (!localStorage.length) document.getElementsByTagName("main")[0].firstElementChild.replaceWith(Card.cardsContainer)
  
    const card = document.createElement('div')
    card.id = id
    card.className = 'card ripple'
  
    const content = document.createElement('span')
    const heading = document.createElement('h3')
    heading.textContent = title
    const paragraph = document.createElement('p')
    paragraph.textContent = time
    content.appendChild(heading)
    content.appendChild(paragraph)
  
    const button = document.createElement('button')
    button.className = 'overflow-hidden relative text-primary dark:text-primary-dark'
    const icon = document.createElement('span')
    icon.className = 'material-symbols-outlined'
    icon.style.fontSize = '2rem'
    icon.textContent = 'delete'
    icon.setAttribute("title","Delete note")
    button.appendChild(icon)
  
    button.addEventListener('click', e => {
      e.stopPropagation()
      const cardId = e.currentTarget.closest('.card')?.id
      if (cardId) window.dispatchEvent(new CustomEvent('note:delete-request', { detail: { id: cardId } }))
    })
    button.classList.add('ripple')
    addButtonStateLayer(button)
    button.addEventListener('pointerdown', handleRipple)
  
    card.appendChild(content)
    card.appendChild(button)
    card.addEventListener("pointerdown", handleRipple)
    card.addEventListener("click", e => {
      if (e.target !== [...card.children][1].firstElementChild) {
        sessionStorage.setItem("target",id)
        location.assign(`${location.href}editor/index.html`)
      }
    })
    addButtonStateLayer(card)
    return card
  }
  // Method to append the card
  appendCard(cardData) {Card.cardsContainer.appendChild(this.createCardElement(cardData))}
}