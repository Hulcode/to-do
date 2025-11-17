class taskLocalStorage {
  constructor() {}

  addArrOfTasks(arrayOfTasks) {
    window.localStorage.setItem("tasks", JSON.stringify(arrayOfTasks));
  }

  getTasks() {
    return JSON.parse(window.localStorage.getItem("tasks")) || [];
  }
}

class Ui {
  constructor() {
    this.input = document.querySelector(".input");
    this.submit = document.querySelector(".add");
    this.taskDiv = document.querySelector(".tasks");
    this.deleteAll = document.querySelector(".delete-all");
  }

  addElementsToPageForm(arrayOfTasks) {
    this.taskDiv.innerHTML = "";
    arrayOfTasks.forEach((task) => {
      let div = document.createElement("div");
      div.className = "task";
      if (task.completed) {
        div.className = "task done";
      }
      div.setAttribute("data-id", task.id);
      div.append(task.title);
      let span = document.createElement("span");
      span.className = "del";
      span.append("Delete");
      div.appendChild(span);
      this.taskDiv.appendChild(div);
    });
  }
}

class ToDoList {
  constructor() {
    this.ui = new Ui();
    this.taskLS = new taskLocalStorage();

    this.arrayOfTasks = this.taskLS.getTasks(); // load tasks from localStorage
    this.ui.addElementsToPageForm(this.arrayOfTasks); // render them

    this.eventsSetter(); // attach events
  }

  eventsSetter() {
    this.ui.submit.onclick = () => this.addTask();
    this.ui.taskDiv.addEventListener("click", (e) => {
      this.removeTask(e);
      this.makeItDone(e);
    });
    this.ui.deleteAll.onclick = () => this.deleteAll();
  }

  deleteAll() {
    this.ui.taskDiv.innerHTML = "";
    window.localStorage.removeItem("tasks");
  }
  makeItDone(e) {
    if (e.target.classList.contains("task")) {
      this.toggleStatus(e.target.getAttribute("data-id"));
      e.target.classList.toggle("done");
    }
  }
  toggleStatus(keyName) {
    for (let i = 0; i < this.arrayOfTasks.length; i++) {
      if (this.arrayOfTasks[i].id == keyName) {
        this.arrayOfTasks[i].completed = this.arrayOfTasks[i].completed
          ? false
          : true;
      }
   
    }
       this.taskLS.addArrOfTasks(this.arrayOfTasks);
  }
  removeTask(e) {
    if (e.target.classList.contains("del")) {
      this.removeFromLoc(e.target.parentElement.getAttribute("data-id"));
      e.target.parentElement.remove();
    }
  }
  removeFromLoc(keyName) {
    this.arrayOfTasks = this.arrayOfTasks.filter((task) => task.id != keyName);
    this.taskLS.addArrOfTasks(this.arrayOfTasks);
  }
  addTask() {
    if (this.ui.input.value !== "") {
      this.addTaskToArray(this.ui.input.value);
      this.ui.input.value = "";
    }
  }

  addTaskToArray(taskTxt) {
    const task = {
      id: Date.now(),
      title: taskTxt,
      completed: false,
    };
    this.arrayOfTasks.push(task);

    this.ui.addElementsToPageForm(this.arrayOfTasks);
    this.taskLS.addArrOfTasks(this.arrayOfTasks);
  }
}

window.onload = function () {
  new ToDoList();
};
