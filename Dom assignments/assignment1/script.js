let heading = document.getElementById("main-heading");
console.log(heading.textContent);

let para = document.getElementById("sub-text");
console.log(para.textContent);

let colorList = document.querySelectorAll("#color-list");
console.log(colorList.length);

let msg = document.getElementById("message");
msg.textContent = "Hello from Javascript";

let info = document.getElementById("info");
info.textContent = "This information has been updated.";

let colorBox = document.getElementById("color-box");
colorBox.style.color = "blue";

let highlight = document.getElementById("highlight");
highlight.style.backgroundColor = "yellow";

let textSize = document.getElementById("text-size");
textSize.style.fontSize = "24px";
textSize.style.color = "red";
