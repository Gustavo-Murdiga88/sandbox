import { parentPort, threadId, workerData } from "node:worker_threads";

const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");

const data = await response.json();
console.log(data, "response from API in worker");

workerData?.forEach((data: string) => {
  console.log(`Worker ${threadId} received data: ${data}`);
})
parentPort?.postMessage(`Hello from worker ${threadId}`);