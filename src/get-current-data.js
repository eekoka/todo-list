import { refreshData } from "./load-dummy-data.js";
import {storageAvailable} from "./check-webstorage.js";

function getCurrentData() {
    
    let todoData = refreshData();
    
    //check first if storage is available
    //prepare data to be updated
    let todoDataUpdate;
    if (storageAvailable("localStorage")) {
        if (localStorage.getItem("tdData") === null) {
            todoDataUpdate = todoData;
        } else {
            todoDataUpdate = JSON.parse(localStorage.getItem("tdData"));
        }
    } else {
        alert("No Storage available - the App may not work as intended!!");
        todoDataUpdate = todoData;
    }
    return todoDataUpdate;
}

export {getCurrentData};