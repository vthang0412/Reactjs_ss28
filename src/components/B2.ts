type Callback = () => void;

function delayedCallback(callback: Callback, delay: number): void {
    setTimeout(() => {
        callback();
    }, delay)
}

const text: Callback = () => {
    console.log("Hello");

}
delayedCallback(text, 2000)