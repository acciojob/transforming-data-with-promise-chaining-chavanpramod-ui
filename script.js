//your JS code here. If required.
const inputEl = document.getElementById("ip");
const buttonEl = document.getElementById("btn");
const outputEl = document.getElementById("output");

function delayTransform(value, delayMs, transformFn) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const nextValue = transformFn ? transformFn(value) : value;
      resolve(nextValue);
    }, delayMs);
  });
}

function renderResult(text) {
  outputEl.textContent = text;
}

buttonEl.addEventListener("click", () => {
  const startValue = Number(inputEl.value);
  outputEl.textContent = "";

  delayTransform(startValue, 2000)
    .then((num) => {
      renderResult(`Result: ${num}`);
      return delayTransform(num, 1000, (n) => n * 2);
    })
    .then((num) => {
      renderResult(`Result: ${num}`);
      return delayTransform(num, 1000, (n) => n - 3);
    })
    .then((num) => {
      renderResult(`Result: ${num}`);
      return delayTransform(num, 1000, (n) => n / 2);
    })
    .then((num) => {
      renderResult(`Result: ${num}`);
      return delayTransform(num, 1000, (n) => n + 10);
    })
    .then((num) => {
      renderResult(`Final Result: ${num}`);
    });
});