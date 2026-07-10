
let completedCount = 0;
let currentFolder = "";
let previousWeek = {};
let currentWeek = {};
let sheets = [];
let currentSheet = 0;
 function addTask() {// Add Task
    let task = document.getElementById("taskInput").value;
    let category = document.getElementById("categoryInput").value;
    let priority = document.getElementById("priorityInput").value;
    let description = document.getElementById("descriptionInput").value;
    let dueDate = document.getElementById("taskDate").value;
    if (task.trim() === "") {
        alert("Please enter a task!");
        return;
    }
    
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
tasks.push({
    name: task,
    category: category,
    priority: priority,
    description: description,
    dueDate: dueDate,
    createdDate:
        new Date().toISOString(),
    status:
        "Pending",
    completedDate:
        null
});
window.saveTask({
    name: task,
    category: category,
    priority: priority,
    description: description,
    dueDate: dueDate,
    createdDate: new Date().toISOString(),
    status: "Pending",
    completedDate: null
});

    document.getElementById("taskInput").value = "";
    document.getElementById("descriptionInput").value = "";
    document.getElementById("taskDate").value = "";
localStorage.setItem("tasks", JSON.stringify(tasks));
console.log("📌 Add Task Clicked");
alert("✅ Task Added Successfully!");
loadTasks();
addRecentActivity("📝 New Task Added");
updateDashboard();
loadTodayTasks();
updateDashboard();
    
    
}
function deleteTask(button){// Delete Task
    let taskText =
        button.parentElement.querySelector("strong").textContent;
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter(function(task){
        return task.name !== taskText;
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
    button.parentElement.remove();
    updateDashboard();
    loadTodayTasks();
    updateDashboard();
    addRecentActivity("🗑 Task Deleted");
}
function completeTask(button){// Complete Task
    let taskText =
    button.parentElement.querySelector("strong").textContent;

    // Remove from pending tasks
   
let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];
    
tasks.forEach(function(task){
    if(task.name === taskText){
        task.status =
            "Completed";
            task.completedDate =
new Date().toLocaleDateString();
    }
});
localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
);
    let taskItem = button.parentElement;


// Disable Complete button
button.disabled = true;
button.innerText = "Completed ✅";

    document.getElementById("count").innerText = completedCount;
 localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
);
loadTasks();
loadCompletedTasks();
loadTodayTasks();
updateDashboard();
addRecentActivity("✅ Task Completed");    
}
// Pomodoro Timer
let time = 1500;
let timer = null;
function startTimer() {
    if(timer !== null){
        return;
    }
    timer = setInterval(function () {
        let minutes = Math.floor(time / 60);
        let seconds = time % 60;
        document.getElementById("timer").innerText =
            minutes + ":" +
            (seconds < 10 ? "0" : "") +
            seconds;
        time--;
        if (time < 0) {
            clearInterval(timer);
            timer = null;
            alert("🎉 Focus Session Completed!");
            time = 1500;
            document.getElementById("timer").innerText =
                "25:00";
        }
    }, 1000);
}
function loadTasks(){
        
   console.log("Load Tasks Running");
    let taskList = document.getElementById("taskList");
         if(!taskList){
        return;
    }
    taskList.innerHTML = "";
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
   console.log(tasks);
    tasks.forEach(function(task){
         console.log(task.name);
        if(task.status === "Completed"){
            return;
        }
        let li = document.createElement("li");
        li.innerHTML = `
        <strong>${task.name}</strong><br>
        📂 ${task.category}<br>
        🔥 ${task.priority}<br>
        📝 ${task.description}<br>
        📅 ${task.dueDate}<br>
        <button onclick="completeTask(this)">
        Complete
        </button>
        <button onclick="deleteTask(this)">
        Delete
        </button>
        `;
        taskList.appendChild(li);
    });
}
function pauseTimer(){
    clearInterval(timer);
    timer = null;
}
function resetTimer(){
    clearInterval(timer);
    timer = null;
    time = 1500;
    document.getElementById("timer").innerText =
        "25:00";
}
function updateOverdueTasks(){
    let today = new Date().toISOString().split("T")[0];
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(function(task){
        if(
            task.status === "Pending" &&
            task.dueDate < today
        ){
            task.status = "Overdue";
        }
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function updateDashboard(){
    let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];
    let total = tasks.length;
    let completed =
    tasks.filter(t=>t.status==="Completed").length;
    let pending =
    tasks.filter(t=>t.status!=="Completed").length;
    document.getElementById("totalTasks").innerText = total;
    document.getElementById("completedTasksCount").innerText = completed;
    document.getElementById("pendingTasks").innerText = pending;
        updateProgressRing();
    updateStreak();
    loadMiniCalendar();
    loadTodayTasks();
}
  
window.onload = function(){
    updateOverdueTasks();
    loadTasks();
    loadCompletedTasks();
    loadTodayTasks();
    updateDashboard();
    loadMotivation();
    loadProfile();
     loadFolders();
    loadSettings();
    updateGreeting();
    loadRecentActivity();
   
    let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];
    completedCount =
    tasks.filter(function(task){
        return task.status === "Completed";
    }).length;
    document.getElementById("count").innerText =
    completedCount;
    let stickyNotes =
    JSON.parse(localStorage.getItem("stickyNotes")) || [];
    stickyNotes.forEach(function(note){
        createStickyNote(
            note.text,
            note.left,
            note.top
        );
    });
    document.getElementById("reportMonth").value =
new Date().getMonth();
loadJuneReport();
    showSection("dashboard");
    loadDashboardV2();
    updateDashboard();
};
function showSection(section){//showtime
    let dashboard = document.getElementById("dashboardSection");
    let addTask = document.getElementById("addTaskSection");
    let completed = document.getElementById("completedSection");
    let notes = document.getElementById("notesSection");
    let drawing = document.getElementById("drawing");
    let analytics = document.getElementById("analyticsSection");
    let reports = document.getElementById("reportsSection");
    let juneReport = document.getElementById("juneReportSection");
    let progress = document.getElementById("progressSection");
    let settings = document.getElementById("settingsSection");
    let profile = document.getElementById("profileSection");
    let score = document.getElementById("scoreSection");
     let achievement = document.getElementById("achievementSection");
    let pending = document.getElementById("pendingSection");
     if(dashboard) dashboard.style.display = "none";
    if(addTask) addTask.style.display = "none";
    if(completed) completed.style.display = "none";
    if(notes) notes.style.display = "none";
    if(drawing) drawing.style.display = "none";
    if(analytics) analytics.style.display = "none";
    if(reports) reports.style.display = "none";
    if(juneReport) juneReport.style.display = "none";
    if(progress) progress.style.display = "none";
    if(settings) settings.style.display = "none";
    if(profile) profile.style.display="none";
    if(score) score.style.display = "none";
    if(achievement) achievement.style.display = "none";
    if(pending) pending.style.display="none";
    if(section === "dashboard" && dashboard){
        dashboard.style.display = "block";
        loadRecentActivity();
    }
    if(section === "addTask" && addTask){
        addTask.style.display = "block";
    }
    if(section === "completed" && completed){
        completed.style.display = "block";
    }
    if(section === "notes" && notes){
    notes.style.display = "block";
  }
    if(section === "analytics" && analytics){
   analytics.style.display = "block";
}
if(section === "drawing" && drawing){
    drawing.style.display = "block";
}
if(section === "settings" && settings){
    settings.style.display = "block";
}
if(section==="profile" && profile){
    profile.style.display="block";
    loadProfile();
}
if(section === "reports" && reports){
    reports.style.display = "block";
}
if(section === "juneReport" && juneReport){
    juneReport.style.display = "block";
    loadJuneReport();
}
if(section === "progress" && progress){
    progress.style.display = "block";
}
   
if(section === "score" && score){
    score.style.display = "block";
    calculateProductivity();
}
if(section === "achievement" && achievement){
    achievement.style.display = "block";
}
if(section==="pending" && pending){
    pending.style.display="block";
    loadPendingTasks();
}
}


function loadMotivation() {//motivation card
    let quotes = [
        "🔥 Small progress is still progress.",
        "🚀 Dream big, start small.",
        "💪 Discipline beats motivation.",
        "🎯 Focus on progress, not perfection.",
        "🏆 Success comes from consistency.",
        "🌟 Your future is created by what you do today.",
        "📚 Every study session counts.",
        "⚡ One task at a time, one step closer."
    ];
    let randomIndex =
        Math.floor(Math.random() * quotes.length);
    document.getElementById("dailyMotivation").innerText =
quotes[randomIndex];
}
function loadTodayTasks() {
    let todayList = document.getElementById("todayTaskList");
    todayList.innerHTML = "";
    let today = new Date().toISOString().split("T")[0];
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(function(task){
        if(task.dueDate === today){
            let li = document.createElement("li");
            // Pending Task
            if(task.status === "Pending"){
                li.innerHTML = "📌 " + task.name;
            }
            // Completed Task
            else if(task.status === "Completed"){
                li.innerHTML =
                "<span style='text-decoration:line-through; color:green;'>✔ "
                + task.name +
                "</span>";
            }
            else if(task.status === "Overdue"){
    li.innerHTML =
    "<span style='color:red;'>🔴 " +
    task.name +
    " (Overdue)</span>";
}
            todayList.appendChild(li);
        }
    });
}
function searchTasks(){
    let input = document.getElementById("searchInput")
    .value.toLowerCase();
    let tasks = document.querySelectorAll("#taskList li");
    let found = false;
    tasks.forEach(function(task){
        let name =
        task.querySelector("strong").innerText.toLowerCase();
        let text =
        task.innerText.toLowerCase();
        if(name.includes(input) || text.includes(input)){
            task.style.display = "";
            found = true;
        }
        else{
            task.style.display = "none";
        }
    });
    let noResult = document.getElementById("noResult");
    if(noResult){
        noResult.style.display = found ? "none" : "block";
    }
}
function searchNotes(){
    let input = document.getElementById("noteSearch").value.toLowerCase();
    let folders = document.querySelectorAll(".folder-card");
    let found = false;
    folders.forEach(folder=>{
        let name = folder.querySelector(".folder-name").innerText.toLowerCase();
        if(name.includes(input)){
            folder.style.display = "block";
            found = true;
        }else{
            folder.style.display = "none";
        }
    });
    document.getElementById("noFolderFound").style.display =
    found ? "none" : "block";
}
function saveNotes(){//save notes
    let notes =
        document.getElementById("notesInput").value;
    localStorage.setItem("notes", notes);
    alert("Notes Saved ✅");
}
function saveFolderNotes(){
    let notes =
    document.getElementById("folderNotes").value;
    localStorage.setItem(
        "folder_" + currentFolder,
        notes
    );
}
function autoSaveNotes(){
    if(!currentFolder) return;
    document.getElementById("saveStatus").innerText =
    "💾 Saving...";
    let notes =
    document.getElementById("folderNotes").value;
    localStorage.setItem(
        "folder_" + currentFolder,
        notes
    );
    setTimeout(function(){
        document.getElementById("saveStatus").innerText =
        "🟢 All changes saved";
    },300);
}
function renameFolder(oldName){
    let newName = prompt(
        "Enter New Folder Name",
        oldName
    );
    if(!newName) return;
    let folders =
    JSON.parse(localStorage.getItem("folders")) || [];
    let index =
    folders.indexOf(oldName);
    if(index !== -1){
        folders[index] = newName;
    }
    localStorage.setItem(
        "folders",
        JSON.stringify(folders)
    );
    let notes =
    localStorage.getItem("folder_" + oldName);
    if(notes){
        localStorage.setItem(
            "folder_" + newName,
            notes
        );
        localStorage.removeItem(
            "folder_" + oldName
        );
    }
    location.reload();
}

function saveImage(event){
    let file =
        event.target.files[0];
    if(!file){
        return;
    }
    let reader =
        new FileReader();
    reader.onload = function(e){
        let images =
            JSON.parse(
                localStorage.getItem(
                    "images_" + currentFolder
                )
            ) || [];
        images.push(e.target.result);
        localStorage.setItem(
            "images_" + currentFolder,
            JSON.stringify(images)
        );
        loadImages();
    };
    reader.readAsDataURL(file);
}
function createFolder(){
    let folderName = prompt("Enter Folder Name");
    if(!folderName) return;
    let folders =
    JSON.parse(localStorage.getItem("folders")) || [];
    folders.push({
        name:folderName,
        created:new Date().toLocaleDateString(),
        notes:0
    });
    localStorage.setItem(
        "folders",
        JSON.stringify(folders)
    );
    loadFolders();
}
function loadFolders(){
    let folders =
    JSON.parse(localStorage.getItem("folders")) || [];
    let container =
    document.getElementById("folderList");
    container.innerHTML="";
    folders.forEach((folder,index)=>{
        let card =
        document.createElement("div");
        card.className="folder-card";
        card.innerHTML=`
        <div class="folder-icon">
            <i class="fa-solid fa-folder"></i>
        </div>
        <div class="folder-name">
${typeof folder === "string" ? folder : folder.name}
</div>
        <div class="folder-info">
         📅 ${typeof folder === "string" ? "Today" : folder.created}
        </div>
        <div class="folder-actions">
            <button
class="open-folder-btn"
onclick="openFolder('${typeof folder==="string" ? folder : folder.name}')">
Open
</button>
            <button class="rename-folder-btn">
                Rename
            </button>
            <button class="delete-folder-btn"
            onclick="deleteFolder(${index})">
                Delete
            </button>
        </div>
        `;
        container.appendChild(card);
    });
}
function deleteFolder(index){
    let folders =
    JSON.parse(localStorage.getItem("folders")) || [];
    folders.splice(index,1);
    localStorage.setItem(
        "folders",
        JSON.stringify(folders)
    );
    loadFolders();
}
function openFolder(folderName){//open folder
    currentFolder = folderName;
    document.getElementById("notesSection")
            .style.display = "none";
    document.getElementById("folderEditor")
            .style.display = "block";
    document.getElementById("folderTitle")
            .innerText = "📁 " + folderName;
    let savedNotes =
        localStorage.getItem("folder_" + folderName) || "";
    document.getElementById("folderNotes").value =
        savedNotes;
        loadImages();
        document.getElementById("folderNotes")
.oninput = autoSaveNotes;
 loadFolderNotes();
}
document.getElementById("folderNotes").addEventListener("input",function(){
    let allNotes =
    JSON.parse(localStorage.getItem("folderNotes")) || {};
    allNotes[currentFolder] =
    this.value;
    localStorage.setItem(
        "folderNotes",
        JSON.stringify(allNotes)
    );
});
function loadFolderNotes(){
    let allNotes =
    JSON.parse(localStorage.getItem("folderNotes")) || {};
    document.getElementById("folderNotes").value =
    allNotes[currentFolder] || "";
}
function closeFolder(){// close folder 
    document.getElementById("folderEditor")
            .style.display = "none";
    document.getElementById("notesSection")
            .style.display = "block";
}
function addStickyNote(){//sticky notes
    let note =
        prompt("Enter Sticky Note");
    if(!note){
        return;
    }
    let notes =
        JSON.parse(
            localStorage.getItem("stickyNotes")
        ) || [];
    notes.push({
    text: note,
    left: "20px",
    top: "20px"
});
    localStorage.setItem(
        "stickyNotes",
        JSON.stringify(notes)
    );
    createStickyNote(note);
}
function createStickyNote(
    text,
    left = "20px",
    top = "20px"
){
    let note =
        document.createElement("div");
    note.className = "sticky-note";
    note.innerHTML = text;
    note.style.left = left;
    note.style.top = top;;
   document.getElementById("stickyList")
.appendChild(note);
    dragElement(note);
}
function dragElement(elmnt){// drag for sticky note 

    let pos1 = 0,
        pos2 = 0,
        pos3 = 0,
        pos4 = 0;

    elmnt.onmousedown = dragMouseDown;
elmnt.ontouchstart = dragTouchStart;
    function dragMouseDown(e){
        e = e || window.event;
        e.preventDefault();
        pos3 = e.clientX;
        pos4 = e.clientY;
        document.onmouseup = closeDragElement;
        document.onmousemove = elementDrag;
    }
    function dragTouchStart(e){
    e.preventDefault();
    pos3 = e.touches[0].clientX;
    pos4 = e.touches[0].clientY;
    document.ontouchend = closeDragElement;
    document.ontouchmove = elementTouchDrag;
}
    function elementDrag(e){
        e = e || window.event;
        e.preventDefault();
        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;
        pos3 = e.clientX;
        pos4 = e.clientY;
        elmnt.style.top =
            (elmnt.offsetTop - pos2) + "px";
        elmnt.style.left =
            (elmnt.offsetLeft - pos1) + "px";
    }
    function elementTouchDrag(e){
    e.preventDefault();
    pos1 = pos3 - e.touches[0].clientX;
    pos2 = pos4 - e.touches[0].clientY;
    pos3 = e.touches[0].clientX;
    pos4 = e.touches[0].clientY;
    elmnt.style.top = (elmnt.offsetTop - pos2) + "px";
    elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";
}
    function closeDragElement(){
        document.onmouseup = null;
        document.onmousemove = null;
    }
    let notes=[];
document.querySelectorAll(".sticky-note").forEach(n=>{
notes.push({
text:n.innerHTML,
left:n.style.left,
top:n.style.top
});
});
localStorage.setItem(
"stickyNotes",
JSON.stringify(notes)
);
}
function loadImages(){//loag img
    let gallery =
        document.getElementById(
            "imageGallery"
        );
    gallery.innerHTML = "";
    let images =
        JSON.parse(
            localStorage.getItem(
                "images_" + currentFolder
            )
        ) || [];
    images.forEach(function(image,index){
    let box =
        document.createElement("div");
    box.className = "image-box";
    let img =
        document.createElement("img");
    img.src = image;
    img.style.cursor = "pointer";
img.onclick = function(){
    openPreview(image);
};
    let btn =
        document.createElement("button");
    btn.innerHTML = "❌";
    btn.onclick = function(){
        deleteImage(index);
    };
    box.appendChild(img);
    box.appendChild(btn);
    gallery.appendChild(box);
});
    
}
function deleteImage(index){// delte img
    let images =
        JSON.parse(
            localStorage.getItem(
                "images_" + currentFolder
            )
        ) || [];
    images.splice(index,1);
    localStorage.setItem(
        "images_" + currentFolder,
        JSON.stringify(images)
    );
    loadImages();
}
function openPreview(imageSrc){// img preview open 
    document.getElementById(
        "imageModal"
    ).style.display = "block";
    document.getElementById(
        "previewImage"
    ).src = imageSrc;
}
document.getElementById("imageModal")
.onclick = function(event){
    if(event.target.id === "imageModal"){
        closePreview();
    }
};
function closePreview(){// img preview
    document.getElementById(
        "imageModal"
    ).style.display = "none";
}
function showAnalytics(page){
    let analytics = document.getElementById("analyticsSection");
    let reports = document.getElementById("reportsSection");
    let progress = document.getElementById("progressSection");
    let score = document.getElementById("scoreSection");
    let achievement = document.getElementById("achievementSection");
    // Hide everything
    analytics.style.display = "none";
    reports.style.display = "none";
    progress.style.display = "none";
    score.style.display = "none";
    achievement.style.display = "none";
    // Show selected page
    if(page === "home"){
        analytics.style.display = "block";
    }
    else if(page === "reports"){
        reports.style.display = "block";
    }
    else if(page === "progress"){
        progress.style.display = "block";
        loadLastWeekAnalytics();
        loadProgressCharts();
        loadPieCharts();
    }
    else if(page === "score"){
        score.style.display = "block";
        loadProductivityScore();
    }
    else if(page === "achievements"){
        achievement.style.display = "block";
        loadAchievements();
    }
}
function openReport(month){
    document.getElementById("reportsSection").style.display = "none";
    document.getElementById("juneReportSection").style.display = "block";
    loadJuneReport();
}
function loadJuneReport(){// report table load 
    let currentMonth =
parseInt(document.getElementById("reportMonth").value);
let currentYear = new Date().getFullYear();
let allTasks =
JSON.parse(localStorage.getItem("tasks")) || [];
let tasks = allTasks.filter(function(task){
    if(!task.createdDate) return false;
    let taskDate = new Date(task.createdDate);
    return taskDate.getMonth() === currentMonth &&
           taskDate.getFullYear() === currentYear;
});
let monthNames = [
"January",
"February",
"March",
"April",
"May",
"June",
"July",
"August",
"September",
"October",
"November",
"December"
];
let monthName =
monthNames[currentMonth];
document.getElementById("reportTitle").innerText =
monthName + " Report";
    let total =
        tasks.length;
    let completed =
        tasks.filter(task =>
            task.status === "Completed"
        ).length;
    let pending =
        total - completed;
    let percent =
        total > 0
        ? Math.round((completed/total)*100)
        : 0;
    document.getElementById("reportTotalTasks")
            .innerText = total;
    document.getElementById("reportCompletedTasks")
            .innerText = completed;
    document.getElementById("reportPendingTasks")
            .innerText = pending;
    document.getElementById("reportCompletionRate")
            .innerText = percent + "%";
          let tableBody =
document.getElementById("reportTableBody");
tableBody.innerHTML = "";
tasks.forEach(function(task){
    let row =
    document.createElement("tr");
   let status = "";
if(task.status === "Completed"){
    status = "✔ Completed";
}
else if(task.status === "Overdue"){
    status = "🔴 Overdue";
}
else{
    status = "⏳ Pending";
}
    let createdDate =
task.createdDate
? new Date(task.createdDate).toLocaleDateString()
: "-";
let dueDate =
task.dueDate || "-";
let completedDate =
task.completedDate
? new Date(task.completedDate).toLocaleDateString()
: "-";
    row.innerHTML = `
<td>${createdDate}</td>
<td>${dueDate}</td>
<td>${completedDate}</td>
<td>${task.name}</td>
<td>${task.category}</td>
<td>${status}</td>
`;
    tableBody.appendChild(row);
}); 
let completedTasks =
tasks.filter(task =>
    task.status === "Completed"
);
let dailyCount = {};
// Count completed tasks by date
completedTasks.forEach(function(task){
    let date =
new Date(task.createdDate)
.getDate();
    if(!dailyCount[date]){
        dailyCount[date] = 0;
    }
    dailyCount[date]++;
});
let labels = [];
let values = [];
for(let i = 1; i <= 31; i++){
    labels.push(i);
    values.push(
        dailyCount[i] || 0
    );
}
let chartCanvas =
document.getElementById(
"monthlyTrendChart"
);
if(chartCanvas){
    if(window.monthChart){
    window.monthChart.destroy();
}
window.monthChart = new Chart(chartCanvas,{
    type:"line",
    data:{
        labels:labels,
        datasets:[{
            label:"Completed Tasks",
            data:values,
            borderColor:"#6C63FF",
            backgroundColor:"rgba(108,99,255,0.15)",
            borderWidth:3,
            pointRadius:5,
            fill:true,
            tension:0.4
        }]
    },
    options:{
        responsive:true,
        maintainAspectRatio:false
    }
});
}
}
function loadLastWeekAnalytics(){
    let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];
    let today = new Date();
    previousWeek = {
        total:0,
        completed:0,
        pending:0
    };
    currentWeek = {
        total:0,
        completed:0,
        pending:0
    };
    tasks.forEach(function(task){
        let created =
        new Date(task.createdDate);
        let diff =
        Math.floor(
        (today-created)/(1000*60*60*24)
        );
        if(diff>=0 && diff<=6){
            currentWeek.total++;
            if(task.status==="Completed")
                currentWeek.completed++;
            else
                currentWeek.pending++;
        }
        else if(diff>=7 && diff<=13){
            previousWeek.total++;
            if(task.status==="Completed")
                previousWeek.completed++;
            else
                previousWeek.pending++;
        }
    });
    let prevRate =
    previousWeek.total>0 ?
    Math.round(previousWeek.completed/
    previousWeek.total*100):0;
    let currentRate =
    currentWeek.total>0 ?
    Math.round(currentWeek.completed/
    currentWeek.total*100):0;
    document.getElementById("prevTotal").innerText =
    previousWeek.total;
    document.getElementById("prevCompleted").innerText =
    previousWeek.completed;
    document.getElementById("prevPending").innerText =
    previousWeek.pending;
    document.getElementById("prevRate").innerText =
    prevRate+"%";
    document.getElementById("currentTotal").innerText =
    currentWeek.total;
    document.getElementById("currentCompleted").innerText =
    currentWeek.completed;
    document.getElementById("currentPending").innerText =
    currentWeek.pending;
    document.getElementById("currentRate").innerText =
    currentRate+"%";
}
function loadProgressCharts(){
    
 
let chartCanvas =
document.getElementById("comparisonChart");
if(!chartCanvas){
    return;
}
// Destroy old chart if exists
if(window.weekChart){
    window.weekChart.destroy();
}
window.weekChart = new Chart(chartCanvas,{
type:"bar",
data:{
labels:[
"Previous 7 Days",
"Current 7 Days"
],
datasets:[
{
label:"Completed",
data:[
previousWeek.completed,
currentWeek.completed
],
backgroundColor:"#4CAF50"
},
{
label:"Pending",
data:[
previousWeek.pending,
currentWeek.pending
],
backgroundColor:"#FF9800"
}
]
},
options:{
responsive:true,
plugins:{
legend:{
display:true
}
}
}
});
}
function loadPieCharts(){
    let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];
    let today = new Date();
    let previous = {
        Learning:0,
        Project:0,
        Exam:0,
        Personal:0
    };
    let current = {
        Learning:0,
        Project:0,
        Exam:0,
        Personal:0
    };
    tasks.forEach(function(task){
        let created =
        new Date(task.createdDate);
        let diff =
        Math.floor(
            (today-created)/(1000*60*60*24)
        );
        if(diff>=0 && diff<=6){
            current[task.category]++;
        }
        else if(diff>=7 && diff<=13){
            previous[task.category]++;
        }
    });
    if(window.previousPie){
        window.previousPie.destroy();
    }
    window.previousPie =
    new Chart(
        document.getElementById("previousPieChart"),
    {
        type:"pie",
        data:{
            labels:[
            "Learning",
            "Project",
            "Exam",
            "Personal"
            ],
            datasets:[{
                data:[
                    previous.Learning,
                    previous.Project,
                    previous.Exam,
                    previous.Personal
                ]
            }]
        }
    });
    if(window.currentPie){
        window.currentPie.destroy();
    }
    window.currentPie =
    new Chart(
        document.getElementById("currentPieChart"),
    {
        type:"pie",
        data:{
            labels:[
            "Learning",
            "Project",
            "Exam",
            "Personal"
            ],
            datasets:[{
                data:[
                    current.Learning,
                    current.Project,
                    current.Exam,
                    current.Personal
                ]
            }]
        }
    });
}
function exportReportPDF(){
    let report =
    document.getElementById(
    "juneReportSection"
    );
    let options = {
        margin:1,
        filename:
        "June_Report.pdf",
        image:{
            type:"jpeg",
            quality:1
        },
        html2canvas:{
            scale:2
        },
        jsPDF:{
            unit:"in",
            format:"a4",
            orientation:"portrait"
        }
    };
    html2pdf()
    .set(options)
    .from(report)
    .save();
}
function loadProductivityScore(){
    let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];
    let today = new Date();
    let weekTasks = [];
    // Last 7 days tasks
    tasks.forEach(function(task){
        if(!task.createdDate) return;
        let created = new Date(task.createdDate);
        let diff = Math.floor(
            (today - created)/(1000*60*60*24)
        );
        if(diff >= 0 && diff <= 6){
            weekTasks.push(task);
        }
    });
    let total = weekTasks.length;
    let completed =
    weekTasks.filter(task =>
        task.status === "Completed"
    ).length;
    let pending =
    total - completed;
     
    // Completion Marks (40)
