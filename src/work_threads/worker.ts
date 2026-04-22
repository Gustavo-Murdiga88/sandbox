import { isMainThread, Worker } from "node:worker_threads";

  if (isMainThread) {
    const worker = new Worker("./worker-1.ts", {
      workerData: ["Data 1", "Data 2", "Data 3"]
    });

    const worker2 = new Worker("./worker-2.ts", {
      workerData: ["Data 4", "Data 5", "Data 6"]
    });
    
    worker.on("message", (message) => {
      console.log(`Received message from worker: ${message}`);
    });

    worker2.on("message", (message) => {
      console.log(`Received message from worker2: ${message}`);
    });
  }