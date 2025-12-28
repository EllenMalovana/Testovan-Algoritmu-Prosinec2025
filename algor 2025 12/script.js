function sumPositive(numbers) {
  if (!Array.isArray(numbers)) return 0;

  let sum = 0;
  for (let n of numbers) {
    if (typeof n === "number" && n > 0) {
      sum += n;
    }
  }
  return sum;
}

// ---------- TESTY ----------
const tests = [
  { input: [], expected: 0 },
  { input: [-5, -2, -10], expected: 0 },
  { input: [1, -3, 4, 0, 7], expected: 12 },
  { input: [1000000, 2000000], expected: 3000000 },
  { input: Array(100).fill(1), expected: 100 }
];

console.log("=== Testy: součet kladných ===");

tests.forEach((test, index) => {
  const result = sumPositive(test.input);
  const ok = result === test.expected ? "OK" : "FAIL";

  console.log(
    `Test ${index + 1}`,
    "Vstup:", test.input,
    "Očekáváno:", test.expected,
    "Výsledek:", result,
    ok
  );
});
// Varianta 1 – klasický seznam
function removeDuplicatesList(arr) {
  const result = [];
  for (let item of arr) {
    if (!result.includes(item)) {
      result.push(item);
    }
  }
  return result;
}

// Varianta 2 – Set
function removeDuplicatesSet(arr) {
  return [...new Set(arr)];
}
function generateData(size) {
  const data = [];
  for (let i = 0; i < size; i++) {
    data.push("item" + (i % 100));
  }
  return data;
}

const smallData = generateData(1000);
const largeData = generateData(50000);

console.log("=== Měření času ===");

// Malý vstup
console.time("List 1k");
removeDuplicatesList(smallData);
console.timeEnd("List 1k");

console.time("Set 1k");
removeDuplicatesSet(smallData);
console.timeEnd("Set 1k");

// Velký vstup
console.time("List 50k");
removeDuplicatesList(largeData);
console.timeEnd("List 50k");

console.time("Set 50k");
removeDuplicatesSet(largeData);
console.timeEnd("Set 50k");
