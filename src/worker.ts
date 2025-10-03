import { fork } from "child_process"
async function main() {
   const worker = fork("./src/sub-worker.ts")

  worker.on("message", (message) => {
    console.log(message, "child")
  })

  return "Hello World"
}

await main()

