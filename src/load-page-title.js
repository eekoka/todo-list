//load page titles
function loadPageTitle (periodVar) {
    //title div
    const pageHeader = document.querySelector("#page-header");
    const pageTitle = document.createElement("div");
    pageTitle.className = "page-title";

    if (periodVar == "today-class") pageTitle.textContent = "Today";
    else if (periodVar == "tomorrow-class") pageTitle.textContent = "Tomorrow";
    else if (periodVar == "next7d-class") pageTitle.textContent = "Next 7 days";
    else if (periodVar == "all-tasks-class") pageTitle.textContent = "All Tasks";

    //empty and then add elements to DOM
    pageHeader.replaceChildren();
    pageHeader.appendChild(pageTitle);
}

export {loadPageTitle};