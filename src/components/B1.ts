type Callback = (result: number) => void;

function calculate(a: number, b: number, callback: Callback): void {
  const sum = a + b;
  callback(sum);
}

const printResult: Callback = (result) => {
  console.log("Kết quả phép tính là:", result);
};

calculate(5, 5, printResult);
