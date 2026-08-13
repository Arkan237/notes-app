export function debounce(action, delay) {
    let timer;
    return (...args) => {
        clearTimeout(timer)
        timer = setTimeout(() => action.apply(this,args), delay)
    }
}