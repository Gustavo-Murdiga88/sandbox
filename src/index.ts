import data from "./test.json" with { type: "json" };
const data_2 =  await import("./test.json",{ with: {type: "json"}});


console.log(data.name)
console.log(data_2.default.name)