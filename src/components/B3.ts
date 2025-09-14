type Callback = (index: number) => void;

function processArray(arr: number[], callback: Callback, delay: number): void {
  arr.forEach((index) => {
    setTimeout(() => {
      callback(index);
    }, delay * (index + 1));
  });
}

const printArray: Callback = (index) => {
  console.log(`Phần tử thứ: ${index}`);
};

processArray([1, 2, 3, 4, 5], printArray, 1000);
