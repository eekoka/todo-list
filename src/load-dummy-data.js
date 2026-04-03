import {storageAvailable} from "./check-webstorage.js";

//initalize project dataset
let todoData = {
    "projects": [
        {
            "name": "Personal",
            "created": "2026-02-04T12:00:00Z",
            "tasks": [
                {
                    "name": "Book flight to London",
                    "created": "2026-02-04T12:05:00Z",
                    "start": "2026-02-10T12:00:00Z",
                    "due": "2026-02-10T12:00:00Z",
                    "priority": true,
                    "completed": false,
                    "completed_date": "",
                },  
            ],
        },
        {
            "name": "Work",
            "created": "2026-02-04T12:00:00Z",
            "tasks": [
                {
                    "name": "Review meeting minutes",
                    "created": "2026-02-04T12:00:00Z",
                    "start": "2026-02-05T12:00:00Z",
                    "due": "2026-02-06T12:00:00Z",
                    "priority": false,
                    "completed": false,
                    "completed_date": "",
                },
                {
                    "name": "Conduct risk assessment",
                    "created": "2026-02-03T12:00:00Z",
                    "start": "2026-02-14T12:00:00Z",
                    "due": "2026-02-24T12:00:00Z",
                    "priority": true,
                    "completed": false,
                    "completed_date": "",
                },
            ],
        },
        {
            "name": "Hobby",
            "created": "2026-02-18T12:00:00Z",
            "tasks": [
                {
                    "name": "Register for 5K run",
                    "created": "2026-02-18T13:00:00Z",
                    "start": "2026-02-18T13:00:00Z",
                    "due": "2026-02-18T13:00:00Z",
                    "priority": false,
                    "completed": false,
                    "completed_date": "",
                },
                {
                    "name": "Contact friends for 5K training plan",
                    "created": "2026-02-18T12:00:00Z",
                    "start": "2026-02-19T12:00:00Z",
                    "due": "2026-02-28T12:00:00Z",
                    "priority": false,
                    "completed": false,
                    "completed_date": "",
                },
                {
                    "name": "Buy new running shoes",
                    "created": "2026-02-18T12:00:00Z",
                    "start": "2026-02-27T12:00:00Z",
                    "due": "2026-02-27T12:00:00Z",
                    "priority": false,
                    "completed": false,
                    "completed_date": "",
                },
                {
                    "name": "Renew gym membership",
                    "created": "2026-02-18T12:00:00Z",
                    "start": "2026-02-21T12:00:00Z",
                    "due": "2026-02-23T12:00:00Z",
                    "priority": false,
                    "completed": true,
                    "completed_date": "2026-02-20T12:00:00Z",
                },
                {
                    "name": "Repair football bag",
                    "created": "2026-02-23T11:00:00Z",
                    "start": "2026-02-23T11:00:00Z",
                    "due": "2026-03-30T18:20:00Z",
                    "priority": false,
                    "completed": false,
                    "completed_date": "",
                }, 
            ],
        },
    ]
};

function refreshData() {
    let todoDataOut;
    //check first if storage is available
    if (storageAvailable("localStorage")) {
        //save todoData in storage if data is not available in storage
        //take from storage and convert to object named todoData (overwrite current todoDATA with storage data) to be used further
        //each time that todoData object is updated then up will also be stringyfied and updated in storage -this will be handled in another module
        if (localStorage.getItem("tdData") === null) localStorage.setItem("tdData", JSON.stringify(todoData));
        todoDataOut = JSON.parse(localStorage.getItem("tdData"));
    } else {
        alert("No Storage available - the App may not work as intended!!");
        todoDataOut = todoData;
    }
    return todoDataOut;
}

export {refreshData};