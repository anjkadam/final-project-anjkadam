// Completed
let forestCompleted = localStorage.getItem("forestCompleted");
let beecompleted = localStorage.getItem("beecompleted");
let villagecompleted = localStorage.getItem("villagecompleted");
let treasuresCollected = 0;

// Forest Leaf
if (forestCompleted === "true") {
   treasuresCollected=treasuresCollected+1;
    document.querySelector("#journal-leaf").classList.remove("locked-treasure");
    document.querySelector("#journal-leaf").classList.add("collected-treasure");
    document.querySelector("#forest-treasure").classList.add("treasure-collected");
    document.querySelector("#journal-leaf-status").textContent = "Collected";
    document.querySelector("#journal-step-one").classList.add("completed");
    document.querySelector("#journal-step-one").textContent ="✓";

}

// Unlock Golden Honeycomb
if (beecompleted === "true") {
    treasuresCollected=treasuresCollected+1;
    document.querySelector("#journal-honeycomb").classList.remove("locked-treasure");
    document.querySelector("#journal-honeycomb").classList.add("collected-treasure");
    document.querySelector("#meadow-treasure").classList.add("treasure-collected");
    document.querySelector("#journal-honeycomb-status").textContent = "Collected";
    document.querySelector("#journal-step-two").classList.add( "completed");
    document.querySelector("#journal-step-two").textContent ="✓";

}

// Unlock Village Key
if (villagecompleted === "true") {
     treasuresCollected=treasuresCollected+1;
    document.querySelector("#journal-key").classList.remove("locked-treasure");
    document.querySelector("#journal-key").classList.add("collected-treasure");
    document.querySelector("#village-treasure").classList.add("treasure-collected");
    document.querySelector("#journal-key-status").textContent = "Collected";
    document.querySelector("#journal-step-three").classList.add("completed");
    document.querySelector("#journal-step-three").textContent = "✓";

}

// Update Expedition Progress
let percentage = Math.round((treasuresCollected / 3) * 100);
document.querySelector("#journal-percentage").textContent = percentage + "%";
document.querySelector("#journal-progress-text").textContent = treasuresCollected + " of 3 collectibles discovered";
document.querySelector("#journal-progress").value = treasuresCollected;

let saveNote = document.querySelector("#save-note");
let journalFeedback = document.querySelector("#journal-feedback");
let journalForm = document.querySelector("#journal-form");
let journalChapter = document.querySelector("#journal-chapter");
let journalNote = document.querySelector("#journal-note");
let wordCount = document.querySelector("#word-count");
let savedNotes = document.querySelector("#saved-notes");

// word count
journalNote.addEventListener("input", function (){
    updateWordCount();
}
);

function updateWordCount(){
    let note = journalNote.value.trim();
    let words = 0;

    if (note !== ""){
        words = note.split(/\s+/).length;
        // seperate the sentence into individual words
    }

    if (words === 1){
        wordCount.textContent = "1 word";
    }

    else{
        wordCount.textContent = words + " words";
    }
}

// Choose
function getChapterName(chapter){
    if (chapter === "forest"){
        return "The Forgotten Forest";
    }

    else if (chapter === "meadow"){
        return "The Buzzing Meadow";
    }

    else if (chapter === "village"){
        return "The Hidden Village";
    }

    else{

        return "General Discoveries";

    }
}

// Save Entry
journalForm.addEventListener("submit", function (event){
    event.preventDefault();
    let chapter = journalChapter.value;
    let note = journalNote.value.trim();

    if (note === ""){
        journalFeedback.textContent = "Please write something before saving your journal entry.";
        journalNote.focus();
    }

    else {
        localStorage.setItem("journal-" + chapter, note);
        journalFeedback.textContent = "Your journal entry has been saved successfully!";
        journalNote.value = "";
        saveNote.textContent = "Save My Notes";
        updateWordCount();
        displayNotes();
    }
}
);

// Chaniging chapter
journalChapter.addEventListener("change", function (){
    let chapter = journalChapter.value;
    let existingNote = localStorage.getItem("journal-" + chapter);

    if (existingNote !== null){
        
        journalNote.value = existingNote;
        saveNote.textContent = "Update My Notes";
    }

    else {
        journalNote.value = "";
        saveNote.textContent = "Save My Notes";
    }

    journalFeedback.textContent = "";
    updateWordCount();
}
);


function displayNotes(){

    savedNotes.textContent = "";
    let chapters = [
        "forest",
        "meadow",
        "village",
        "general"
    ];

    let entriesFound = 0;
    for (let i = 0; i < chapters.length; i++){

        let chapter = chapters[i];
        let note = localStorage.getItem("journal-" + chapter);
        if (note !== null && note !== "") {
            entriesFound = entriesFound+1;
            createJournalEntry(chapter, note);
        }
    }


    if (entriesFound === 0){
        let emptyMessage = document.createElement("p");
        emptyMessage.id = "empty-journal";
        emptyMessage.textContent = "Your journal is waiting for its first story. Write something above to get started!";
        savedNotes.appendChild(emptyMessage);
    }
}

// entry card
function createJournalEntry(chapter, note){
    let entry = document.createElement("article");
    entry.classList.add("saved-entry");

    let title = document.createElement("h3");
    title.textContent = getChapterName(chapter);

    let entryNote = document.createElement("p");
    entryNote.classList.add("entry-note");
    entryNote.textContent = note;

    let editButton = document.createElement("button");
    editButton.type = "button";
    editButton.classList.add("edit-note");
    editButton.textContent = "Edit " + getChapterName(chapter) + " Entry";
    
    editButton.addEventListener("click", function (){
        journalChapter.value = chapter;
        journalNote.value = note;
        saveNote.textContent = "Update My Notes";

        journalFeedback.textContent = "You are editing your saved journal entry.";

        updateWordCount();
        journalNote.focus();

    }
);

    entry.appendChild(title);
    entry.appendChild(entryNote);
    entry.appendChild(editButton);
    savedNotes.appendChild(entry);
}

displayNotes();

let initialNote = localStorage.getItem( "journal-" + journalChapter.value);

if (initialNote !== null){
    journalNote.value = initialNote;
    saveNote.textContent = "Update My Notes";
}

updateWordCount();

// Completion
if (treasuresCollected === 3){
    document.querySelector("#expedition-ending").classList.add("expedition-completed");
    document.querySelector("#ending-subtitle").textContent = "Expedition Complete";
    document.querySelector("#ending-title").textContent = "You Are an Accessibility Explorer!";

    document.querySelector("#ending-message").textContent = "Congratulations! You have restored the Forgotten Forest, guided the bee through the Buzzing Meadow and opened the gates of the Hidden Village. You have collected all three treasures and completed your accessibility expedition.";
    document.querySelector("#ending-quote").textContent = "The adventure may be complete, but creating an accessible world is a journey that continues.";
    document.querySelector("#continue-expedition").textContent = "Return to Home";
    document.querySelector("#continue-expedition").href = "index.html";

}

else if (forestCompleted !== "true"){
    document.querySelector("#continue-expedition").href = "forest.html";
}

else if (beecompleted !== "true"){
    document.querySelector("#continue-expedition").href = "bee.html";
}

else if (villagecompleted !== "true"){
    document.querySelector("#continue-expedition").href = "village.html";

}