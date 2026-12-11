// Task 1 - Restore the Trail Sign
let sign = document.querySelector("#forest-sign");
let forestfeedback = document.querySelector("#forest-feedback");
let nextSign = document.querySelector("#next-sign");

// Faded Moss
document.querySelector("#option-one").addEventListener("click", function () {
    sign.style.backgroundColor = "#D7D8C1";
    sign.style.color = "#B0B29D";
    forestfeedback.textContent = "Try again! Faded Moss does not provide enough contrast.";
});

// Deep Forest
document.querySelector("#option-two").addEventListener("click", function () {
    sign.style.backgroundColor = "#294638";
    sign.style.color = "#FFFFFF";

    forestfeedback.textContent = "Well done! White text on a dark green background makes the sign easier to read.";

    document.querySelector("#sign-progress").textContent = "1 / 2";
    document.querySelector("#forest-progress").value = 1;

    nextSign.disabled = false;
    nextSign.focus();

    document.querySelector("#option-one").disabled = true;
    document.querySelector("#option-two").disabled = true;
    document.querySelector("#option-three").disabled = true;
});

// Golden Mist
document.querySelector("#option-three").addEventListener("click", function () {
    sign.style.backgroundColor = "#F3E3A8";
    sign.style.color = "#D1B96B";

    forestfeedback.textContent = "Try again! Golden Mist does not provide enough contrast.";
});

// Continue to Task 2
nextSign.addEventListener("click", function () {
    document.querySelector("#task-two").hidden = false;
    document.querySelector("#task-two").scrollIntoView();
    document.querySelector("#shadow-slider").focus();
});

// Reveal the Hidden Message
let slider = document.querySelector("#shadow-slider");
let shadow = document.querySelector("#shadow");
let shadowFeedback = document.querySelector("#shadow-feedback");
let nextLocation = document.querySelector("#next-location");

slider.addEventListener("input", function () {
    let darkness = Number(slider.value);

    shadow.style.backgroundColor = "#000000";
    shadow.style.opacity = darkness / 100;

    if (darkness >= 60) {
        shadowFeedback.textContent = "Great job! The darker background makes the message easier to read.";
        document.querySelector("#task-two-progress").value = 2;
        document.querySelector("#shadow-progress").textContent = "2 / 2";
        nextLocation.disabled = false;
    }

    else {
        shadowFeedback.textContent = "Keep adjusting the shadows to improve the contrast.";
        document.querySelector("#task-two-progress").value = 1;
        document.querySelector("#shadow-progress").textContent = "1 / 2";
        nextLocation.disabled = true;
    }
});

// Forest Reward
let collectLeaf = document.querySelector("#collect-leaf");
let nextChapter = document.querySelector("#next-chapter");
let leafStatus = document.querySelector("#leaf-status");

// Complete the Forest Challenge
nextLocation.addEventListener("click", function () {
    shadowFeedback.textContent = "Amazing! You have completed both forest challenges.";

    nextLocation.textContent = "Forest Challenge Completed";

    document.querySelector("#sign-progress").textContent = "2 / 2";
    document.querySelector("#forest-progress").value = 2;

    leafStatus.classList.add("reward-unlocked");

    slider.disabled = true;
    nextLocation.disabled = true;

    document.querySelector(".forest-reward").scrollIntoView();

    if (localStorage.getItem("forestCompleted") === "true") {
        leafStatus.textContent = "Already collected";
        nextChapter.disabled = false;
        nextChapter.focus();
    }

    else {
        leafStatus.textContent = "Reward unlocked";
        collectLeaf.disabled = false;
        collectLeaf.focus();
    }
});

// Collect the Forest Leaf
collectLeaf.addEventListener("click", function () {
    localStorage.setItem("forestCompleted", "true");
    leafStatus.textContent = "Collected! Added to your journal.";
    leafStatus.classList.add("reward-unlocked");
    collectLeaf.textContent = "Forest Leaf Collected";
    nextChapter.disabled = false;
    nextChapter.focus();
    collectLeaf.disabled = true;
});

// Continue to the Meadow
nextChapter.addEventListener("click", function () {
    window.location.href = "bee.html";
});

// Check if the reward was already collected
if (localStorage.getItem("forestCompleted") === "true") {
    leafStatus.textContent = "Already collected";
    leafStatus.classList.add("reward-unlocked");
    collectLeaf.textContent = "Forest Leaf Collected";
    collectLeaf.disabled = true;
    nextChapter.disabled = false;
}