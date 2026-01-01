let h1 = document.querySelector("h1");
let ul = document.querySelector("ul");
let input = document.querySelector("input");

// window.addEventListener("keydown", (event) => {
//   console.log(event.key);
// });

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    let li = document.createElement("li");
    li.innerText = input.value;
    ul.append(li);
    input.value = "";
  }
});
