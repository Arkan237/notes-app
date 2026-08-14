// Function to get cursor position
export function getCursorPosition(element) {
    const selection = window.getSelection()
    if (selection.rangeCount > 0) {
        const range = selection.getRangeAt(0);

        const beforeCursor = range.cloneRange();
        beforeCursor.selectNodeContents(element);
        beforeCursor.setEnd(range.startContainer, range.startOffset);

        const cursorPosition = beforeCursor.toString().length;

        return cursorPosition;
    }
}

// Function to set cursor position
export function setCursorPosition(element, position) {
  const selection = window.getSelection();
  const range = document.createRange();

  let remaining = position;

  function walk(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (remaining <= node.nodeValue.length) {
        range.setStart(node, remaining);
        range.collapse(true);
        return true;
      }

      remaining -= node.nodeValue.length;
    }

    for (const child of node.childNodes) {
      if (walk(child)) return true;
    }

    return false;
  }

  walk(element);

  selection.removeAllRanges();
  selection.addRange(range);
}

export function detectCursorChanged(editor, action) {
  function handleSelectionChange() {
    const position = getCursorPosition(editor)
    if (position !== null) action(position)
  }
  document.addEventListener('selectionchange', handleSelectionChange);
  editor.addEventListener('input',() => document.removeEventListener('selectionchange', handleSelectionChange))
}