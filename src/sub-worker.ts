process?.on("message", (message) => { 
  console.log("testeando", message)
})

await new Promise ((resolve) => {
  setTimeout(() => {
    resolve("Finish")
  }, 3000)
})

process.send!({
  name: "Gustavo"
})