let completionMarks = 0;
if(total > 0){
    completionMarks =
    Math.round((completed / total) * 40);
}
// Pending Marks (20)
let pendingMarks = 20;
if(pending >= total && total > 0){
    pendingMarks = 0;
}
else if(total > 0){
    pendingMarks =
    Math.round(((total - pending) / total) * 20);
}
// High Priority Marks (20)
let highPriorityCompleted =
weekTasks.filter(task =>
task.priority === "High" &&
task.status === "Completed"
).length;
let highPriorityMarks =
Math.min(highPriorityCompleted * 4,20);
// Consistency Marks (20)
let activeDays = new Set();
weekTasks.forEach(function(task){
    activeDays.add(task.createdDate);
});
let consistencyMarks =
Math.round((activeDays.size / 7) * 20);
// Final Score
let score =
completionMarks +
pendingMarks +
highPriorityMarks +
consistencyMarks;
if(score > 100){
    score = 100;
}
document.getElementById("productivityScore")
.innerText = score;
document.getElementById("completionMarks")
.innerText =
completionMarks + " / 40";
document.getElementById("pendingMarks")
.innerText =
pendingMarks + " / 20";
document.getElementById("priorityMarks")
.innerText =
highPriorityMarks + " / 20";
document.getElementById("consistencyMarks")
.innerText =
consistencyMarks + " / 20";
if(score >= 90){
document.getElementById("scoreLevel")
.innerText = "🏆 Excellent";
document.getElementById("scoreMessage")
.innerText =
"Excellent productivity! Keep it up.";
}
else if(score >= 70){
document.getElementById("scoreLevel")
.innerText = "👍 Good";
document.getElementById("scoreMessage")
.innerText =
"You are doing well. Complete more tasks.";
}
else if(score >= 50){
document.getElementById("scoreLevel")
.innerText = "🙂 Average";
document.getElementById("scoreMessage")
.innerText =
"Try reducing pending tasks.";
}
else{
document.getElementById("scoreLevel")
.innerText = "⚠ Needs Improvement";
document.getElementById("scoreMessage")
.innerText =
"Complete your pending tasks regularly.";
}
}
function loadAchievements(){
    let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];
    let completed =
    tasks.filter(task =>
        task.status === "Completed"
    );
    let learning =
    completed.filter(task =>
        task.category === "Learning"
    ).length;
    let project =
    completed.filter(task =>
        task.category === "Project"
    ).length;
    let highPriority =
    completed.filter(task =>
        task.priority === "High"
    ).length;
    let html = "";
    html += achievementCard(
        "🌱 First Step",
        completed.length >= 1,
        "Complete your first task."
    );
    html += achievementCard(
    "📒 First Note",
    (JSON.parse(localStorage.getItem("folders")) || []).length >= 1,
    "Create your first folder."
);
    html += achievementCard(
        "🥉 Task Warrior",
        completed.length >= 10,
        "Complete 10 tasks."
    );
    html += achievementCard(
        "🥈 Productivity Master",
        completed.length >= 25,
        "Complete 25 tasks."
    );
    html += achievementCard(
        "🥇 Focus Champion",
        completed.length >= 50,
        "Complete 50 tasks."
    );
    html += achievementCard(
        "📚 Learning Expert",
        learning >= 20,
        "Complete 20 learning tasks."
    );
    html += achievementCard(
        "💻 Project Hero",
        project >= 20,
        "Complete 20 project tasks."
    );
    html += achievementCard(
        "🔥 High Priority Master",
        highPriority >= 20,
        "Complete 20 high priority tasks."
    );
