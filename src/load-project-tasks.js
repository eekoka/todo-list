//import image
import flagsrc from "./assets/flag.svg";
import { format, parseISO } from "date-fns";

function loadProjectTasks (inputData) {
    //content div
    const pageContent = document.querySelector("#page-content");
    //empty the DOM
    pageContent.replaceChildren();
    
    inputData.projects.forEach((project, projectNo) => { 
        //console.log(project.name, project.created);
        const projectCard = document.createElement("div");
        projectCard.className = "project-card";
        projectCard.textContent = project.name;
        //add elements to DOM
        pageContent.appendChild(projectCard);

        project.tasks.forEach((task, taskNo) => { 
            //console.log(task.name, task.due);
            const taskCard = document.createElement("div");
            taskCard.className = "task-card";

            //priority flag
            const priorityFlag = document.createElement("img");
            priorityFlag.src = flagsrc;
            priorityFlag.id = "priority-flag";
            priorityFlag.style.display = 'none';
            if (task.priority === true) {
                priorityFlag.style.display = 'block';
            }

            //checkbox
            const checkBox = document.createElement('input');
            checkBox.type = 'checkbox';
            //make checkbox unclickable
            checkBox.disabled = true;
            checkBox.className = "task-checkbox";
            checkBox.id = "checkbox" + projectNo + taskNo;
            checkBox.dataset.projectName = project.name;
            checkBox.dataset.taskName = task.name;
            checkBox.dataset.taskDueDate = task.due;
    
            const taskLabel = document.createElement("label");
            taskLabel.className = "task-labels";
            taskLabel.dataset.projectName = project.name;
            taskLabel.dataset.taskName = task.name;
            taskLabel.dataset.taskDueDate = task.due;

            //link label to checkbox
            //taskLabel.setAttribute('for', "checkbox" + projectNo + taskNo);

            let taskDue;
            if (task.completed) {
                //parseISO function create a date object similar to new Date()
                const compDate = format(parseISO(task.completed_date),"dd-MMM-yyyy HH:mm");
                taskDue = "completed: " + compDate;
            }
            else {
                const dueDate = format(parseISO(task.due),"dd-MMM-yyyy HH:mm");
                taskDue = "due: " + dueDate;
            }
            taskLabel.textContent = task.name + ", " + taskDue;
         
            //add elements to DOM
            //append instead of appendChild to add multiple divs at once
            taskCard.append(checkBox, priorityFlag, taskLabel);
            projectCard.appendChild(taskCard);
        });
    });
}

export {loadProjectTasks};