let textbox = document.getElementById("text")
let add = document.getElementById("add")
let result = document.getElementById("result")

window.onload = function () {
    let items = JSON.parse(localStorage.getItem("myList")) || [];
    items.forEach(addToUI);
};

function addItem() {
    let value = textbox.value;
    if (value === "") return;
    let items = JSON.parse(localStorage.getItem("myList")) || [];
    items.push(value);
    localStorage.setItem("myList", JSON.stringify(items));
    addToUI(value);
    textbox.value = "";
}

function addToUI(value) {
    let li = document.createElement("li");
    li.innerText = value;
    result.appendChild(li);
    result.style.display = "block"

}

function clearItem() {
    localStorage.removeItem("myList");
    MyList = [];
    location.reload(true);

}