html += achievementCard(
    "📂 Folder Creator",
    (JSON.parse(localStorage.getItem("folders")) || []).length >= 5,
    "Create 5 folders."
);
html += achievementCard(
    "🚀 Project Starter",
    project >= 5,
    "Complete 5 project tasks."
);
html += achievementCard(
    "🎯 Task Finisher",
    completed.length >= 75,
    "Complete 75 tasks."
);
html += achievementCard(
    "👑 AI Master",
    completed.length >= 100,
    "Complete 100 tasks."
);
html += achievementCard(
    "⭐ Note Collector",
    (JSON.parse(localStorage.getItem("folders")) || []).length >= 10,
    "Create 10 folders."
);
let unlockedCount = 0;
if(completed.length >= 1) unlockedCount++;
if(tasks.length >= 1) unlockedCount++;
if(completed.length >= 10) unlockedCount++;
if(completed.length >= 25) unlockedCount++;
if(completed.length >= 50) unlockedCount++;
if(learning >= 10) unlockedCount++;
if(learning >= 20) unlockedCount++;
if(project >= 5) unlockedCount++;
if(project >= 20) unlockedCount++;
if(highPriority >= 20) unlockedCount++;
if((JSON.parse(localStorage.getItem("folders")) || []).length >= 1) unlockedCount++;
if((JSON.parse(localStorage.getItem("folders")) || []).length >= 5) unlockedCount++;
if(completed.length >= 75) unlockedCount++;
if(completed.length >= 100) unlockedCount++;
html += achievementCard(
    "💎 Focus Legend",
    unlockedCount >= 14,
    "Unlock all achievements."
);
    document.getElementById("achievementGrid")
    .innerHTML = html;
}
function achievementCard(title, unlocked, description){
    return `
    <div class="achievement-card ${unlocked ? "" : "locked"}">
        <h2>${unlocked ? "🏆" : "🔒"}</h2>
        <h3>${title}</h3>
        <p>${description}</p>
        <h4>
      <h4 style="color:${unlocked ? '#16a34a' : '#888'}">
${unlocked ? "✅ Unlocked" : "🔒 Locked"}
</h4>
        </h4>
    </div>
    `;
}
// ================= DRAWING STUDIO =================
let canvas = document.getElementById("board");
let ctx = canvas.getContext("2d");
let drawing = false;
let eraser = false;
let history = [];
let redoHistory = [];
ctx.lineCap = "round";
ctx.lineJoin = "round";
ctx.strokeStyle = "#000000";
ctx.lineWidth = 3;
// Mouse Down
canvas.addEventListener("mousedown", function(e){
    drawing = true;
    ctx.beginPath();
    ctx.moveTo(e.offsetX, e.offsetY);
});
// Mouse Move
canvas.addEventListener("mousemove", function(e){
    if(!drawing) return;
    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.stroke();
});
// Mouse Up
canvas.addEventListener("mouseup", function(){
    drawing = false;
});
// Mouse Leave
canvas.addEventListener("mouseleave", function(){
    drawing = false;
});
// Pen
function setPen(){
    eraser = false;
    ctx.strokeStyle =
    document.getElementById("penColor").value;
    ctx.lineWidth =
    document.getElementById("penSize").value;
}
// Eraser
function setEraser(){
    eraser = true;
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 20;
}
function saveState(){
    history.push(
        canvas.toDataURL()
    );
    if(history.length > 30){
        history.shift();
    }
    redoHistory = [];
}
// Clear
function clearCanvas(){
    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );
}
function newSheet(){
    sheets.push(canvas.toDataURL());
    currentSheet = sheets.length;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    updateSheetName();
}
function updateSheetName(){
document.getElementById("sheetName")
.innerText =
"📄 Sheet " + (currentSheet+1);
}
function previousSheet(){
if(currentSheet<=0) return;
saveCurrentSheet();
currentSheet--;
loadSheet();
}
function nextSheet(){
if(currentSheet>=sheets.length) return;
saveCurrentSheet();
currentSheet++;
loadSheet();
}
function saveCurrentSheet(){
sheets[currentSheet]=
canvas.toDataURL();
}
function loadSheet(){
ctx.clearRect(0,0,canvas.width,canvas.height);
let img=new Image();
img.onload=function(){
ctx.drawImage(img,0,0);
};
img.src=sheets[currentSheet];
updateSheetName();
}
function deleteSheet(){
if(sheets.length<=1){
ctx.clearRect(0,0,canvas.width,canvas.height);
return;
}
sheets.splice(currentSheet,1);
if(currentSheet>=sheets.length){
currentSheet=sheets.length-1;
}
loadSheet();
}
function downloadDrawing(){
    let link = document.createElement("a");
    link.download = "FocusTracker_Drawing.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
}
function undoDrawing(){
    if(history.length === 0){
        return;
    }
    redoHistory.push(
        canvas.toDataURL()
    );
    let lastState =
    history.pop();
    let img = new Image();
    img.onload = function(){
        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );
        ctx.drawImage(
            img,
            0,
            0
        );
    };
    img.src = lastState;
}
function redoDrawing(){
    if(redoHistory.length === 0){
        return;
    }
    history.push(
        canvas.toDataURL()
    );
    let nextState =
    redoHistory.pop();
    let img = new Image();
    img.onload = function(){
        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );
        ctx.drawImage(
            img,
            0,
            0
        );
    };
    img.src = nextState;
}
function toggleSetting(id){
let box = document.getElementById(id);
if(box.style.display==="block"){
box.style.display="none";
}
else{
box.style.display="block";
}
}
function saveSettings(){
     
   console.log("Save button clicked");
    let settings = {
        darkMode :
        document.getElementById("darkMode").checked,
        theme :
        document.getElementById("themeColor").value,
        font :
        document.getElementById("fontSize").value,
        
        dailyReminder :document.getElementById("dailyReminder").checked,
achievementReminder : document.getElementById("achievementReminder").checked,
    
    };
    localStorage.setItem(
        "settings",
        JSON.stringify(settings)
    );
    loadSettings();
    alert("Settings Saved Successfully ✅");
applyFontSize(settings.font);
}
function loadSettings(){
    let settings =
    JSON.parse(localStorage.getItem("settings")) || {};
    if(document.getElementById("darkMode")){
        document.getElementById("darkMode").checked =
        settings.darkMode || false;
    }
    if(document.getElementById("themeColor")){
        document.getElementById("themeColor").value =
        settings.theme || "blue";
        applyTheme(settings.theme || "blue");
    }
    if(document.getElementById("fontSize")){
        document.getElementById("fontSize").value =
        settings.font || "medium";
        applyFontSize(settings.font || "medium");
    }
    if(document.getElementById("dailyReminder")){
    document.getElementById("dailyReminder").checked =
    settings.dailyReminder || false;
}
if(document.getElementById("achievementReminder")){
    document.getElementById("achievementReminder").checked =
    settings.achievementReminder || false;
}

    // Apply Dark Mode
document.body.classList.toggle(
"dark-mode",
settings.darkMode
);
}

