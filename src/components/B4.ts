type Callback = (num: number) => void;

function displayNumbers(callback: Callback, delay: number): void {
  let current: number = 1;

  setInterval(() => {
    callback(current);
    current++;
  }, delay);
}

const printNumber: Callback = (num: number) => {
  console.log(`Số thứ tự: ${num}`);
};

displayNumbers(printNumber, 1000);
