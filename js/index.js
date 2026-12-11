let forestCompleted = localStorage.getItem("forestCompleted");
let beecompleted = localStorage.getItem("beecompleted");
let villagecompleted = localStorage.getItem("villagecompleted");

let completed = 0;

// this is to update the forest one by one
// same logic used
if (forestCompleted === "true"){
    completed = completed + 1;
    document.querySelector("#forest-status").textContent = "Completed";
    document.querySelector("#forest-status").classList.add("completed");
    document.querySelector("#forest-milestone").classList.add("completed");
}

// this is to update the bee challenge one by one
if (beecompleted === "true"){
    completed = completed + 1;
    document.querySelector("#bee-status").textContent = "Completed";
    document.querySelector("#bee-status").classList.add("completed");
    document.querySelector("#bee-milestone").classList.add("completed");
}

// this is to update the village challenge one by one
if (villagecompleted === "true"){
    completed = completed + 1;
    document.querySelector("#village-status").textContent = "Completed";
    document.querySelector("#village-status").classList.add("completed");
    document.querySelector("#village-milestone").classList.add("completed");
}

// to proceed to next
if (forestCompleted !== "true"){
    document.querySelector("#forest-status").textContent = "Up next";
}

else if (beecompleted !== "true"){
    document.querySelector("#bee-status").textContent = "Up next";
}

else if (villagecompleted !== "true"){
    document.querySelector("#village-status").textContent = "Up next";
}


let percentage = Math.round((completed / 3) * 100);
document.querySelector("#progress-percentage").textContent = percentage + "%";
document.querySelector("#progress-text").textContent =  completed + " of 3 chapters completed";
document.querySelector("#expedition-progress").value = completed;