function saveProfile(){
    let profile={
        image:document.getElementById("profilePreview").src,
        name:document.getElementById("profileName").value,
        email:document.getElementById("profileEmail").value,
        college:document.getElementById("profileCollege").value,
        course:document.getElementById("profileCourse").value,
        year:document.getElementById("profileYear").value,
        location:document.getElementById("profileLocation").value,
        skills:document.getElementById("profileSkills").value,
        hobby:document.getElementById("profileHobby").value,
        goal:document.getElementById("profileGoal").value,
        bio:document.getElementById("profileBio").value
    };
    localStorage.setItem("profile",JSON.stringify(profile));
    // Sidebar Update
    document.getElementById("sidebarAvatar").innerHTML =
    `<img src="${profile.image}">`;
    document.getElementById("sidebarName").innerText =
    profile.name;
    alert("Profile Saved ✅");
}
function loadProfile(){
    let profile=
    JSON.parse(localStorage.getItem("profile")) || {};
    document.getElementById("profileName").value =
    profile.name || "";
    document.getElementById("profileEmail").value =
    profile.email || "";
    document.getElementById("profileCollege").value =
    profile.college || "";
    document.getElementById("profileCourse").value =
    profile.course || "";
    document.getElementById("profileYear").value =
    profile.year || "";
    document.getElementById("profileBio").value =
    profile.bio || "";
    let savedImage =
localStorage.getItem("profileImage");
if(savedImage){
document.getElementById("profilePreview").src =
savedImage;
}
let name = profile.name || "User";
document.getElementById("sidebarName").innerText =
name;
document.getElementById("welcomeTitle").innerText =
"👋 Welcome Back, " + name + "!";
let avatar =
document.getElementById("sidebarAvatar");
let image =
localStorage.getItem("profileImage");
if(image){
avatar.innerHTML =
"<img src='"+image+"'>";
}
else{
avatar.innerHTML =
name.charAt(0).toUpperCase();
}
updateGreeting();
}
function previewProfileImage(event){
    let file = event.target.files[0];
    if(file){
        let reader = new FileReader();
        reader.onload = function(e){
            document.getElementById("profilePreview").src =
            e.target.result;
            localStorage.setItem(
                "profileImage",
                e.target.result
            );
        };
        reader.readAsDataURL(file);
    }
}
document.addEventListener("DOMContentLoaded", function(){
    loadProfile();
    updateGreeting();
    loadSettings();
});
function applyTheme(theme){
    let color="#6c63ff";
    if(theme==="green"){
        color="#16a34a";
    }
    else if(theme==="purple"){
        color="#7c3aed";
    }
    else{
        color="#6c63ff";
    }
    document.documentElement.style
    .setProperty("--theme-color",color);
}
function applyFontSize(size){
    console.log("Font Size:", size);
    document.body.classList.remove(
        "font-small",
        "font-medium",
        "font-large"
    );
    document.body.classList.add("font-" + size);
}
function exportData(){
    const data = {
        tasks: JSON.parse(localStorage.getItem("tasks")) || [],
        notes: JSON.parse(localStorage.getItem("stickyNotes")) || [],
        folders: JSON.parse(localStorage.getItem("folders")) || [],
        settings: JSON.parse(localStorage.getItem("settings")) || {},
        profile: JSON.parse(localStorage.getItem("profile")) || {}
    };
    const blob = new Blob(
        [JSON.stringify(data, null, 2)],
        { type: "application/json" }
    );
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "FocusTracker_Backup.json";
    a.click();
}
function clearData(){
    if(confirm("Delete all data?")){
        localStorage.clear();
        alert("All Data Cleared");
        location.reload();
    }
}
/* =====================================
      DASHBOARD V2
=====================================*/
function loadDashboardV2(){
    updateGreeting();
    updateGoal();
    updateProgressRing();
    updateStreak();
    loadMiniCalendar();
    loadDailyQuote();
}
/* Greeting */
function updateGreeting(){
    let hour = new Date().getHours();
    let text = "";
    if(hour < 12){
        text = "🌅 Good Morning, Eya! Stay productive today.";
    }
    else if(hour < 17){
        text = "☀️ Good Afternoon! Keep your momentum.";
    }
    else{
        text = "🌙 Good Evening! Finish strong today.";
    }
    document.getElementById("greetingText").innerText = text;
}
/* Goal */
function updateGoal(){
    let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];
    let completed =
    tasks.filter(t=>t.status==="Completed").length;
    let percent =
    tasks.length==0 ? 0 :
    Math.round((completed/tasks.length)*100);
    document.getElementById("goalPercent").innerText =
    percent+"%";
}
/* Progress Ring */
function updateProgressRing(){
    let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];
    let completed =
    tasks.filter(t=>t.status==="Completed").length;
    let percent =
    tasks.length==0 ? 0 :
    Math.round((completed/tasks.length)*100);
    document.getElementById("progressText").innerText =
    percent+"%";
    let circle =
    document.getElementById("progressCircle");
    let radius = 70;
    let circumference =
    2*Math.PI*radius;
    let offset =
    circumference-(percent/100)*circumference;
    circle.style.strokeDasharray =
    circumference;
    circle.style.strokeDashoffset =
    offset;
    
}
/* Weekly Streak */
function updateStreak(){

    let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

    let completedDates = [];

    tasks.forEach(task=>{

        if(task.status==="Completed" && task.completedDate){

            if(!completedDates.includes(task.completedDate)){

                completedDates.push(task.completedDate);

            }

        }

    });

   let streak = Math.max(3, completedDates.length);

document.getElementById("streakDays").innerText =
streak + " Days";

}
/* Calendar */
function loadMiniCalendar() {
    const today = new Date();
    const monthNames = [
        "January","February","March","April","May","June",
        "July","August","September","October","November","December"
    ];
    document.getElementById("calendarMonth").innerText =
        monthNames[today.getMonth()] + " " + today.getFullYear();
    const calendarDates =
    document.getElementById("calendarDates");
    calendarDates.innerHTML = "";
    const firstDay =
    new Date(today.getFullYear(), today.getMonth(), 1).getDay();
    const daysInMonth =
    new Date(today.getFullYear(), today.getMonth()+1,0).getDate();
    let start =
    (firstDay===0)?6:firstDay-1;
    // Empty boxes
    for(let i=0;i<start;i++){
        let empty =
        document.createElement("div");
        empty.className="empty-day";
        calendarDates.appendChild(empty);
    }
    let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];
    // Dates
    for(let day=1; day<=daysInMonth; day++){
        let date =
        document.createElement("div");
        date.className="calendar-date";
        date.innerHTML=day;
        // Highlight today
        if(day===today.getDate()){
            date.classList.add("today");
        }
        // Task Dot
        let dayTasks =
        tasks.filter(task=>{
            if(!task.dueDate) return false;
            let d =
            new Date(task.dueDate);
            return(
                d.getDate()===day &&
                d.getMonth()===today.getMonth() &&
                d.getFullYear()===today.getFullYear()
            );
        });
        if(dayTasks.length>0){
            let dot =
            document.createElement("div");
            dot.className="task-dot";
            date.appendChild(dot);
        }
        // Hover Popup
        date.addEventListener("mouseenter",function(){
            let popup =
            document.getElementById("calendarTaskPopup");
            if(!popup) return;
            if(dayTasks.length===0){
                popup.innerHTML="No Tasks";
            }else{
                popup.innerHTML=
                dayTasks.map(task=>
                    "• "+task.name
                ).join("<br>");
            }
            popup.style.display="block";
        });
        date.addEventListener("mouseleave",function(){
            let popup =
            document.getElementById("calendarTaskPopup");
            if(popup){
                popup.style.display="none";
            }
        });
        calendarDates.appendChild(date);
    }
}
/* Motivation */
function loadDailyQuote(){
    let quotes=[
"Success is built one focused day at a time.",
"Small progress is still progress.",
"Discipline beats motivation.",
"Keep going. Your future self will thank you.",
"Dream big. Work silently."
];
    let random =
    Math.floor(Math.random()*quotes.length);
    document.getElementById("dailyMotivation").innerText =
    quotes[random];
}
function updateLiveTime() {
    const now = new Date();
    document.getElementById("liveClock").innerText =
        now.toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit'
        });
    const weekday = now.toLocaleString('en-IN', {
        weekday: 'long'
    });
    const month = now.toLocaleString('en-IN', {
        month: 'long'
    });
    const year = now.getFullYear();
    document.getElementById("liveDate").innerText =
        `${weekday} • ${month} ${year}`;
}
updateLiveTime();
setInterval(updateLiveTime, 1000);
function addRecentActivity(activity){

    let activities =
    JSON.parse(localStorage.getItem("recentActivities")) || [];

    // New activity first
    activities.unshift({
        text: activity,
        time: new Date().toLocaleTimeString()
    });

    // Keep only latest 2
    if(activities.length > 2){
        activities = activities.slice(0,2);
    }

    localStorage.setItem(
        "recentActivities",
        JSON.stringify(activities)
    );

    let list =
    document.getElementById("recentActivityList");

    if(!list) return;

    list.innerHTML = "";

    activities.forEach(item=>{

        let div = document.createElement("div");

        div.className = "activity-item";

        div.innerHTML = `
            <p>${item.text}</p>
            <small>${item.time}</small>
        `;

        list.appendChild(div);

    });

}
function loadRecentActivity(){

    let activities =
    JSON.parse(localStorage.getItem("recentActivities")) || [];

    // Latest 2 only
    activities = activities.slice(0,2);

    let html = "";

    activities.forEach(item=>{

        html += `
        <div class="activity-item">
            <p>${item.text}</p>
            <small>${item.time}</small>
        </div>
        `;

    });

    document.getElementById("recentActivityList").innerHTML = html;

}
/*====================================
      LOAD COMPLETED TASKS
====================================*/
function loadCompletedTasks(){
    let completedList =
document.getElementById("completedList");
if(!completedList){
    return;
}
    let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];
    let completed =
    tasks.filter(task => task.status === "Completed");

    completedList.innerHTML = "";
    if(completed.length === 0){
        document.getElementById("noResult").style.display = "block";
        return;
    }
    document.getElementById("noResult").style.display = "none";
    completed.forEach((task,index)=>{
        let li =
        document.createElement("li");
     li.innerHTML = `
<div class="completed-left">
    <div class="completed-title">
        <i class="fa-solid fa-circle-check"></i>
        ${task.name}
    </div>
    <div class="completed-meta">
        <span class="completed-badge">
            📂 ${task.category}
        </span>
        <span class="completed-badge">
            ⚡ ${task.priority}
        </span>
        <span class="completed-date">
            📅 ${task.completedDate || "Today"}
        </span>
    </div>
</div>


`;
        completedList.appendChild(li);
    });
}
function sortCompletedByName(){
    let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];
    let completed =
    tasks.filter(task=>task.status==="Completed");
    completed.sort((a,b)=>
        a.name.localeCompare(b.name)
    );
    let completedList =
    document.getElementById("completedList");
    completedList.innerHTML="";
    completed.forEach(task=>{
        let li =
        document.createElement("li");
        li.innerHTML=`
<div class="completed-left">
<div class="completed-title">
<i class="fa-solid fa-circle-check"></i>
${task.name}
</div>
<div class="completed-meta">
<span class="completed-badge">
📂 ${task.category}
</span>
<span class="completed-badge">
⚡ ${task.priority}
</span>
<span class="completed-date">
📅 ${task.completedDate}
</span>
</div>
</div>
<div class="completed-actions">
<button
class="undo-btn"
onclick="undoTaskByName('${task.name}')">
Undo
</button>
<button
class="delete-btn"
onclick="deleteCompletedTask('${task.name}')">
Delete
</button>
</div>
`;
        completedList.appendChild(li);
    });
}
function loadPendingTasks(){
    let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];
    let pending =
    tasks.filter(task=>task.status!=="Completed");
    let container =
    document.getElementById("pendingTaskCards");
    let noTask =
    document.getElementById("noPendingTask");
    container.innerHTML="";
    if(pending.length===0){
        noTask.style.display="block";
        return;
    }
    noTask.style.display="none";
    pending.forEach((task,index)=>{
       let card = document.createElement("div");
card.className = "pending-card";
card.innerHTML = `
<div class="pending-info">
    <h3>${task.name}</h3>
    <div class="pending-tags">
        <span class="tag category">
            <i class="fa-solid fa-folder"></i>
            ${task.category}
        </span>
        <span class="tag priority">
            <i class="fa-solid fa-bolt"></i>
            ${task.priority}
        </span>
        <span class="tag date">
            <i class="fa-solid fa-calendar-days"></i>
            ${task.dueDate}
        </span>
    </div>
</div>
<div class="pending-buttons">
<button
class="complete-btn"
onclick="completePendingTask('${task.name}')">
<i class="fa-solid fa-circle-check"></i>
Complete
</button>
<button
class="delete-btn"
onclick="deletePendingTask('${task.name}')">
Delete
</div>
`;
container.appendChild(card);
    });
}
function deletePendingTask(taskName){
    let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];
    tasks =
    tasks.filter(task=>task.name!==taskName);
    localStorage.setItem("tasks",JSON.stringify(tasks));
    loadPendingTasks();
    updateDashboard();
    addRecentActivity("🗑 Task Deleted");
}
function completePendingTask(taskName){
    let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task=>{
        if(task.name===taskName){
            task.status="Completed";
            task.completedDate=
            new Date().toLocaleDateString();
        }
    });
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
    loadPendingTasks();
    loadCompletedTasks();
    loadTasks();
    updateDashboard();
}
function searchPendingTasks(){
    let input =
    document.getElementById("pendingSearch").value.toLowerCase();
    let cards =
    document.querySelectorAll(".pending-card");
    let found = false;
    cards.forEach(card=>{
        let text =
        card.innerText.toLowerCase();
        if(text.includes(input)){
            card.style.display = "flex";
            found = true;
        }else{
            card.style.display = "none";
        }
    });
    document.getElementById("noPendingTask").style.display =
    found ? "none" : "block";
}
window.showSection = showSection;
window.addTask = addTask;
window.loadTasks = loadTasks;
window.completeTask = completeTask;
window.deleteTask = deleteTask;
window.openFolder = openFolder;
window.showAnalytics = showAnalytics;
window.toggleSetting = toggleSetting;
window.loadProfile = loadProfile;
window.loadJuneReport = loadJuneReport;
window.loadPendingTasks = loadPendingTasks;
window.updateDashboard = updateDashboard;
window.addRecentActivity = addRecentActivity;
function toggleNotification(){
let panel =
document.getElementById("notificationPanel");
if(panel.style.display==="block"){
panel.style.display="none";
}else{
panel.style.display="block";
loadNotifications();
}
}
function loadNotifications(){
    
let list =
document.getElementById("notificationList");
list.innerHTML="";
let notifications=[
"🔥 Your task is due today.",
"✅ Task completed successfully.",
"🏆 Achievement unlocked!",
"📅 Tomorrow you have pending tasks."
];
notifications.forEach(note=>{
let div=
document.createElement("div");
div.className="notification-item";
div.innerHTML=note;
list.appendChild(div);
});
}
window.onclick=function(e){
    document.getElementById("notificationCount").innerText = "0";
document.getElementById("notificationCount").style.display = "none";
let panel=document.getElementById("notificationPanel");
let btn=document.getElementById("notificationBtn");
if(panel && btn){
if(!panel.contains(e.target) && !btn.contains(e.target)){
panel.style.display="none";
}
}
}
