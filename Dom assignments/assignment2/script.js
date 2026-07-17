const themeBtn = document.getElementById("theme-btn");
const body = document.body;

themeBtn.addEventListener("click", function () {
  body.classList.toggle("dark-mode");
});

const hoverBox = document.getElementById("hover-box");

hoverBox.addEventListener("mouseenter", function () {
  hoverBox.classList.add("highlight");
});

hoverBox.addEventListener("mouseleave", function () {
  hoverBox.classList.remove("highlight");
});

const swapBtn = document.getElementById("swap-btn");
const profilePic = document.getElementById("profile-pic");

swapBtn.addEventListener("click", function () {
  profilePic.setAttribute(
    "src",
    "https://th.bing.com/th/id/OIP.-edFDcSqlon5xMykpg5qMgHaEK?w=278&h=180&c=7&r=0&o=7&pid=1.7&rm=3"
  );
  profilePic.setAttribute("alt", "New Profile Image");
});

const disableBtn = document.getElementById("disable-btn");

disableBtn.addEventListener("click", function () {
  disableBtn.disabled = true;
});

const itemList = document.getElementById("item-list");
const addItemBtn = document.getElementById("add-item-btn");

addItemBtn.addEventListener("click", function () {
  const newItem = document.createElement("li");
  newItem.textContent = "New dynamically added item";
  itemList.appendChild(newItem);
});