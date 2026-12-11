let repairscompleted = 0;
let errorrepaired = false;
let labelrepaired = false;
let currentrepair = "";
let requiredrepaired = false;

let repairerror = document.querySelector("#repair-error");
let repairlabel = document.querySelector("#repair-label");
let repairrequired = document.querySelector("#repair-required");

let repairquestion = document.querySelector("#repair-question");
let repairpanel = document.querySelector("#repair-panel");
let repairtitle = document.querySelector("#repair-title");
let optionone = document.querySelector("#repair-option-one");
let optiontwo = document.querySelector("#repair-option-two");
let optionthree = document.querySelector("#repair-option-three");
let villagefeedback = document.querySelector("#village-feedback");

let keystatus = document.querySelector("#village-key-status");
let viewjournal = document.querySelector("#view-journal");
let unlockvillage = document.querySelector("#unlock-village");
let collectkey = document.querySelector("#collect-village-key");


// showing the Repair Panel
function showrepairpanel() {
    repairpanel.hidden = false;
    optionone.classList.remove("incorrect-repair");
    optiontwo.classList.remove("incorrect-repair");
    optionthree.classList.remove("incorrect-repair");

    villagefeedback.textContent = "Choose the correct solution to repair this accessibility barrier.";
    repairpanel.scrollIntoView();
    repairtitle.focus();
}

// Problem 1
repairlabel.addEventListener("click", function (){
    currentrepair = "label";
    repairtitle.textContent = "Repair the Missing Label";
    repairquestion.textContent = "Which solution would make the name field more accessible?";
    optionone.textContent = "Use placeholder text only";
    optiontwo.textContent = "Add a clear, permanent field label";
    optionthree.textContent = "Replace the label with a decorative icon";
    showrepairpanel();
}
);

// Problem 2
repairrequired.addEventListener("click", function (){
    currentrepair = "required";
    repairtitle.textContent = "Repair the Missing Instructions";
    repairquestion.textContent = "How can we help explorers understand that this field must be completed?";
    optionone.textContent = "Change the field border to red";
    optiontwo.textContent = "Let users guess which fields are required";
    optionthree.textContent = "Clearly identify the required field and provide instructions";
    showrepairpanel();
}
);

// Problem 3 
repairerror.addEventListener("click", function (){
    currentrepair = "error";
    repairtitle.textContent = "Repair the Error Message";
    repairquestion.textContent = "Which error message would help explorers correct their email address?";
    optionone.textContent = "Enter a valid email address, such as explorer@example.com";
    optiontwo.textContent = "Something went wrong";
    optionthree.textContent = "Display a red border without any explanation";
    showrepairpanel();
}
);

// Option 1
optionone.addEventListener("click", function (){
    checkAnswer(1, optionone);
}
);

// Option 2
optiontwo.addEventListener("click", function (){
    checkAnswer(2, optiontwo);
}
);

// Option 3
optionthree.addEventListener("click", function (){
    checkAnswer(3, optionthree);
}
);

// Check the Selected Answer
function checkAnswer(answer, selectedOption){
    optionone.classList.remove("incorrect-repair");
    optiontwo.classList.remove("incorrect-repair");
    optionthree.classList.remove("incorrect-repair");

    if (currentrepair === "label" && answer === 2){
        restoreLabel();
    }

    else if (currentrepair === "required" && answer === 3){
        restoreRequired();
    }

    else if (currentrepair === "error" && answer === 1){
        restoreerror();
    }

    else {
        selectedOption.classList.add("incorrect-repair");
        villagefeedback.textContent = "Not quite! Think about how the solution can help everyone understand and complete the form.";
    }
}

// Restore the Missing Label
function restoreLabel(){

    if (labelrepaired === false){
        document.querySelector("#name-label").textContent = "Explorer's name";
        document.querySelector("#label-field").classList.add(
            "restored-field"
        );

        repairlabel.textContent = "✓ Label Restored";
        repairlabel.disabled = true;
        labelrepaired = true;
        repairscompleted++;

        villagefeedback.textContent = "Well done! A clear and permanent label helps users understand what information to enter.";
        finishrepair();
    }
}

