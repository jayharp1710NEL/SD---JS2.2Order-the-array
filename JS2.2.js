let stuff = ['c', 565, 3933.77, "hello", true, false, "Good morning", 88, -98, 777.77, 90, 665.33, "F"];

let strings = [];
let numbers = [];
let booleans = [];

for (let i = 0; i < stuff.length; i++) {
    let item = stuff[i];
    let type = typeof item;

    if (type === "string") {
        strings.push(item);
    } else if (type === "number") {
        numbers.push(item);
    } else if (type === "boolean") {
        booleans.push(item);
    }
}

console.log("Strings:", strings);
console.log("Numbers:", numbers);
console.log("Booleans:", booleans);