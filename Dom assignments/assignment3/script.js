
const userForm = document.getElementById("user-form");
const displayName = document.getElementById("display-name");


userForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username-input").value;

  displayName.textContent = username;
});

const deleteButtons = document.querySelectorAll(".delete-btn");

deleteButtons.forEach(function (button) {
  button.addEventListener("click", function (e) {
    e.target.parentElement.remove();
  });
});

const containerBox = document.getElementById("container-box");
console.log(containerBox.children.length);

const colorParentBtn = document.getElementById("color-parent-btn");

colorParentBtn.addEventListener("click", function (e) {
  e.target.parentElement.style.backgroundColor = "lightblue";
});