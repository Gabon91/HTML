/*DOM ELEMENTS*/
const builderForm = document.getElementById("builderForm");
const previewArea = document.getElementById("previewArea");
const elementCounter = document.getElementById("elementCounter");
const clearScreenBtn = document.getElementById("clearScreenBtn");
const elementType = document.getElementById("elementType");
const contentInput = document.getElementById("content");
const imageUrlInput = document.getElementById("imageUrl");
const imageUrlGroup = document.getElementById("imageUrlGroup");
const textColor = document.getElementById("textColor");
const backgroundColor = document.getElementById("backgroundColor");
const fontSize = document.getElementById("fontSize");
const width = document.getElementById("width");
const alignment = document.getElementById("alignment");
const elements = []; // Array to hold the elements added by the user
const STORAGE_KEY = "screen-builder-elements";

/*EVENTS*/
builderForm.addEventListener("submit", addElement);
clearScreenBtn.addEventListener("click", clearScreen);
elementType.addEventListener("change", toggleImageInput);

/*INITIALIZE*/
toggleImageInput();
updateCounter();
loadFromStorage();
render();

/*SHOW/HIDE IMAGE URL*/
function toggleImageInput() {
    if (elementType.value === "image") {
        imageUrlGroup.classList.remove("hidden");
    } else {
        imageUrlGroup.classList.add("hidden");
    }
}

/*ADD ELEMENT*/
function addElement(event) {
    event.preventDefault();
    if (!validateForm()) {
        return;
    }

    const newElement = {
        id: crypto.randomUUID(),
        type: elementType.value,
        content: contentInput.value.trim(),
        imageUrl: imageUrlInput.value.trim(),
        color: textColor.value,
        background: backgroundColor.value,
        fontSize: fontSize.value,
        width: width.value,
        align: alignment.value
    };

    // Update Existing Element
    if (editingId !== null) {
        const element = elements.find(
            item => item.id === editingId
        );

        if (element) {
            element.type = elementType.value;
            element.content = contentInput.value.trim();
            element.imageUrl = imageUrlInput.value.trim();
            element.color = textColor.value;
            element.background = backgroundColor.value;
            element.fontSize = fontSize.value;
            element.width = width.value;
            element.align = alignment.value;

        }
        editingId = null;
        builderForm.querySelector("button[type='submit']").textContent = "Add Element";
    }

    // Add New Element
    else {
        elements.push(newElement);
    }
    saveToStorage();
    render();
    builderForm.reset();
    textColor.value = "#000000";
    backgroundColor.value = "#ffffff";
    toggleImageInput();
}

/* VALIDATION */
function validateForm() {
    if (elementType.value === "image") {
        if (imageUrlInput.value.trim() === "") {
            alert("Please enter an image URL.");
            return false;
        }
        return true;
    }

    if (contentInput.value.trim() === "") {
        alert("Please enter content.");
        return false;
    }
    return true;
}

/*RENDER ELEMENTS*/
function render() {
    previewArea.innerHTML = "";
    if (elements.length === 0) {
        previewArea.innerHTML = `
            <p class="empty-message">
                No elements added yet.
            </p>
        `;
        updateCounter();
        return;
    }

    elements.forEach(element => {
        const wrapper = document.createElement("div");
        wrapper.className = "preview-item";
        wrapper.dataset.id = element.id;
        wrapper.appendChild(createHTMLElement(element));
        wrapper.innerHTML += `
            <div class="element-actions">
                <button
                    class="action-btn edit-btn"
                    onclick="editElement('${element.id}')">
                    ✏
                </button>

                <button
                    class="action-btn delete-btn"
                    onclick="deleteElement('${element.id}')">
                    🗑
                </button>
            </div>
        `;
        previewArea.appendChild(wrapper);
    });
    updateCounter();
}

/*Create HTML Elements*/
function createHTMLElement(element) {
    let htmlElement;
    switch (element.type) {
        case "heading":
            htmlElement = document.createElement("h1");
            htmlElement.textContent = element.content;
            break;

        case "paragraph":
            htmlElement = document.createElement("p");
            htmlElement.textContent = element.content;
            break;

        case "button":
            htmlElement = document.createElement("button");
            htmlElement.textContent = element.content;
            htmlElement.classList.add("btn","primary");
            break;

        case "textbox":
            htmlElement = document.createElement("input");
            htmlElement.type = "text";
            htmlElement.placeholder = element.content;
            break;

        case "image":
            htmlElement = document.createElement("img");
            htmlElement.src = element.imageUrl;
            htmlElement.alt = "Image";
            break;
    }

    htmlElement.style.color = element.color;
    htmlElement.style.backgroundColor = element.background;
    htmlElement.style.fontSize = element.fontSize;
    htmlElement.style.width = element.width;
    htmlElement.style.textAlign = element.align;
    return htmlElement;
}

/*UPDATE COUNTER*/
function updateCounter() {
    const count = elements.length;
    elementCounter.textContent =
        `${count} Element${count === 1 ? "" : "s"}`;
}

/*CLEAR SCREEN*/
function clearScreen() {
    if (!confirm("Clear all elements?")) {
        return;
    }
    elements.length = 0;
    render();
}

/*DELETE ELEMENT*/
function deleteElement(id) {
    const index = elements.findIndex(
        element => element.id === id
    );
    if (index === -1) {
        return;
    }
    elements.splice(index, 1);
    saveToStorage();
    render();
}

/*EDIT ELEMENT*/
let editingId = null;
function editElement(id) {
    const element = elements.find(
        item => item.id === id
    );
    if (!element) {
        return;
    }
    editingId = id;
    elementType.value = element.type;
    contentInput.value = element.content;
    imageUrlInput.value = element.imageUrl;
    textColor.value = element.color;
    backgroundColor.value = element.background;
    fontSize.value = element.fontSize;
    width.value = element.width;
    alignment.value = element.align;
    toggleImageInput();
    builderForm.querySelector("button[type='submit']").textContent =
        "Update Element";
}

/*Save local storage*/
function saveToStorage() {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(elements)
    );

}
/*load from local storage*/
function loadFromStorage() {

    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
        return;
    }

    elements.push(...JSON.parse(saved));

}