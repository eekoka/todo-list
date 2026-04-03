import {getCurrentData} from "./get-current-data.js";

//get a list of all projects
function getTaskList(projectName) {
    let todoDataUpdate = getCurrentData();

    //1. Find the project object that matches the name
    const projs = todoDataUpdate.projects.find(p => p.name === projectName);
    //2. Return list of task for the specific project
    if (projs !== undefined) {
        return projs.tasks.map(task => task.name);
    }
    else {
        return [];
    }

}

export {getTaskList};