import "./styles.css";
import {filterData} from "./filter-data.js";
import {loadProjectTasks} from "./load-project-tasks.js";
import {loadPageTitle} from "./load-page-title.js";
import {getProjectList} from "./get-project-list.js";
import {getTaskList} from "./get-task-list.js";
import { refreshData } from "./load-dummy-data.js";
import { format, parseISO } from "date-fns";
import {getCurrentData} from "./get-current-data.js";

let todoData = refreshData();

//initalize parameters with default values
//these parameters will be used to filter tasks
let taskStatusView = "Open";
let taskPeriodView = "all-tasks-class";

//initially loads project tasks with default values
loadPageTitle(taskPeriodView);
loadProjectTasks(filterData(taskStatusView, taskPeriodView));

const statusRadio = document.querySelectorAll("#status-header input");

statusRadio.forEach(radio => {
  if (radio.checked) taskStatusView = radio.value;
  radio.addEventListener('change', (event) => {
    //checks if radio button is checked
    if (event.target.checked) {
      taskStatusView = event.target.value;
    }
    loadPageTitle(taskPeriodView);
    loadProjectTasks(filterData(taskStatusView, taskPeriodView));
  });
});

//creat listener for the sidebar and do similar to above when clicked
const sideBar = document.querySelector("#side-bar");
sideBar.addEventListener('click', (event) => {
  taskPeriodView = event.target.className;
  if (taskPeriodView == "today-class" ||
      taskPeriodView == "tomorrow-class" ||
      taskPeriodView == "next7d-class" ||
      taskPeriodView == "all-tasks-class") {
    //console.log(taskPeriodView);
    loadPageTitle(taskPeriodView);
    loadProjectTasks(filterData(taskStatusView, taskPeriodView));
  }
});

// Add button opens a modal dialog
const newTaskBtn = document.querySelector("#new-task-button");
const newTaskDialog = document.querySelector("#new-task-dialog");

newTaskBtn.addEventListener("click", () => {
  //clear field so that text does not stay in form when next it is opened
  //this is needed to control and prevent duplicate task from being entered
  tskName.value = "";

  //insert data for project list to the dropdown in dialog
  // Get an array of all project names
  const projectList = getProjectList();
  //console.log(todoData);
  const datalist = document.querySelector('#project-list');

  projectList.forEach(project => {
    const option = document.createElement('option');
    option.value = project;
    datalist.appendChild(option);
  });
  newTaskDialog.showModal();
});

// Form cancel button closes the dialog box
const cancelBtn = document.querySelector('#cancel-btn');
cancelBtn.addEventListener("click", () => {
    newTaskDialog.close();
});

//Check input data
const projName = document.querySelector("#project-name");
const tskName = document.querySelector("#task-name");
const stDate = document.querySelector("#start-date");
const duDate = document.querySelector("#due-date");
//const priorityLow = document.querySelector("#task-priority-low");
const priorityHigh = document.querySelector("#task-priority-high");

//used to avoid duplicate task per project
//let uniqueTask = true;

tskName.addEventListener("input", () => {
  //if last of tasks includes this task name the detect duplicate
  //use custom validity method
  //console.log(getCurrentData());
  //console.log(getTaskList(projName.value));
  //console.log(projName.value);
  tskName.setCustomValidity("");
  if (projName.validity.valid === true && tskName.validity.valid === true && getProjectList().includes(projName.value)) {
    //console.log(getTaskList(projName.value));
    //console.log(tskName.value);  
    if (getTaskList(projName.value).includes(tskName.value)) {
      //console.log("Duplicate detected!!!");
      //uniqueTask = false;
      //const duplicateTaskMsg = document.querySelector("#duplicate-task-msg");
      //duplicateTaskMsg.textContent = "Duplicate detected! Please revise task name.";
      tskName.setCustomValidity("Duplicate detected! Please revise task name.");
    }
  }
})

//datetime now
//const dtmNow = new Date().toISOString();
const newTaskForm = document.querySelector('#new-task-form');
const submitBtn = document.querySelector('#save-btn');
submitBtn.addEventListener("click", () => {
//submit form and save data

    //if all is valid then save data to storage
    if (projName.validity.valid === true &&
        tskName.validity.valid === true &&
        stDate.validity.valid === true &&
        duDate.validity.valid === true) {

        //check first if storage is available
        //prepare data to be updated
        let todoDataUpdate = getCurrentData();

        //if project does not already exists
        if (getProjectList().includes(projName.value) === false) {
          //add new project project
          //console.log(todoDataUpdate);
          todoDataUpdate.projects.push({
            "name": projName.value,
            "created": new Date().toISOString(),
            "tasks": [],
          });
        }

        //add new task under identified project
        //looks through the projects array and stops as soon as it finds the first match (e.g., "Personal"). 
        //If it finds a match it is used as a reference to that project where task will be pushed 
        // the other project data stay thesame in the json object
        todoDataUpdate.projects.find(p => p.name === projName.value).tasks.push({
          "name": tskName.value,
          "created": new Date().toISOString(),
          "start": stDate.value,
          "due": duDate.value,
          "priority": priorityHigh.checked,
          "completed": false,
          "completed_date": "",
        });
        //console.log(todoDataUpdate);
        //stringify and save to storage
        localStorage.setItem("tdData", JSON.stringify(todoDataUpdate));
        loadPageTitle(taskPeriodView);
        loadProjectTasks(filterData(taskStatusView, taskPeriodView));
    }

});

