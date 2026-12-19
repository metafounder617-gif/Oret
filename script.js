const noteForm = document.querySelector("#noteForm");
const noteInput = document.querySelector("#noteInput");
const noteList = document.querySelector("#noteList");
const themeButton = document.querySelector("#themeButton");
const themeIcon = document.querySelector("#themeIcon");

let savedNotes = JSON.parse(localStorage.getItem("todoNotes") || "null");

let notes = savedNotes && savedNotes.length > 0 ? savedNotes : [
  { id: 1, text: "NOTE #1", done: false },
  { id: 2, text: "NOTE #2", done: false },
  { id: 3, text: "NOTE #3", done: false }
];

let searchText = "";

function saveNotes() {
  localStorage.setItem("todoNotes", JSON.stringify(notes));
}

function showNotes() {
  noteList.innerHTML = "";

  const filteredNotes = notes.filter((note) =>
    note.text.toLowerCase().includes(searchText.toLowerCase())
  );

  filteredNotes.forEach((note) => {
    const item = document.createElement("li");
    item.className = note.done ? "note done" : "note";

    const checkButton = document.createElement("button");
    checkButton.className = "checkButton";
    checkButton.type = "button";
    checkButton.textContent = note.done ? "✓" : "";
    checkButton.addEventListener("click", () => {
      note.done = !note.done;
      saveNotes();
      showNotes();
    });

    const text = document.createElement("span");
    text.className = "noteText";
    text.textContent = note.text;

    const actions = document.createElement("div");
    actions.className = "noteActions";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "✎";
    editButton.disabled = true;
    editButton.setAttribute("aria-label", "Edit note");

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "×";
    deleteButton.disabled = true;
    deleteButton.setAttribute("aria-label", "Delete note");

    actions.append(editButton, deleteButton);
    item.append(checkButton, text, actions);
    noteList.append(item);
  });
}

noteForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = noteInput.value.trim();
  if (!text) return;

  notes.push({ id: Date.now(), text: text, done: false });
  noteInput.value = "";
  searchText = "";
  saveNotes();
  showNotes();
});

noteInput.addEventListener("input", () => {
  searchText = noteInput.value;
  showNotes();
});

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeIcon.src = document.body.classList.contains("light") ? "./moon.svg" : "./sun.svg";
  localStorage.setItem("lightTheme", document.body.classList.contains("light"));
});

if (localStorage.getItem("lightTheme") === "true") {
  document.body.classList.add("light");
  themeIcon.src = "./moon.svg";
}

showNotes();
