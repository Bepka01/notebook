const list = document.querySelector(".container");
const btnAdd = document.querySelector(".btn__add-note");
const ul = document.querySelector(".ul");
const input = document.querySelector(".input");
const inputText = input.value;

const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

renderList();

function addtask() {
  let input = document.querySelector(".input");
  let inputText = input.value;
  console.log("сохраненный текст:", inputText);
  if (!checkInput(inputText)) {
    return;
  }

  let li = document.createElement("li");
  li.className = "note";

  let textNode = document.createTextNode(inputText);
  const groupForBtn = createGroupForBtn();
  groupForBtn.appendChild(createDoneBtn());
  groupForBtn.appendChild(createDeleteBtn());
  li.appendChild(textNode);
  li.appendChild(groupForBtn);
  const task = { text: inputText, completed: false };
  tasks.push(task);
  li.dataset.index = tasks.length - 1;
  ul.prepend(li);

  localStorage.setItem("tasks", JSON.stringify(tasks));
  console.log(tasks);
  input.value = "";
}

btnAdd.addEventListener("click", addtask);

function createGroupForBtn() {
  const groupForBtn = document.createElement("div");
  groupForBtn.className = "btn__area-note";
  console.log(groupForBtn);
  return groupForBtn;
}

function createDeleteBtn() {
  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete__btn";
  deleteBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="16" viewBox="0 0 12 16"><path fill-rule="evenodd" d="M11 2H9c0-.55-.45-1-1-1H5c-.55 0-1 .45-1 1H2c-.55 0-1 .45-1 1v1c0 .55.45 1 1 1v9c0 .55.45 1 1 1h7c.55 0 1-.45 1-1V5c.55 0 1-.45 1-1V3c0-.55-.45-1-1-1zm-1 12H3V5h1v8h1V5h1v8h1V5h1v8h1V5h1v9zm1-10H2V3h9v1z"/></svg>`;
  console.log(deleteBtn);
  return deleteBtn;
}

function createDoneBtn() {
  const DoneBtn = document.createElement("button");
  DoneBtn.className = "ready__btn";
  DoneBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-check2" viewBox="0 0 16 16">
  <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0"/>
</svg>`;
  return DoneBtn;
}

function checkInput(inputText) {
  if (inputText === "") {
    alert("Напишите заметку");
    return false;
  } else {
    return true;
  }
}

ul.addEventListener("click", removeLi);

function removeLi(e) {
  const deleteBtn = e.target.closest(".delete__btn");

  if (deleteBtn) {
    const li = deleteBtn.closest("li");
    if (li) {
      const index = li.dataset.index;
      tasks.splice(index, 1);
      localStorage.setItem("tasks", JSON.stringify(tasks));
      li.remove();
    }
  }
}

ul.addEventListener("click", readyBtn);

function readyBtn(e) {
  const readyBtn = e.target.closest(".ready__btn");

  if (readyBtn) {
    const li = readyBtn.closest("li");

    const index = li.dataset.index;
    const task = tasks[index];
    task.completed = !task.completed;

    localStorage.setItem("tasks", JSON.stringify(tasks));

    if (li) {
      li.classList.toggle("li__done");
    }
  }
}

function renderList() {
  ul.innerHTML = "";
  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];

    console.log(task.text);

    let li = document.createElement("li");
    li.className = "note";
    li.dataset.index = i;

    if (task.completed === true) {
      li.classList.toggle("li__done");
    }

    let textNode = document.createTextNode(task.text);
    const groupForBtn = createGroupForBtn();
    groupForBtn.appendChild(createDoneBtn());
    groupForBtn.appendChild(createDeleteBtn());
    li.appendChild(textNode);
    li.appendChild(groupForBtn);
    ul.prepend(li);
  }
}