// Restore Required Field Instructions
function restoreRequired(){
    if (requiredrepaired === false){
        document.querySelector("#purpose-label").textContent = "Purpose of visit (required)";
        document.querySelector("#required-instruction").hidden = false;
        document.querySelector("#required-field").classList.add("restored-field");

        repairrequired.textContent = "Instructions Restored";
        repairrequired.disabled = true;
        requiredrepaired = true;
        repairscompleted = repairscompleted + 1;
        villagefeedback.textContent = "Great job! Clearly identifying required fields helps users complete forms without confusion.";
        finishrepair();

    }
}

// Restore the Error Message
function restoreerror(){
    if (errorrepaired === false){
        document.querySelector("#sample-error").textContent = "Enter a valid email address, such as explorer@example.com.";
        document.querySelector("#error-field").classList.add("restored-field");

        repairerror.textContent = "Error Message Restored";
        repairerror.disabled = true;
        errorrepaired = true;
       repairscompleted = repairscompleted + 1;

        villagefeedback.textContent = "Excellent! A helpful error message explains what went wrong and how to correct it.";
        finishrepair();
    }
}

// Finish the Current Repair
function finishrepair() {
    updateprogress();
    currentrepair = "";
    if (repairscompleted === 3) {
        unlockvillage.focus();
    }
    else if (labelrepaired === false) {
        repairlabel.focus();
    }
    else if (requiredrepaired === false) {
        repairrequired.focus();
    }
    else if (errorrepaired === false) {
        repairerror.focus();
    }
    repairpanel.hidden = true;
}

// Update Repair Progress
function updateprogress() {
    document.querySelector("#repair-count").textContent = repairscompleted + " / 3";
    document.querySelector("#village-progress-text").textContent = repairscompleted + " / 3";
    document.querySelector("#village-progress").value = repairscompleted;

    if (repairscompleted === 3){
        villagefeedback.textContent = "Amazing! All three accessibility barriers have been repaired. You can now unlock the village gates!";
        unlockvillage.disabled = false;
    }
}

// Unlock the Village Gates
unlockvillage.addEventListener("click", function () {
    let villageImage = document.querySelector("#village-image");
    villageImage.src = "images/Open_Gates_to_the_Enchanted_Village.png";
    villageImage.alt = "An enchanted woodland village with its gates open";
    villagefeedback.textContent = "The village gates are open! You have restored the entry permit and made the village welcoming to everyone.";
    unlockvillage.textContent = "Village Gates Unlocked";
    keystatus.classList.add("reward-unlocked");


    if (localStorage.getItem("villagecompleted") === "true") {
        keystatus.textContent = "Already collected";
        viewjournal.focus();
    }
    else{
        keystatus.textContent = "Reward unlocked";
        collectkey.disabled = false;
        collectkey.focus();
    }

    unlockvillage.disabled = true;
    document.querySelector(".village-reward").scrollIntoView();
}
);

// Collect the Village Key
collectkey.addEventListener("click", function (){
    localStorage.setItem("villagecompleted", "true");
    keystatus.textContent = "Collected! Added to your journal.";
    keystatus.classList.add("reward-unlocked");
    collectkey.textContent = "Village Key Collected";

    if (
        localStorage.getItem("forestcompleted") === "true" && localStorage.getItem("beecompleted") === "true"
    ) {

        keystatus.textContent = "Congratulations! All three treasures collected. Expedition complete!";
        viewjournal.textContent = "View My Completed Journal →";
    }

    viewjournal.focus();
    collectkey.disabled = true;
}
);

// Check if the Reward was Already Collected
if (localStorage.getItem("villagecompleted") === "true"){
    keystatus.textContent = "Already collected";
    keystatus.classList.add("reward-unlocked");
    collectkey.textContent = "Village Key Collected";
    collectkey.disabled = true;
}