//mark tasks as completed
//const taskLabels = document.querySelectorAll(".task-labels");
const taskDialog = document.querySelector("#task-dialog");
/*
taskLabels.forEach(checkL => {
  checkL.addEventListener('click', (event) => {
    //display task data on screen
    const proj = document.querySelector("#task-dialog-proj");
    const task = document.querySelector("#task-dialog-task");
    const dued = document.querySelector("#task-dialog-due");

    proj.textContent  = event.target.dataset.projectName;
    task.textContent  = event.target.dataset.taskName;
    dued.textContent  = "Due " + format(parseISO(event.target.dataset.taskDueDate),"dd-MMM-yyyy HH:mm");

    taskDialog.showModal();
  });
});
*/

//putting event listener one level up so that is stays in place when tasks are removed and reloaded
const pageContent = document.querySelector("#page-content");
pageContent.addEventListener('click', (event) => {

  //display task data on screen
  const proj = document.querySelector("#task-dialog-proj");
  const task = document.querySelector("#task-dialog-task");
  const dued = document.querySelector("#task-dialog-due");

  //target task label themselves inside parent div
  const taskLBL = event.target.closest('.task-labels');

  proj.textContent  = taskLBL.dataset.projectName;
  task.textContent  = taskLBL.dataset.taskName;
  dued.textContent  = "Due " + format(parseISO(taskLBL.dataset.taskDueDate),"dd-MMM-yyyy HH:mm");

  taskDialog.showModal();
});


//mark task as complete when button is clicked
const taskCompleteBtn = document.querySelector("#task-complete-btn");
taskCompleteBtn.addEventListener("click", () => {
    const projVal = document.querySelector("#task-dialog-proj").textContent;
    const taskVal = document.querySelector("#task-dialog-task").textContent;

    let todoDataUpdate = getCurrentData();

    //looks through the projects array and stops as soon as it finds the first match. 
    //If it finds a match- the project variable becomes a reference to that single object
    //Find and get reference to the specific task within that project
    //Note that the source json object todoDataUpdate still contain all data for all other projects and tasks
    const projectRef = todoDataUpdate.projects.find(p => p.name === projVal);
    const taskRef = projectRef.tasks.find(t => t.name === taskVal);
    //update json
    if (!taskRef.completed) {
      taskRef.completed = true;
      taskRef.completed_date = new Date().toISOString();
    }

    //console.log(todoDataUpdate);
    //stringify and save to storage
    localStorage.setItem("tdData", JSON.stringify(todoDataUpdate));
    //refresh webpage with updated data
    loadPageTitle(taskPeriodView);
    loadProjectTasks(filterData(taskStatusView, taskPeriodView));
    taskDialog.close();
    
});

//delete task when button is clicked
const taskDeleteBtn = document.querySelector("#task-delete-btn");
taskDeleteBtn.addEventListener("click", () => {
    const projVal = document.querySelector("#task-dialog-proj").textContent;
    const taskVal = document.querySelector("#task-dialog-task").textContent;

    let todoDataUpdate = getCurrentData();

    //looks through the projects array and stops as soon as it finds the first match. 
    //If it finds a match- the project variable becomes a reference to that single object
    //Find and get reference to the specific task within that project
    //Note that the source json object todoDataUpdate still contain all data for all other projects and tasks
    const projectRef = todoDataUpdate.projects.find(p => p.name === projVal);
    //const taskRef = projectRef.tasks.find(t => t.name === taskVal);
    //update json
    const taskst = projectRef.tasks;
    const indext = taskst.findIndex(t => t.name === taskVal);

    //remove task at this index
    taskst.splice(indext, 1);
    console.log(todoDataUpdate);
    
    //stringify and save to storage
    localStorage.setItem("tdData", JSON.stringify(todoDataUpdate));
    //refresh webpage with updated data
    loadPageTitle(taskPeriodView);
    loadProjectTasks(filterData(taskStatusView, taskPeriodView));
    taskDialog.close();    
});


//close dialog if cancelled
const taskCancelBtn = document.querySelector("#task-cancel-btn");
taskCancelBtn.addEventListener("click", () => {
    taskDialog.close();
});




