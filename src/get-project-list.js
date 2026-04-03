import {getCurrentData} from "./get-current-data.js";

//get a list of all projects
function getProjectList() {
    let todoDataUpdate = getCurrentData();
    return todoDataUpdate.projects.map(project => project.name);
}

export {getProjectList};