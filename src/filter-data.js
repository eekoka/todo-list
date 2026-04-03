//filter project dataset
import {getCurrentData} from "./get-current-data.js";

//functions to filter data based on parameters
function filterData(completedVar, periodVar) {

    let todoData = getCurrentData();

    //function that filters the data
    function filterTodoData(todoData, taskFilterFxn) { 
      return { 
        projects: todoData.projects 
        .map(project => { 
          const filteredTasks = project.tasks.filter(taskFilterFxn); 

          return { 
            ...project, 
            tasks: filteredTasks 
          }; 
        }) 
        .filter(project => project.tasks.length > 0) 
      }; 
    } 

    //increase font-size for active div
    if (periodVar === "today-class" ||
        periodVar === "tomorrow-class" ||
        periodVar === "next7d-class" ||
        periodVar === "all-tasks-class") {
          //style active tab
          const allTabs = document.querySelectorAll(".active-div");
          //remove active from all div
          allTabs.forEach(t => t.classList.remove("active-div"));

          const idFromClass = periodVar.replace("-class", "");
          const activeDiv = document.querySelector("#" + idFromClass);
          activeDiv.classList.add("active-div");
    }

    // Add a method to the object to calculate the number days to due date
    function addRelDayMethod (task) {
      task.relativeDueDay = function () { 
        const dueDate = new Date(this.due); 
        const todaysDate = new Date(); 
        dueDate.setHours(0, 0, 0, 0); 
        todaysDate.setHours(0, 0, 0, 0); 
        return (dueDate - todaysDate) / (1000 * 60 * 60 * 24); 
      };
    }
    todoData.projects.forEach( (project) => {
      project.tasks.forEach(addRelDayMethod);
    });

    //filter completed or ongoing tasks
    function returncomp() {
        if (completedVar === "Open") {
            return filterTodoData(todoData, task => !task.completed);
        }
        else if (completedVar === "Completed") {
            return filterTodoData(todoData, task => task.completed);
        }
        else {
            return todoData;
        }
    }

    //filter on period due
    if (periodVar === "today-class") {
      return filterTodoData(returncomp(), task => task.relativeDueDay() == 0);
    }
    else if (periodVar === "tomorrow-class") {
      return filterTodoData(returncomp(), task => task.relativeDueDay() == 1);
    }
    else if (periodVar === "next7d-class") {
      return filterTodoData(returncomp(), task => (task.relativeDueDay() >= 0 && task.relativeDueDay() <= 7)); 
    }
    else if (periodVar === "all-tasks-class") {
      return returncomp();
    }
}

export {filterData};