
let bee = document.querySelector("#little-bee");
let flowerone = document.querySelector("#flower-one");
let flowertwo = document.querySelector("#flower-two");
let flowerthree = document.querySelector("#flower-three");
let flowerfour = document.querySelector("#flower-four");

let beefeedback = document.querySelector("#bee-feedback");
let nectarcollected = 0;
let collecthoneycomb = document.querySelector("#collect-honeycomb");
let honeycombstatus = document.querySelector("#honeycomb-status");
let nextchapter = document.querySelector("#next-chapter");

function movebee(top, left){
    bee.style.top = top;
    bee.style.left = left;
}

// yellow flower
flowerone.addEventListener("focus", function (){
    if (nectarcollected < 4){
        movebee("80%", "24%");
    }
}
);

// Pink Flower
flowertwo.addEventListener("focus", function (){
    if (nectarcollected < 4){
        movebee("68%", "51%");
    }
}
);

// White Flower
flowerthree.addEventListener("focus", function (){
    if (nectarcollected < 4){
        movebee("64%", "66%");
    }
}
);

// Purple Flower
flowerfour.addEventListener("focus", function (){
    if (nectarcollected < 4){
        movebee("35%", "86%");
    }
}
);

// Collect Nectar from Yellow Flower
flowerone.addEventListener("click", function (){
    if (nectarcollected < 4){
        movebee("80%", "24%");
    }
    collectnectar(flowerone, "yellow");
}
);

// Collect Nectar from Pink Flower
flowertwo.addEventListener("click", function (){
    if (nectarcollected < 4){
        movebee("68%", "51%");
    }
    collectnectar(flowertwo, "pink");
}
);

// white flower
flowerthree.addEventListener("click", function (){
    if (nectarcollected < 4){
        movebee("64%", "66%");
    }
    collectnectar(flowerthree, "white");
}
);

// Purple Flower
flowerfour.addEventListener("click", function (){
    if (nectarcollected < 4){
        movebee("35%", "86%");
    }
    collectnectar(flowerfour, "purple");
}
);

// Collect Nectar
function collectnectar(flower, color){
    if (flower.classList.contains("flower-collected")){
        beefeedback.textContent = "You have already collected nectar from the "+ color + " flower.";
    }
    else{
        flower.classList.add("flower-collected");
        flower.querySelector("img").alt = "Nectar collected from the " + color + " flower";
        nectarcollected = nectarcollected + 1;

        beefeedback.textContent = "Well done! Nectar collected from the " + color + " flower.";
        updateprogress();
    }
}

// Update Progress
function updateprogress(){

    document.querySelector("#nectar-count").textContent = nectarcollected + " / 4";
    document.querySelector("#bee-progress-text").textContent = nectarcollected + " / 4";
    document.querySelector("#bee-progress").value = nectarcollected;

    if (nectarcollected === 4){
        completemeadow();
    }
}

function completemeadow(){
    beefeedback.textContent = "Amazing! You collected nectar from all four flowers. The little bee can now return home!";
    movebee("15%", "85%");
    honeycombstatus.classList.add("reward-unlocked");

    if (localStorage.getItem("beecompleted") === "true") {
        honeycombstatus.textContent = "Already collected";
    }

    else{
        honeycombstatus.textContent = "Reward unlocked";
        collecthoneycomb.disabled = false;
    }
}

// Collect the Golden Honeycomb
collecthoneycomb.addEventListener("click", function (){
    localStorage.setItem("beecompleted", "true");
    honeycombstatus.textContent = "Collected! Added to your journal.";
    honeycombstatus.classList.add("reward-unlocked");

    collecthoneycomb.textContent = "Golden Honeycomb Collected";

    nextchapter.disabled = false;
    nextchapter.focus();
    collecthoneycomb.disabled = true;
}
);

// Continue to the Hidden Village after finished
nextchapter.addEventListener("click", function (){
    window.location.href = "village.html";
}
);

// if the reward has already been collected
if (localStorage.getItem("beecompleted") === "true"){
    honeycombstatus.textContent = "Already collected";
    honeycombstatus.classList.add("reward-unlocked");

    collecthoneycomb.textContent = "Golden Honeycomb Collected";
    collecthoneycomb.disabled = true;
    nextchapter.disabled = false;
}