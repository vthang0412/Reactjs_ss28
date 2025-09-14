type Callback = () => void;

function task1(callback: Callback): void {
  setTimeout(() => {
    console.log("Task 1 đã được thực thi");
    callback();
  }, 1000);
}

function task2(callback: Callback): void {
  setTimeout(() => {
    console.log("Task 2 đã được thực thi");
    callback();
  }, 1500);
}

function task3(): void {
  setTimeout(() => {
    console.log("Task 3 đã được thực thi! Hoàn thành");
  }, 2000);
}

task1(() => task2(() => task3()));
