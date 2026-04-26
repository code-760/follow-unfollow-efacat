var btn = document.querySelector(".button");
var p2 = document.querySelector("#kon");
var count = 0;
console.log(count);


btn.addEventListener("click", () => {
  if (count === 0) {
    p2.innerHTML = "Frind";
    btn.innerHTML = "following";
    p2.style.color="green"
    count = 1;
  } else {
    p2.innerHTML = "Unknown";
    btn.innerHTML = "follow";
    p2.style.color="red"
    count = 0;
  }
});
